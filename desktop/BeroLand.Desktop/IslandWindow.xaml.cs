using System.Diagnostics;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Animation;
using System.Windows.Threading;
using BeroLand.Desktop.Services;
using Brush = System.Windows.Media.Brush;
using Brushes = System.Windows.Media.Brushes;
using Button = System.Windows.Controls.Button;
using Clipboard = System.Windows.Clipboard;
using Color = System.Windows.Media.Color;
using DataFormats = System.Windows.DataFormats;
using DragDropEffects = System.Windows.DragDropEffects;
using DragEventArgs = System.Windows.DragEventArgs;
using HorizontalAlignment = System.Windows.HorizontalAlignment;
using Key = System.Windows.Input.Key;
using KeyEventArgs = System.Windows.Input.KeyEventArgs;
using Orientation = System.Windows.Controls.Orientation;

namespace BeroLand.Desktop;

public partial class IslandWindow : Window
{
    private const double CompactWidth = 248;
    private const double CompactHeight = 42;
    private const double ExpandedWidth = 500;
    private const double ExpandedHeight = 306;

    private readonly TodoService _todoService = new();
    private readonly CalendarHolidayService _calendarService = new();
    private readonly RobotDeviceService _robotDevice = new();
    private readonly PrayerScheduleService _prayerService = new();
    private readonly PomodoroEngine _pomodoro = new();
    private readonly EyeRestEngine _eyeRest = new();
    private readonly ClipboardHistoryService _clipboardHistory = new();
    private readonly FileShelfService _fileShelf = new();
    private readonly WindowsMediaService _mediaService = new();

    private readonly DispatcherTimer _tickTimer;
    private readonly DispatcherTimer _mediaAndClipboardTimer;
    private readonly DispatcherTimer _blinkTimer;

    private bool _isExpanded;
    private DateTime _lastExpandedUtc = DateTime.MinValue;
    private string _activeMode = "today";
    private DateOnly _calendarMonth = new(DateTime.Now.Year, DateTime.Now.Month, 1);
    private DateOnly _selectedDate = DateOnly.FromDateTime(DateTime.Now);
    private DateOnly _lastRenderedDay = DateOnly.FromDateTime(DateTime.Now);
    private TodoItem? _activeReminder;
    private MediaSnapshot _lastMedia = new(false, "Belum ada musik diputar", "", false, "");

    public event Action<string, string>? ReminderTriggered;

    public IslandWindow()
    {
        InitializeComponent();
        PositionAtTopCenter();

        _tickTimer = new DispatcherTimer { Interval = TimeSpan.FromSeconds(1) };
        _tickTimer.Tick += TickTimer_Tick;
        _tickTimer.Start();

        _mediaAndClipboardTimer = new DispatcherTimer { Interval = TimeSpan.FromMilliseconds(1400) };
        _mediaAndClipboardTimer.Tick += async (_, _) => await PollWindowsSignalsAsync();
        _mediaAndClipboardTimer.Start();

        _blinkTimer = new DispatcherTimer { Interval = TimeSpan.FromMilliseconds(_robotDevice.Settings.BlinkIntervalMs) };
        _blinkTimer.Tick += BlinkTimer_Tick;
        _blinkTimer.Start();

        _todoService.Changed += () => Dispatcher.Invoke(() =>
        {
            RenderTodayCalendar();
            RenderTodoList();
            UpdateCompactSummary();
        });

        _robotDevice.SettingsChanged += settings => Dispatcher.Invoke(() => ApplyRobotVisuals(settings));

        RenderTodayCalendar();
        RenderTodoList();
        ApplyRobotVisuals(_robotDevice.Settings);
        RenderPrayerView();
        RenderClipboardList();
        RenderShelfList();
        UpdateModeTabs();
        _ = PollWindowsSignalsAsync();
    }

    private void PositionAtTopCenter()
    {
        Left = (SystemParameters.PrimaryScreenWidth - Width) / 2.0;
        Top = 0;
    }

    public void ToggleExpanded()
    {
        SetExpanded(!_isExpanded);
    }

    private void SetExpanded(bool expanded)
    {
        if (_isExpanded == expanded) return;
        _isExpanded = expanded;

        var ease = new CubicEase { EasingMode = EasingMode.EaseOut };
        var duration = TimeSpan.FromMilliseconds(240);

        CapsuleBorder.BeginAnimation(WidthProperty, new DoubleAnimation(expanded ? ExpandedWidth : CompactWidth, duration) { EasingFunction = ease });
        CapsuleBorder.BeginAnimation(HeightProperty, new DoubleAnimation(expanded ? ExpandedHeight : CompactHeight, duration) { EasingFunction = ease });
        CapsuleBorder.CornerRadius = new CornerRadius(expanded ? 24 : 21);

        CompactView.Visibility = expanded ? Visibility.Collapsed : Visibility.Visible;
        ExpandedView.Visibility = expanded ? Visibility.Visible : Visibility.Collapsed;

        if (expanded)
        {
            _lastExpandedUtc = DateTime.UtcNow;
            Activate();
        }
    }

