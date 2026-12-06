using System.IO;
using System.Text.Json;

namespace BeroLand.Desktop.Services;

public sealed record RobotMoodPreset(string Id, string Label, double EyeHeight, string ColorHex);

public sealed record RobotSettings(
    int MoodIndex = 0,
    string EyeColorHex = "#38BDF8",
    int BlinkIntervalMs = 4200);

public sealed class RobotDeviceService
{
    public static readonly RobotMoodPreset[] MoodPresets =
    {
        new("happy", "BeroBot · Senang menemanimu bekerja", 26, "#38BDF8"),
        new("excited", "BeroBot · Wah! Ada tugas seru nih", 30, "#34D399"),
        new("chill", "BeroBot · Jangan lupa minum & istirahat ya", 14, "#FBBF24"),
        new("focus", "BeroBot · Mode fokus penuh aktif!", 22, "#818CF8"),
    };

    private readonly string? _storagePath;
    private RobotSettings _settings = new();

    public RobotSettings Settings => _settings;
    public RobotMoodPreset CurrentMood => MoodPresets[Math.Clamp(_settings.MoodIndex, 0, MoodPresets.Length - 1)];

    public event Action<RobotSettings>? SettingsChanged;

    public RobotDeviceService(string? storagePath = null)
    {
        _storagePath = storagePath ?? Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "BeroLand",
            "robot-settings.json");

        Load();
    }

    public void UpdateSettings(Func<RobotSettings, RobotSettings> updater)
    {
        var next = updater(_settings);
        var clampedIndex = ((next.MoodIndex % MoodPresets.Length) + MoodPresets.Length) % MoodPresets.Length;
        var clampedBlink = Math.Clamp(next.BlinkIntervalMs, 1500, 10000);
        var cleanColor = string.IsNullOrWhiteSpace(next.EyeColorHex)
            ? MoodPresets[clampedIndex].ColorHex
            : next.EyeColorHex.Trim();

        _settings = new RobotSettings(clampedIndex, cleanColor, clampedBlink);
        Save();
        SettingsChanged?.Invoke(_settings);
    }

    public void CycleMood()
    {
        UpdateSettings(s =>
        {
            var nextIdx = (s.MoodIndex + 1) % MoodPresets.Length;
            return s with
            {
                MoodIndex = nextIdx,
                EyeColorHex = MoodPresets[nextIdx].ColorHex,
            };
        });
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
