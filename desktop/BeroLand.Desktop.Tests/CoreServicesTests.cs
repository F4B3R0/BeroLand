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

    [Fact]
    public void TodoService_AddsTogglesRemovesAndPersistsItems()
    {
        var tempPath = Path.Combine(Path.GetTempPath(), $"beroland-todo-test-{Guid.NewGuid():N}.json");
        try
        {
            var svc = new TodoService(tempPath);
            Assert.Empty(svc.Items);
            Assert.Null(svc.Add("   "));

            var first = svc.Add("Kirim update BeroLand");
            var second = svc.Add("Review UI Kalender");
            Assert.NotNull(first);
            Assert.NotNull(second);
            Assert.Equal(2, svc.PendingCount);
            Assert.Equal("Review UI Kalender", svc.Items[0].Title);

            Assert.True(svc.Toggle(first!.Id));
            Assert.Equal(1, svc.PendingCount);

            // Reload from disk to verify persistence
            var reloaded = new TodoService(tempPath);
            Assert.Equal(2, reloaded.Items.Count);
            Assert.Equal(1, reloaded.PendingCount);

            Assert.Equal(1, reloaded.ClearCompleted());
            Assert.Single(reloaded.Items);
            Assert.True(reloaded.Remove(second!.Id));
            Assert.Empty(reloaded.Items);
        }
        finally
        {
            if (File.Exists(tempPath)) File.Delete(tempPath);
        }
    }

    [Fact]
    public void CalendarHolidayService_FormatsTodaySummaryAndGrid()
    {
        var cal = new CalendarHolidayService();
        var today = new DateOnly(2026, 12, 6);

        Assert.Equal("Minggu, 6 Desember 2026", CalendarHolidayService.FormatHeaderDate(today));
        Assert.Equal("Tidak ada acara. Libur: Natal - Jum, 25 Des (19 hari lagi)", cal.GetTodaySummary(today));

        var grid = cal.BuildMonthGrid(2026, 12, today);
        Assert.Equal(42, grid.Count);
        Assert.Equal(new DateOnly(2026, 11, 30), grid[0].Date);
        Assert.False(grid[0].IsCurrentMonth);
        Assert.True(grid.Single(c => c.Date == today).IsToday);
        Assert.Equal("Natal", grid.Single(c => c.Date == new DateOnly(2026, 12, 25)).Holiday?.Name);
    }

    [Fact]
    public void TodoService_SchedulesTasksAndFiresDueRemindersOnce()
    {
        var tempPath = Path.Combine(Path.GetTempPath(), $"beroland-todo-sched-{Guid.NewGuid():N}.json");
        try
        {
            Assert.True(TodoService.TryParseReminderTime("20:30", out var parsedTime));
            Assert.Equal(new TimeOnly(20, 30), parsedTime);
            Assert.True(TodoService.TryParseReminderTime("08.15", out var dotTime));
            Assert.Equal(new TimeOnly(8, 15), dotTime);
            Assert.False(TodoService.TryParseReminderTime("99:99", out _));

            var svc = new TodoService(tempPath);
            var targetDate = new DateOnly(2026, 12, 8);
            var item = svc.Add("Meeting klien", targetDate, new TimeOnly(9, 30));

            Assert.NotNull(item);
            Assert.True(svc.HasTasksOnDate(targetDate));
            Assert.Empty(svc.PopDueReminders(new DateTime(2026, 12, 8, 9, 29, 0)));

            var due = svc.PopDueReminders(new DateTime(2026, 12, 8, 9, 30, 0));
            Assert.Single(due);
            Assert.Equal("Meeting klien", due[0].Title);

            // Second check does not fire again
            Assert.Empty(svc.PopDueReminders(new DateTime(2026, 12, 8, 9, 31, 0)));
        }
        finally
        {
            if (File.Exists(tempPath)) File.Delete(tempPath);
        }
    }

    [Fact]
    public void RobotDeviceService_PersistsEyeColorAndSettings()
    {
        var tempPath = Path.Combine(Path.GetTempPath(), $"beroland-robot-test-{Guid.NewGuid():N}.json");
        try
        {
            var svc = new RobotDeviceService(tempPath);
            svc.UpdateSettings(s => s with
            {
                MoodIndex = 2,
                EyeColorHex = "#34D399",
                BlinkIntervalMs = 2200,
            });

            var reloaded = new RobotDeviceService(tempPath);
            Assert.Equal(2, reloaded.Settings.MoodIndex);
            Assert.Equal("#34D399", reloaded.Settings.EyeColorHex);
            Assert.Equal(2200, reloaded.Settings.BlinkIntervalMs);
        }
        finally
        {
            if (File.Exists(tempPath)) File.Delete(tempPath);
        }
    }
}
