using Windows.Media.Control;

namespace BeroLand.Desktop.Services;

public sealed record MediaSnapshot(
    bool HasSession,
    string Title,
    string Artist,
    bool IsPlaying,
    string SourceApp);

public sealed class WindowsMediaService
{
    private GlobalSystemMediaTransportControlsSessionManager? _manager;

    public async Task<MediaSnapshot> GetSnapshotAsync()
    {
        try
        {
            _manager ??= await GlobalSystemMediaTransportControlsSessionManager.RequestAsync();
            var session = _manager?.GetCurrentSession();
            if (session is null)
            {
                return new MediaSnapshot(false, "Belum ada musik diputar", "Buka Spotify, YouTube, atau pemutar lain", false, "");
            }

            var props = await session.TryGetMediaPropertiesAsync();
            var playback = session.GetPlaybackInfo();
            var isPlaying = playback?.PlaybackStatus == GlobalSystemMediaTransportControlsSessionPlaybackStatus.Playing;
            var title = string.IsNullOrWhiteSpace(props?.Title) ? "Media Aktif" : props.Title;
            var artist = string.IsNullOrWhiteSpace(props?.Artist) ? "Windows Media" : props.Artist;

            return new MediaSnapshot(true, title, artist, isPlaying, session.SourceAppUserModelId ?? "");
        }
        catch
        {
            return new MediaSnapshot(false, "Belum ada musik diputar", "Putar lagu di Windows untuk sinkronisasi", false, "");
        }
    }

    public async Task TogglePlayPauseAsync()
    {
        try
        {
            _manager ??= await GlobalSystemMediaTransportControlsSessionManager.RequestAsync();
            var session = _manager?.GetCurrentSession();
            if (session is not null)
            {
                await session.TryTogglePlayPauseAsync();
            }
        }
        catch { }
    }

    public async Task NextAsync()
    {
        try
        {
            _manager ??= await GlobalSystemMediaTransportControlsSessionManager.RequestAsync();
            var session = _manager?.GetCurrentSession();
            if (session is not null)
            {
                await session.TrySkipNextAsync();
            }
        }
        catch { }
    }

    public async Task PreviousAsync()
    {
        try
        {
            _manager ??= await GlobalSystemMediaTransportControlsSessionManager.RequestAsync();
            var session = _manager?.GetCurrentSession();
            if (session is not null)
            {
                await session.TrySkipPreviousAsync();
            }
        }
        catch { }
    }
}