    private void CapsuleBorder_MouseLeftButtonUp(object sender, MouseButtonEventArgs e)
    {
        if (!_isExpanded)
        {
            SetExpanded(true);
            e.Handled = true;
        }
    }

    private void CollapseButton_Click(object sender, RoutedEventArgs e)
    {
        e.Handled = true;
        SetExpanded(false);
    }

    private void Window_Deactivated(object? sender, EventArgs e)
    {
        if (_isExpanded && (DateTime.UtcNow - _lastExpandedUtc).TotalMilliseconds > 300)
        {
            SetExpanded(false);
        }
    }

    private void ModeTab_Click(object sender, RoutedEventArgs e)
    {
        e.Handled = true;
        if (sender is Button btn && btn.Tag is string mode)
        {
            SwitchMode(mode);
        }
    }

    private void SwitchMode(string mode)
    {
        _activeMode = mode;
        PanelToday.Visibility = mode == "today" ? Visibility.Visible : Visibility.Collapsed;
        PanelRobot.Visibility = mode == "robot" ? Visibility.Visible : Visibility.Collapsed;
        PanelMusic.Visibility = mode == "music" ? Visibility.Visible : Visibility.Collapsed;
        PanelPomodoro.Visibility = mode == "pomodoro" ? Visibility.Visible : Visibility.Collapsed;
        PanelPrayer.Visibility = mode == "prayer" ? Visibility.Visible : Visibility.Collapsed;
        PanelEye.Visibility = mode == "eye" ? Visibility.Visible : Visibility.Collapsed;
        PanelClipboard.Visibility = mode == "clipboard" ? Visibility.Visible : Visibility.Collapsed;
        PanelShelf.Visibility = mode == "shelf" ? Visibility.Visible : Visibility.Collapsed;
        UpdateModeTabs();
    }

    private void UpdateModeTabs()
    {
        var activeBg = new SolidColorBrush(Color.FromArgb(46, 56, 189, 248));
        var activeBorder = new SolidColorBrush(Color.FromArgb(120, 56, 189, 248));
        var activeFg = (Brush)FindResource("AccentSkyBrush");
        var idleFg = (Brush)FindResource("TextSecondaryBrush");

        foreach (var child in TabStrip.Children)
        {
            if (child is Button btn && btn.Tag is string tag)
            {
                var isSelected = tag == _activeMode;
                if (isSelected)
                {
                    btn.Background = activeBg;
                    btn.BorderBrush = activeBorder;
                    btn.Foreground = activeFg;
                }
                else
                {
                    btn.ClearValue(BackgroundProperty);
                    btn.ClearValue(BorderBrushProperty);
                    btn.ClearValue(ForegroundProperty);
                }
            }
        }
    }

    // --- Timers & Windows polling ---

    private void TickTimer_Tick(object? sender, EventArgs e)
    {
        if (_pomodoro.IsRunning)
        {
            var finished = _pomodoro.Tick();
            RenderPomodoroView();
            if (finished)
            {
                System.Media.SystemSounds.Asterisk.Play();
            }
        }

        if (_eyeRest.IsRunning)
        {
            var finished = _eyeRest.Tick();
            RenderEyeRestView();
            if (finished)
            {
                System.Media.SystemSounds.Asterisk.Play();
            }
        }

        var today = DateOnly.FromDateTime(DateTime.Now);
        if (today != _lastRenderedDay)
        {
            _lastRenderedDay = today;
            if (_selectedDate < today) _selectedDate = today;
            RenderTodayCalendar();
            RenderTodoList();
        }

        var dueReminders = _todoService.PopDueReminders(DateTime.Now);
        if (dueReminders.Count > 0)
        {
            ShowTodoReminder(dueReminders[0]);
        }

        RenderPrayerView();
        UpdateCompactSummary();
    }

    private void ShowTodoReminder(TodoItem item)
    {
        _activeReminder = item;
        var timeLabel = item.ReminderTime.HasValue ? $" ({item.ReminderTime.Value:HH\\:mm})" : "";
        TodoReminderText.Text = $"⏰ {item.Title}{timeLabel}";
        TodoReminderBanner.Visibility = Visibility.Visible;

        System.Media.SystemSounds.Exclamation.Play();
        ReminderTriggered?.Invoke("Pengingat Tugas · BeroLand", $"{item.Title}{timeLabel}");

        SetExpanded(true);
        SwitchMode("today");
        UpdateCompactSummary();
    }

