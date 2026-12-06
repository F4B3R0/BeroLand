using System.IO;
using System.Net.Http;
using System.Text;
using System.Text.Json;

namespace BeroLand.Desktop.Services;

public sealed record RobotMoodPreset(string Id, string Label, double EyeHeight, string ColorHex);

public sealed record RobotSettings(
    int MoodIndex = 0,
    string EyeColorHex = "#38BDF8",
    int BlinkIntervalMs = 4200,
    bool AutoReact = true,
    string DeviceEndpoint = "");

public sealed record RobotSyncStatus(bool IsRemoteConfigured, bool IsSuccess, string Message, DateTime Timestamp);

public sealed class RobotDeviceService
{
    public static readonly RobotMoodPreset[] MoodPresets =
    {
        new("happy", "BeroBot · Senang menemanimu bekerja", 26, "#38BDF8"),
        new("excited", "BeroBot · Wah! Ada tugas seru nih", 30, "#34D399"),
        new("chill", "BeroBot · Jangan lupa minum & istirahat ya", 14, "#FBBF24"),
        new("focus", "BeroBot · Mode fokus penuh aktif!", 22, "#818CF8"),
    };

    private static readonly HttpClient SharedHttp = new()
    {
        Timeout = TimeSpan.FromMilliseconds(2500),
    };

    private readonly string? _storagePath;
    private readonly Func<string, string, CancellationToken, Task<bool>> _sender;
    private RobotSettings _settings = new();

    public RobotSettings Settings => _settings;
    public RobotMoodPreset CurrentMood => MoodPresets[Math.Clamp(_settings.MoodIndex, 0, MoodPresets.Length - 1)];
    public RobotSyncStatus LastSyncStatus { get; private set; } = new(false, true, "Sinkronisasi lokal aktif", DateTime.Now);

    public event Action<RobotSettings>? SettingsChanged;
    public event Action<RobotSyncStatus>? SyncStatusChanged;

    public RobotDeviceService(
        string? storagePath = null,
        Func<string, string, CancellationToken, Task<bool>>? customSender = null)
    {
        _storagePath = storagePath ?? Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "BeroLand",
            "robot-settings.json");

        _sender = customSender ?? SendHttpJsonAsync;
        Load();
    }

    public async Task<RobotSyncStatus> UpdateSettingsAsync(
        Func<RobotSettings, RobotSettings> updater,
        int pendingTasks = 0,
        CancellationToken ct = default)
    {
        var next = updater(_settings);
        var clampedIndex = ((next.MoodIndex % MoodPresets.Length) + MoodPresets.Length) % MoodPresets.Length;
        var clampedBlink = Math.Clamp(next.BlinkIntervalMs, 1500, 10000);
        var cleanColor = string.IsNullOrWhiteSpace(next.EyeColorHex)
            ? MoodPresets[clampedIndex].ColorHex
            : next.EyeColorHex.Trim();
        var cleanEndpoint = next.DeviceEndpoint?.Trim() ?? "";

        _settings = new RobotSettings(clampedIndex, cleanColor, clampedBlink, next.AutoReact, cleanEndpoint);
        Save();
        SettingsChanged?.Invoke(_settings);

        return await SyncToDeviceAsync(pendingTasks, ct);
    }

    public Task<RobotSyncStatus> CycleMoodAsync(int pendingTasks = 0, CancellationToken ct = default)
    {
        return UpdateSettingsAsync(s =>
        {
            var nextIdx = (s.MoodIndex + 1) % MoodPresets.Length;
            return s with
            {
                MoodIndex = nextIdx,
                EyeColorHex = MoodPresets[nextIdx].ColorHex,
            };
        }, pendingTasks, ct);
    }

    public async Task<RobotSyncStatus> SyncToDeviceAsync(int pendingTasks = 0, CancellationToken ct = default)
    {
        var endpoint = _settings.DeviceEndpoint;
        if (string.IsNullOrWhiteSpace(endpoint))
        {
            var localStatus = new RobotSyncStatus(false, true, "Diterapkan ke BeroBot lokal", DateTime.Now);
            LastSyncStatus = localStatus;
            SyncStatusChanged?.Invoke(localStatus);
            return localStatus;
        }

        var mood = CurrentMood;
        var payload = JsonSerializer.Serialize(new
        {
            mood = mood.Id,
            label = mood.Label,
            eyeColor = _settings.EyeColorHex,
            eyeHeight = mood.EyeHeight,
            blinkIntervalMs = _settings.BlinkIntervalMs,
            autoReact = _settings.AutoReact,
            pendingTasks,
            updatedAt = DateTimeOffset.Now,
        });

        try
        {
            var ok = await _sender(endpoint, payload, ct);
            var status = ok
                ? new RobotSyncStatus(true, true, $"Terkirim ke robot ({DateTime.Now:HH:mm:ss})", DateTime.Now)
                : new RobotSyncStatus(true, false, "Perangkat robot tidak merespons (tersimpan lokal)", DateTime.Now);

            LastSyncStatus = status;
            SyncStatusChanged?.Invoke(status);
            return status;
        }
        catch
        {
            var errStatus = new RobotSyncStatus(true, false, "Gagal menghubungi perangkat robot", DateTime.Now);
            LastSyncStatus = errStatus;
            SyncStatusChanged?.Invoke(errStatus);
            return errStatus;
        }
    }

    private static async Task<bool> SendHttpJsonAsync(string endpoint, string jsonPayload, CancellationToken ct)
    {
        if (!Uri.TryCreate(endpoint, UriKind.Absolute, out var uri) ||
            (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps))
        {
            return false;
        }

        using var content = new StringContent(jsonPayload, Encoding.UTF8, "application/json");
        using var response = await SharedHttp.PostAsync(uri, content, ct);
        return response.IsSuccessStatusCode;
    }

    private void Load()
    {
        if (string.IsNullOrWhiteSpace(_storagePath) || !File.Exists(_storagePath)) return;

        try
        {
            var json = File.ReadAllText(_storagePath);
            var loaded = JsonSerializer.Deserialize<RobotSettings>(json);
            if (loaded is not null)
            {
                _settings = loaded;
            }
        }
        catch
        {
            // Ignore malformed settings file.
        }
    }

    private void Save()
    {
        if (string.IsNullOrWhiteSpace(_storagePath)) return;

        try
        {
            var dir = Path.GetDirectoryName(_storagePath);
            if (!string.IsNullOrEmpty(dir)) Directory.CreateDirectory(dir);

            var json = JsonSerializer.Serialize(_settings, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_storagePath, json);
        }
        catch
        {
            // Ignore transient IO failures.
        }
    }
}
