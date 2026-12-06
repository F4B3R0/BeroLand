namespace BeroLand.Desktop.Services;

public sealed record PrayerSlot(string Name, TimeOnly Time);

public sealed record NextPrayerInfo(PrayerSlot NextPrayer, TimeSpan Remaining, bool IsTomorrow);

public sealed class PrayerScheduleService
{
    public string City { get; }
    public IReadOnlyList<PrayerSlot> Schedule { get; }

    public PrayerScheduleService(string city = "Jakarta (WIB)", IReadOnlyList<PrayerSlot>? customSchedule = null)
    {
        City = city;
        Schedule = customSchedule ?? new List<PrayerSlot>
        {
            new("Subuh", new TimeOnly(4, 24)),
            new("Dzuhur", new TimeOnly(11, 52)),
            new("Ashar", new TimeOnly(15, 16)),
            new("Maghrib", new TimeOnly(17, 58)),
            new("Isya", new TimeOnly(19, 12)),
        };
    }

    public NextPrayerInfo GetNextPrayer(DateTime now)
    {
        var currentTime = TimeOnly.FromDateTime(now);
        foreach (var slot in Schedule)
        {
            if (slot.Time > currentTime)
            {
                var target = now.Date.Add(slot.Time.ToTimeSpan());
                return new NextPrayerInfo(slot, target - now, false);
            }
        }

        var first = Schedule[0];
        var tomorrowTarget = now.Date.AddDays(1).Add(first.Time.ToTimeSpan());
        return new NextPrayerInfo(first, tomorrowTarget - now, true);
    }

    public static string FormatCountdown(TimeSpan remaining)
    {
        if (remaining < TimeSpan.Zero) remaining = TimeSpan.Zero;
        return $"{(int)remaining.TotalHours:00}:{remaining.Minutes:00}:{remaining.Seconds:00}";
    }
}