    private void TodoReminderDone_Click(object sender, RoutedEventArgs e)
    {
        e.Handled = true;
        if (_activeReminder is not null)
        {
            _todoService.Toggle(_activeReminder.Id);
            _activeReminder = null;
        }
        TodoReminderBanner.Visibility = Visibility.Collapsed;
        UpdateCompactSummary();
    }

    private void TodoReminderDismiss_Click(object sender, RoutedEventArgs e)
    {
        e.Handled = true;
        _activeReminder = null;
        TodoReminderBanner.Visibility = Visibility.Collapsed;
        UpdateCompactSummary();
    }

    private async Task PollWindowsSignalsAsync()
    {
        _lastMedia = await _mediaService.GetSnapshotAsync();
        MusicTitleText.Text = _lastMedia.Title;
        MusicArtistText.Text = _lastMedia.Artist;
        MusicPlayPauseBtn.Content = _lastMedia.IsPlaying ? "⏸ Jeda" : "▶ Putar";

        try
        {
            if (Clipboard.ContainsText())
            {
                var text = Clipboard.GetText();
                if (_clipboardHistory.Add(text))
                {
                    RenderClipboardList();
                }
            }
        }
        catch
        {
            // Clipboard may be locked transiently by another Windows process.
        }

        UpdateCompactSummary();
    }

    private void UpdateCompactSummary()
    {
        if (_activeReminder is not null)
        {
            CompactStatusText.Text = $"⏰ {_activeReminder.Title}";
            CompactBadgeText.Text = "Pengingat";
            return;
        }

        if (_pomodoro.IsRunning)
        {
            CompactStatusText.Text = $"Fokus · {_pomodoro.FormattedTime}";
            CompactBadgeText.Text = "Timer";
            return;
        }

        if (_eyeRest.IsRunning)
        {
            CompactStatusText.Text = $"Istirahat Mata · {_eyeRest.SecondsLeft}d";
            CompactBadgeText.Text = "20-20-20";
            return;
        }

        if (_lastMedia.HasSession && _lastMedia.IsPlaying)
        {
            CompactStatusText.Text = $"♪ {_lastMedia.Title}";
            CompactBadgeText.Text = "Musik";
            return;
        }

        if (_todoService.PendingCount > 0)
        {
            CompactStatusText.Text = $"BeroLand · {_todoService.PendingCount} tugas tersisa";
            CompactBadgeText.Text = "Tugas";
            return;
        }

        var next = _prayerService.GetNextPrayer(DateTime.Now);
        CompactStatusText.Text = $"BeroLand · {next.NextPrayer.Name} {next.NextPrayer.Time:HH\\:mm}";
        CompactBadgeText.Text = "Buka";
    }

    // --- Hari ini (Calendar + Tugas / To-Do) ---

    private void CalendarPrevMonth_Click(object sender, RoutedEventArgs e)
    {
        _calendarMonth = _calendarMonth.AddMonths(-1);
        RenderTodayCalendar();
    }

    private void CalendarNextMonth_Click(object sender, RoutedEventArgs e)
    {
        _calendarMonth = _calendarMonth.AddMonths(1);
        RenderTodayCalendar();
    }

