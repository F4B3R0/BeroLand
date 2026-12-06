using BeroLand.Desktop.Services;
using Xunit;

namespace BeroLand.Desktop.Tests;

public class CoreServicesTests
{
    [Fact]
    public void PrayerScheduleService_ReturnsUpcomingSlotAndWrapsToTomorrow()
    {
        var svc = new PrayerScheduleService();
        var afternoon = svc.GetNextPrayer(new DateTime(2026, 12, 6, 14, 0, 0));
        Assert.Equal("Ashar", afternoon.NextPrayer.Name);
        Assert.False(afternoon.IsTomorrow);
        Assert.Equal("01:16:00", PrayerScheduleService.FormatCountdown(afternoon.Remaining));

        var lateNight = svc.GetNextPrayer(new DateTime(2026, 12, 6, 23, 0, 0));
        Assert.Equal("Subuh", lateNight.NextPrayer.Name);
        Assert.True(lateNight.IsTomorrow);
    }

    [Fact]
    public void PomodoroEngine_CountsDownResetsAndSwitchesPresets()
    {
        var engine = new PomodoroEngine();
        Assert.Equal("25:00", engine.FormattedTime);

        engine.Toggle();
        Assert.True(engine.IsRunning);
        Assert.False(engine.Tick());
        Assert.Equal("24:59", engine.FormattedTime);

        engine.SetPreset(PomodoroPreset.Break5);
        Assert.False(engine.IsRunning);
        Assert.Equal("05:00", engine.FormattedTime);
    }

    [Fact]
    public void EyeRestEngine_CompletesAfterTwentyTicks()
    {
        var eye = new EyeRestEngine();
        eye.Toggle();

        bool finished = false;
        for (int i = 0; i < 20; i++)
        {
            finished = eye.Tick();
        }

        Assert.True(finished);
        Assert.True(eye.IsCompleted);
        Assert.False(eye.IsRunning);
        Assert.Equal(0, eye.SecondsLeft);
    }

    [Fact]
    public void ClipboardHistoryService_DeduplicatesAndCapsEntries()
    {
        var history = new ClipboardHistoryService(maxItems: 3);
        Assert.True(history.Add("satu"));
        Assert.True(history.Add("dua"));
        Assert.True(history.Add("tiga"));
        Assert.True(history.Add("empat"));

        Assert.Equal(3, history.Entries.Count);
        Assert.Equal("empat", history.Entries[0].Text);

        // Re-adding "dua" moves it to top without duplicating
        Assert.True(history.Add("dua"));
        Assert.Equal(3, history.Entries.Count);
        Assert.Equal("dua", history.Entries[0].Text);
    }

    [Fact]
    public void FileShelfService_DeduplicatesAndFormatsSizes()
    {
        var shelf = new FileShelfService();
        Assert.True(shelf.AddPath(@"C:\temp\dokumen.pdf"));
        Assert.False(shelf.AddPath(@"c:\temp\dokumen.pdf"));
        Assert.Single(shelf.Items);
        Assert.Equal("dokumen.pdf", shelf.Items[0].FileName);

        Assert.Equal("512 B", FileShelfService.FormatSize(512));
        Assert.Equal("1.5 KB", FileShelfService.FormatSize(1536));
        Assert.Equal("2.0 MB", FileShelfService.FormatSize(2 * 1024 * 1024));
    }
}
