namespace BeroLand.Desktop.Services;

public sealed record HolidayInfo(DateOnly Date, string Name);

public sealed record CalendarDayCell(
    DateOnly Date,
    bool IsCurrentMonth,
    bool IsToday,
    HolidayInfo? Holiday);

public sealed class CalendarHolidayService
{
    private static readonly string[] MonthNames =
    {
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    };

    private static readonly string[] ShortMonthNames =
    {
        "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
        "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
    };

    private static readonly string[] DayNames =
    {
        "Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"
    };

    private static readonly string[] ShortDayNames =
    {
        "Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"
    };

    private static readonly HolidayInfo[] IndonesianHolidays =
    {
        // 2025
        new(new DateOnly(2025, 1, 1), "Tahun Baru Masehi"),
        new(new DateOnly(2025, 5, 1), "Hari Buruh"),
        new(new DateOnly(2025, 6, 1), "Hari Lahir Pancasila"),
        new(new DateOnly(2025, 8, 17), "Hari Kemerdekaan RI"),
        new(new DateOnly(2025, 12, 25), "Natal"),

        // 2026
        new(new DateOnly(2026, 1, 1), "Tahun Baru Masehi"),
        new(new DateOnly(2026, 1, 16), "Isra Mi'raj"),
        new(new DateOnly(2026, 2, 17), "Tahun Baru Imlek"),
        new(new DateOnly(2026, 3, 19), "Hari Suci Nyepi"),
        new(new DateOnly(2026, 3, 21), "Idul Fitri"),
        new(new DateOnly(2026, 3, 22), "Idul Fitri"),
        new(new DateOnly(2026, 4, 3), "Wafat Yesus Kristus"),
        new(new DateOnly(2026, 5, 1), "Hari Buruh"),
        new(new DateOnly(2026, 5, 14), "Kenaikan Yesus Kristus"),
        new(new DateOnly(2026, 5, 27), "Idul Adha"),
        new(new DateOnly(2026, 5, 31), "Hari Raya Waisak"),
        new(new DateOnly(2026, 6, 1), "Hari Lahir Pancasila"),
        new(new DateOnly(2026, 6, 16), "Tahun Baru Islam"),
        new(new DateOnly(2026, 8, 17), "Hari Kemerdekaan RI"),
        new(new DateOnly(2026, 8, 25), "Maulid Nabi"),
        new(new DateOnly(2026, 12, 25), "Natal"),

        // 2027
        new(new DateOnly(2027, 1, 1), "Tahun Baru Masehi"),
        new(new DateOnly(2027, 1, 5), "Isra Mi'raj"),
        new(new DateOnly(2027, 2, 6), "Tahun Baru Imlek"),
        new(new DateOnly(2027, 3, 9), "Hari Suci Nyepi"),
        new(new DateOnly(2027, 3, 10), "Idul Fitri"),
        new(new DateOnly(2027, 3, 11), "Idul Fitri"),
        new(new DateOnly(2027, 3, 26), "Wafat Yesus Kristus"),
        new(new DateOnly(2027, 5, 1), "Hari Buruh"),
        new(new DateOnly(2027, 5, 6), "Kenaikan Yesus Kristus"),
        new(new DateOnly(2027, 5, 17), "Idul Adha"),
        new(new DateOnly(2027, 5, 20), "Hari Raya Waisak"),
        new(new DateOnly(2027, 6, 1), "Hari Lahir Pancasila"),
        new(new DateOnly(2027, 6, 6), "Tahun Baru Islam"),
        new(new DateOnly(2027, 8, 15), "Maulid Nabi"),
        new(new DateOnly(2027, 8, 17), "Hari Kemerdekaan RI"),
        new(new DateOnly(2027, 12, 25), "Natal"),
    };

    public static string FormatHeaderDate(DateOnly date)
    {
        var dayName = DayNames[(int)date.DayOfWeek];
        var monthName = MonthNames[date.Month - 1];
        return $"{dayName}, {date.Day} {monthName} {date.Year}";
    }

    public static string FormatMonthTitle(int year, int month)
    {
        return $"{MonthNames[month - 1]} {year}";
    }

    public HolidayInfo? GetHoliday(DateOnly date)
    {
        return IndonesianHolidays.FirstOrDefault(h => h.Date == date);
    }

    public HolidayInfo? GetNextHoliday(DateOnly fromDate)
    {
        return IndonesianHolidays
            .Where(h => h.Date >= fromDate)
            .OrderBy(h => h.Date)
            .FirstOrDefault();
    }

    public string GetTodaySummary(DateOnly today)
    {
        var todayHoliday = GetHoliday(today);
        if (todayHoliday is not null)
        {
            return $"Hari libur: {todayHoliday.Name}.";
        }

        var next = GetNextHoliday(today.AddDays(1));
        if (next is null)
        {
            return "Tidak ada acara hari ini.";
        }

        var daysLeft = next.Date.DayNumber - today.DayNumber;
        var shortDay = ShortDayNames[(int)next.Date.DayOfWeek];
        var shortMonth = ShortMonthNames[next.Date.Month - 1];
        return $"Tidak ada acara. Libur: {next.Name} - {shortDay}, {next.Date.Day} {shortMonth} ({daysLeft} hari lagi)";
    }

    public IReadOnlyList<CalendarDayCell> BuildMonthGrid(int year, int month, DateOnly today)
    {
        var firstOfMonth = new DateOnly(year, month, 1);
        // Monday-first offset: Mon=0 .. Sun=6
        var offset = ((int)firstOfMonth.DayOfWeek + 6) % 7;
        var startDate = firstOfMonth.AddDays(-offset);

        var cells = new List<CalendarDayCell>(42);
        for (int i = 0; i < 42; i++)
        {
            var date = startDate.AddDays(i);
            cells.Add(new CalendarDayCell(
                date,
                date.Month == month && date.Year == year,
                date == today,
                GetHoliday(date)));
        }

        return cells;
    }
}