    private void RenderTodayCalendar()
    {
        var today = DateOnly.FromDateTime(DateTime.Now);
        TodayHeaderDateText.Text = CalendarHolidayService.FormatHeaderDate(today);
        TodaySectionTitle.Text = _selectedDate == today
            ? "Hari ini"
            : CalendarHolidayService.FormatHeaderDate(_selectedDate);
        TodaySummaryText.Text = _selectedDate == today
            ? _calendarService.GetTodaySummary(today)
            : (_calendarService.GetHoliday(_selectedDate) is { } selectedHoliday
                ? $"Hari libur: {selectedHoliday.Name}."
                : "Klik tanggal lain untuk menjadwalkan tugas.");

        var shortMonths = new[] { "Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des" };
        TodoSelectedDateBadge.Text = _selectedDate == today
            ? " · Hari ini"
            : $" · {_selectedDate.Day} {shortMonths[_selectedDate.Month - 1]}";

        CalendarMonthText.Text = CalendarHolidayService.FormatMonthTitle(_calendarMonth.Year, _calendarMonth.Month);

        CalendarDaysGrid.Children.Clear();
        var cells = _calendarService.BuildMonthGrid(_calendarMonth.Year, _calendarMonth.Month, today);

        var textPrimary = (Brush)FindResource("TextPrimaryBrush");
        var mutedBrush = new SolidColorBrush(Color.FromArgb(95, 148, 163, 184));
        var holidayBrush = (Brush)FindResource("AccentRoseBrush");
        var holidayMutedBrush = new SolidColorBrush(Color.FromArgb(140, 251, 113, 133));
        var todayBorderBrush = (Brush)FindResource("AccentSkyBrush");
        var todayFillBrush = new SolidColorBrush(Color.FromArgb(42, 56, 189, 248));
        var selectedBorderBrush = (Brush)FindResource("AccentAmberBrush");
        var selectedFillBrush = new SolidColorBrush(Color.FromArgb(36, 251, 191, 36));
        var taskDotBrush = (Brush)FindResource("AccentEmeraldBrush");

        foreach (var cell in cells)
        {
            var isSelected = cell.Date == _selectedDate;
            var hasTasks = _todoService.HasTasksOnDate(cell.Date);

            var container = new Border
            {
                CornerRadius = new CornerRadius(8),
                Margin = new Thickness(1),
                Cursor = System.Windows.Input.Cursors.Hand,
                Background = isSelected && !cell.IsToday
                    ? selectedFillBrush
                    : cell.IsToday
                        ? todayFillBrush
                        : Brushes.Transparent,
                BorderBrush = isSelected && !cell.IsToday
                    ? selectedBorderBrush
                    : cell.IsToday
                        ? todayBorderBrush
                        : Brushes.Transparent,
                BorderThickness = new Thickness(cell.IsToday || isSelected ? 1 : 0),
                ToolTip = cell.Holiday is not null
                    ? $"{cell.Date:dd MMM yyyy} · {cell.Holiday.Name}"
                    : $"Jadwalkan tugas pada {cell.Date:dd MMM yyyy}",
            };

            var targetDate = cell.Date;
            container.MouseLeftButtonUp += (_, e) =>
            {
                e.Handled = true;
                _selectedDate = targetDate;
                if (targetDate.Month != _calendarMonth.Month || targetDate.Year != _calendarMonth.Year)
                {
                    _calendarMonth = new DateOnly(targetDate.Year, targetDate.Month, 1);
                }
                RenderTodayCalendar();
                RenderTodoList();
            };

            var stack = new StackPanel
            {
                HorizontalAlignment = HorizontalAlignment.Center,
                VerticalAlignment = VerticalAlignment.Center,
            };

            Brush fg;
            if (cell.Holiday is not null)
            {
                fg = cell.IsCurrentMonth ? holidayBrush : holidayMutedBrush;
            }
            else
            {
                fg = cell.IsCurrentMonth ? textPrimary : mutedBrush;
            }

            stack.Children.Add(new TextBlock
            {
                Text = cell.Date.Day.ToString(),
                Foreground = fg,
                FontSize = 11,
                FontWeight = cell.IsToday || isSelected || cell.Holiday is not null ? FontWeights.Bold : FontWeights.Medium,
                HorizontalAlignment = HorizontalAlignment.Center,
            });

            if (cell.Holiday is not null || hasTasks)
            {
                var dots = new StackPanel
                {
                    Orientation = Orientation.Horizontal,
                    HorizontalAlignment = HorizontalAlignment.Center,
                    Margin = new Thickness(0, 1, 0, 0),
                };
                if (cell.Holiday is not null)
                {
                    dots.Children.Add(new Border
                    {
                        Width = 3,
                        Height = 3,
                        CornerRadius = new CornerRadius(1.5),
                        Background = fg,
                        Margin = new Thickness(0, 0, hasTasks ? 2 : 0, 0),
                    });
                }
                if (hasTasks)
                {
                    dots.Children.Add(new Border
                    {
                        Width = 3,
                        Height = 3,
                        CornerRadius = new CornerRadius(1.5),
                        Background = taskDotBrush,
                    });
                }
                stack.Children.Add(dots);
            }

            container.Child = stack;
            CalendarDaysGrid.Children.Add(container);
        }
    }

    private void TodoInputContainer_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
    {
        Activate();
        TodoInputBox.Focus();
        Keyboard.Focus(TodoInputBox);
    }

    private void TodoTimeContainer_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
    {
        e.Handled = true;
        Activate();
        TodoTimeBox.Focus();
        Keyboard.Focus(TodoTimeBox);
    }

    private void TodoInputBox_TextChanged(object sender, TextChangedEventArgs e)
    {
        TodoPlaceholderText.Visibility = string.IsNullOrEmpty(TodoInputBox.Text)
            ? Visibility.Visible
            : Visibility.Collapsed;
    }

    private void TodoTimeBox_TextChanged(object sender, TextChangedEventArgs e)
    {
        TodoTimePlaceholder.Visibility = string.IsNullOrEmpty(TodoTimeBox.Text)
            ? Visibility.Visible
            : Visibility.Collapsed;
        TodoInputBorder.BorderBrush = new SolidColorBrush(Color.FromArgb(34, 255, 255, 255));
    }

    private void TodoInputBox_PreviewKeyDown(object sender, KeyEventArgs e)
    {
        if (e.Key == Key.Enter)
        {
            AddTodoFromInput();
            e.Handled = true;
        }
    }

    private void TodoAddButton_Click(object sender, RoutedEventArgs e)
    {
        e.Handled = true;
        AddTodoFromInput();
        TodoInputBox.Focus();
    }

    private void TodoClearDone_Click(object sender, RoutedEventArgs e)
    {
        e.Handled = true;
        _todoService.ClearCompleted();
    }

    private void AddTodoFromInput()
    {
        if (!TodoService.TryParseReminderTime(TodoTimeBox.Text, out var reminderTime))
        {
            TodoInputBorder.BorderBrush = (Brush)FindResource("AccentRoseBrush");
            return;
        }

        if (_todoService.Add(TodoInputBox.Text, _selectedDate, reminderTime) is not null)
        {
            TodoInputBox.Clear();
            TodoTimeBox.Clear();
            TodoInputBorder.BorderBrush = new SolidColorBrush(Color.FromArgb(34, 255, 255, 255));
        }
    }

    private void RenderTodoList()
    {
        TodoListPanel.Children.Clear();
        var today = DateOnly.FromDateTime(DateTime.Now);
        var items = _todoService.Items
            .Where(i => _selectedDate == today
                ? (i.DueDate is null || i.DueDate == today)
                : i.DueDate == _selectedDate)
            .ToList();

        var hasItems = items.Count > 0;
        var hasCompleted = items.Any(i => i.IsDone);

        TodoEmptyState.Visibility = hasItems ? Visibility.Collapsed : Visibility.Visible;
        TodoListScroll.Visibility = hasItems ? Visibility.Visible : Visibility.Collapsed;
        TodoClearDoneBtn.Visibility = hasCompleted ? Visibility.Visible : Visibility.Collapsed;

        if (!hasItems) return;

        var primaryBrush = (Brush)FindResource("TextPrimaryBrush");
        var secondaryBrush = (Brush)FindResource("TextSecondaryBrush");
        var emeraldBrush = (Brush)FindResource("AccentEmeraldBrush");
        var amberBrush = (Brush)FindResource("AccentAmberBrush");

        foreach (var item in items)
        {
            var row = new Border
            {
                Background = new SolidColorBrush(Color.FromArgb(16, 255, 255, 255)),
                CornerRadius = new CornerRadius(8),
                Padding = new Thickness(7, 5, 6, 5),
                Margin = new Thickness(0, 0, 0, 4),
            };

            var grid = new Grid();
            grid.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            grid.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            grid.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            grid.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });

            var checkBtn = new Button
            {
                Content = item.IsDone ? "✓" : "",
                Width = 17,
                Height = 17,
                FontSize = 10,
                FontWeight = FontWeights.Bold,
                Padding = new Thickness(0),
                Margin = new Thickness(0, 0, 7, 0),
                Background = item.IsDone ? new SolidColorBrush(Color.FromArgb(48, 52, 211, 153)) : Brushes.Transparent,
                BorderBrush = item.IsDone ? emeraldBrush : new SolidColorBrush(Color.FromArgb(120, 148, 163, 184)),
                BorderThickness = new Thickness(1),
                Foreground = emeraldBrush,
                Style = (Style)FindResource("TabChipButtonStyle"),
            };
            checkBtn.Click += (_, e) =>
            {
                e.Handled = true;
                _todoService.Toggle(item.Id);
            };
            Grid.SetColumn(checkBtn, 0);
            grid.Children.Add(checkBtn);

            var titleText = new TextBlock
            {
                Text = item.Title,
                Foreground = item.IsDone ? secondaryBrush : primaryBrush,
                FontSize = 11,
                VerticalAlignment = VerticalAlignment.Center,
                TextTrimming = TextTrimming.CharacterEllipsis,
                TextDecorations = item.IsDone ? TextDecorations.Strikethrough : null,
                ToolTip = item.Title,
            };
            Grid.SetColumn(titleText, 1);
            grid.Children.Add(titleText);

            if (item.ReminderTime.HasValue)
            {
                var timeBadge = new TextBlock
                {
                    Text = $"⏰ {item.ReminderTime.Value:HH\\:mm}",
                    Foreground = item.IsDone ? secondaryBrush : amberBrush,
                    FontSize = 9.5,
                    FontWeight = FontWeights.SemiBold,
                    VerticalAlignment = VerticalAlignment.Center,
                    Margin = new Thickness(4, 0, 2, 0),
                };
                Grid.SetColumn(timeBadge, 2);
                grid.Children.Add(timeBadge);
            }

            var deleteBtn = new Button
            {
                Content = "×",
                Style = (Style)FindResource("TabChipButtonStyle"),
                Padding = new Thickness(5, 0, 5, 0),
                FontSize = 11,
                Margin = new Thickness(4, 0, 0, 0),
                ToolTip = "Hapus tugas",
            };
            deleteBtn.Click += (_, e) =>
            {
                e.Handled = true;
                _todoService.Remove(item.Id);
            };
            Grid.SetColumn(deleteBtn, 3);
            grid.Children.Add(deleteBtn);

            row.Child = grid;
            TodoListPanel.Children.Add(row);
        }
    }

    // --- Robot Mode ---

    private void BlinkTimer_Tick(object? sender, EventArgs e)
    {
        var blinkAnim = new DoubleAnimation(3, TimeSpan.FromMilliseconds(90))
        {
            AutoReverse = true,
        };
        CompactEyeLeft.BeginAnimation(HeightProperty, blinkAnim);
        CompactEyeRight.BeginAnimation(HeightProperty, blinkAnim);

        if (_isExpanded && _activeMode == "today" && TodoEmptyState.Visibility == Visibility.Visible)
        {
            var todoBlink = new DoubleAnimation(15, 3, TimeSpan.FromMilliseconds(90)) { AutoReverse = true };
            TodoEmptyEyeLeft.BeginAnimation(HeightProperty, todoBlink);
            TodoEmptyEyeRight.BeginAnimation(HeightProperty, todoBlink);
        }

        if (_isExpanded && _activeMode == "robot")
        {
            var moodHeight = _robotDevice.CurrentMood.EyeHeight;
            var bigBlink = new DoubleAnimation(moodHeight, 4, TimeSpan.FromMilliseconds(95)) { AutoReverse = true };
            RobotEyeLeft.BeginAnimation(HeightProperty, bigBlink);
            RobotEyeRight.BeginAnimation(HeightProperty, bigBlink);
        }
    }

    private void RobotFace_Click(object sender, MouseButtonEventArgs e)
    {
        e.Handled = true;
        _robotDevice.CycleMood();
    }

    private void RobotFaceButton_Click(object sender, RoutedEventArgs e)
    {
        e.Handled = true;
        _robotDevice.CycleMood();
    }

    private void RobotColor_Click(object sender, RoutedEventArgs e)
    {
        e.Handled = true;
        if (sender is Button btn && btn.Tag is string hex)
        {
            _robotDevice.UpdateSettings(s => s with { EyeColorHex = hex });
        }
    }

    private void RobotBlinkSpeed_Click(object sender, RoutedEventArgs e)
    {
        e.Handled = true;
        var current = _robotDevice.Settings.BlinkIntervalMs;
        var nextMs = current switch
        {
            <= 2500 => 4200,
            <= 5000 => 6500,
            _ => 2200,
        };
        _robotDevice.UpdateSettings(s => s with { BlinkIntervalMs = nextMs });
    }

    private void ApplyRobotVisuals(RobotSettings settings)
    {
        var mood = _robotDevice.CurrentMood;
        RobotMoodText.Text = mood.Label;

        Color eyeColor;
        try
        {
            eyeColor = (Color)System.Windows.Media.ColorConverter.ConvertFromString(settings.EyeColorHex);
        }
        catch
        {
            eyeColor = Color.FromRgb(56, 189, 248);
        }

        var eyeBrush = new SolidColorBrush(eyeColor);

        RobotEyeLeft.Background = eyeBrush;
        RobotEyeRight.Background = eyeBrush;
        RobotEyeLeft.Height = mood.EyeHeight;
        RobotEyeRight.Height = mood.EyeHeight;

        CompactEyeLeft.Background = eyeBrush;
        CompactEyeRight.Background = eyeBrush;

        // Sinkronkan warna & glow mata robot pada empty state Tugas
        TodoEmptyEyeLeft.Background = eyeBrush;
        TodoEmptyEyeRight.Background = eyeBrush;
        TodoEmptyEyeLeftGlow.Color = eyeColor;
        TodoEmptyEyeRightGlow.Color = eyeColor;

        _blinkTimer.Interval = TimeSpan.FromMilliseconds(settings.BlinkIntervalMs);

        RobotBlinkSpeedBtn.Content = settings.BlinkIntervalMs switch
        {
            <= 2500 => "Kedip: Cepat",
            <= 5000 => "Kedip: Normal",
            _ => "Kedip: Lambat",
        };
    }

    // --- Music (SMTC) ---

    private async void MusicPlayPause_Click(object sender, RoutedEventArgs e)
    {
        await _mediaService.TogglePlayPauseAsync();
        await Task.Delay(150);
        await PollWindowsSignalsAsync();
    }

    private async void MusicNext_Click(object sender, RoutedEventArgs e)
    {
        await _mediaService.NextAsync();
        await Task.Delay(200);
        await PollWindowsSignalsAsync();
    }

    private async void MusicPrev_Click(object sender, RoutedEventArgs e)
    {
        await _mediaService.PreviousAsync();
        await Task.Delay(200);
        await PollWindowsSignalsAsync();
    }

    // --- Pomodoro ---

    private void PomoFocus_Click(object sender, RoutedEventArgs e)
    {
        _pomodoro.SetPreset(PomodoroPreset.Focus25);
        RenderPomodoroView();
    }

    private void PomoBreak_Click(object sender, RoutedEventArgs e)
    {
        _pomodoro.SetPreset(PomodoroPreset.Break5);
        RenderPomodoroView();
    }

    private void PomoToggle_Click(object sender, RoutedEventArgs e)
    {
        _pomodoro.Toggle();
        RenderPomodoroView();
        UpdateCompactSummary();
    }

    private void PomoReset_Click(object sender, RoutedEventArgs e)
    {
        _pomodoro.Reset();
        RenderPomodoroView();
        UpdateCompactSummary();
    }

    private void RenderPomodoroView()
    {
        PomoTimerText.Text = _pomodoro.FormattedTime;
        PomoToggleBtn.Content = _pomodoro.IsRunning ? "Jeda" : "Mulai";
    }

    // --- Prayer Schedule ---

    private void RenderPrayerView()
    {
        var next = _prayerService.GetNextPrayer(DateTime.Now);
        PrayerCityText.Text = _prayerService.City;
        PrayerNextLabel.Text = $"Menuju {next.NextPrayer.Name}" + (next.IsTomorrow ? " (Besok)" : "");
        PrayerCountdownText.Text = PrayerScheduleService.FormatCountdown(next.Remaining);

        PrayerSlotsGrid.Children.Clear();
        foreach (var slot in _prayerService.Schedule)
        {
            var isNext = slot.Name == next.NextPrayer.Name;
            var card = new Border
            {
                Margin = new Thickness(2, 0, 2, 0),
                Padding = new Thickness(4, 6, 4, 6),
                CornerRadius = new CornerRadius(10),
                Background = isNext ? new SolidColorBrush(Color.FromArgb(40, 52, 211, 153)) : new SolidColorBrush(Color.FromArgb(18, 255, 255, 255)),
                BorderBrush = isNext ? new SolidColorBrush(Color.FromArgb(140, 52, 211, 153)) : Brushes.Transparent,
                BorderThickness = new Thickness(1),
            };

            var sp = new StackPanel { HorizontalAlignment = HorizontalAlignment.Center };
            sp.Children.Add(new TextBlock
            {
                Text = slot.Name,
                FontSize = 10,
                Foreground = isNext ? (Brush)FindResource("AccentEmeraldBrush") : (Brush)FindResource("TextSecondaryBrush"),
                HorizontalAlignment = HorizontalAlignment.Center,
            });
            sp.Children.Add(new TextBlock
            {
                Text = slot.Time.ToString("HH:mm"),
                FontFamily = new System.Windows.Media.FontFamily("Consolas"),
                FontSize = 11.5,
                FontWeight = FontWeights.Bold,
                Foreground = (Brush)FindResource("TextPrimaryBrush"),
                HorizontalAlignment = HorizontalAlignment.Center,
                Margin = new Thickness(0, 2, 0, 0),
            });

            card.Child = sp;
            PrayerSlotsGrid.Children.Add(card);
        }
    }

    // --- Eye Rest (20-20-20) ---

    private void EyeToggle_Click(object sender, RoutedEventArgs e)
    {
        _eyeRest.Toggle();
        RenderEyeRestView();
        UpdateCompactSummary();
    }

    private void EyeReset_Click(object sender, RoutedEventArgs e)
    {
        _eyeRest.Reset();
        RenderEyeRestView();
        UpdateCompactSummary();
    }

    private void RenderEyeRestView()
    {
        EyeTimerText.Text = _eyeRest.IsCompleted ? "Selesai! Mata segar" : $"{_eyeRest.SecondsLeft} detik";
        EyeProgressBar.Value = _eyeRest.ProgressRatio * 100;
        EyeToggleBtn.Content = _eyeRest.IsRunning ? "Jeda" : (_eyeRest.IsCompleted ? "Ulangi 20d" : "Mulai Istirahat 20d");
    }

    // --- Clipboard History ---

    private void ClipboardClear_Click(object sender, RoutedEventArgs e)
    {
        _clipboardHistory.Clear();
        RenderClipboardList();
    }

    private void RenderClipboardList()
    {
        ClipboardListPanel.Children.Clear();
        if (_clipboardHistory.Entries.Count == 0)
        {
            ClipboardListPanel.Children.Add(new TextBlock
            {
                Text = "Belum ada teks tersalin. Tekan Ctrl+C di aplikasi mana saja.",
                Foreground = (Brush)FindResource("TextSecondaryBrush"),
                FontSize = 11.5,
                Margin = new Thickness(4, 16, 4, 0),
                TextWrapping = TextWrapping.Wrap,
            });
            return;
        }

        foreach (var entry in _clipboardHistory.Entries)
        {
            var btn = new Button
            {
                Style = (Style)FindResource("PillButtonStyle"),
                HorizontalContentAlignment = HorizontalAlignment.Left,
                Margin = new Thickness(0, 0, 0, 6),
                Content = entry.Preview,
                ToolTip = entry.Text,
            };
            btn.Click += (_, _) =>
            {
                try
                {
                    Clipboard.SetText(entry.Text);
                    ClipboardFeedbackText.Text = "Tersalin kembali ke Clipboard!";
                }
                catch { }
            };
            ClipboardListPanel.Children.Add(btn);
        }
    }

    // --- File Shelf (Real Windows Drag & Drop) ---

    private void Window_DragEnter(object sender, DragEventArgs e)
    {
        if (e.Data.GetDataPresent(DataFormats.FileDrop))
        {
            e.Effects = DragDropEffects.Copy;
            SetExpanded(true);
            SwitchMode("shelf");
        }
        else
        {
            e.Effects = DragDropEffects.None;
        }
        e.Handled = true;
    }

    private void Window_Drop(object sender, DragEventArgs e)
    {
        if (e.Data.GetDataPresent(DataFormats.FileDrop) && e.Data.GetData(DataFormats.FileDrop) is string[] files)
        {
            foreach (var file in files)
            {
                _fileShelf.AddPath(file);
            }
            SetExpanded(true);
            SwitchMode("shelf");
            RenderShelfList();
        }
        e.Handled = true;
    }

    private void ShelfClear_Click(object sender, RoutedEventArgs e)
    {
        _fileShelf.Clear();
        RenderShelfList();
    }

    private void RenderShelfList()
    {
        ShelfListPanel.Children.Clear();
        if (_fileShelf.Items.Count == 0)
        {
            ShelfListPanel.Children.Add(new TextBlock
            {
                Text = "Shelf kosong. Tarik file dari File Explorer lalu jatuhkan ke kapsul BeroLand.",
                Foreground = (Brush)FindResource("TextSecondaryBrush"),
                FontSize = 11.5,
                Margin = new Thickness(4, 16, 4, 0),
                TextWrapping = TextWrapping.Wrap,
            });
            return;
        }

        foreach (var item in _fileShelf.Items)
        {
            var row = new Border
            {
                Background = new SolidColorBrush(Color.FromArgb(18, 255, 255, 255)),
                CornerRadius = new CornerRadius(10),
                Padding = new Thickness(10, 6, 8, 6),
                Margin = new Thickness(0, 0, 0, 6),
            };

            var dock = new DockPanel();
            var actions = new StackPanel { Orientation = Orientation.Horizontal };
            DockPanel.SetDock(actions, Dock.Right);

            var openBtn = new Button { Content = "Buka", Style = (Style)FindResource("PillButtonStyle"), Padding = new Thickness(8, 2, 8, 2), FontSize = 10.5, Margin = new Thickness(4, 0, 0, 0) };
            openBtn.Click += (_, _) =>
            {
                try { Process.Start(new ProcessStartInfo(item.FullPath) { UseShellExecute = true }); } catch { }
            };
            actions.Children.Add(openBtn);

            var removeBtn = new Button { Content = "×", Style = (Style)FindResource("PillButtonStyle"), Padding = new Thickness(7, 2, 7, 2), FontSize = 10.5, Margin = new Thickness(4, 0, 0, 0) };
            removeBtn.Click += (_, _) =>
            {
                _fileShelf.RemovePath(item.FullPath);
                RenderShelfList();
            };
            actions.Children.Add(removeBtn);

            dock.Children.Add(actions);

            var info = new StackPanel { VerticalAlignment = VerticalAlignment.Center };
            info.Children.Add(new TextBlock
            {
                Text = item.FileName,
                Foreground = (Brush)FindResource("TextPrimaryBrush"),
                FontSize = 11.5,
                FontWeight = FontWeights.SemiBold,
                TextTrimming = TextTrimming.CharacterEllipsis,
            });
            info.Children.Add(new TextBlock
            {
                Text = item.SizeLabel,
                Foreground = (Brush)FindResource("TextSecondaryBrush"),
                FontSize = 10,
            });
            dock.Children.Add(info);

            row.Child = dock;
            ShelfListPanel.Children.Add(row);
        }
    }
}
