using System.Drawing;
using System.Windows;
using BeroLand.Desktop.Services;
using Forms = System.Windows.Forms;

namespace BeroLand.Desktop;

public partial class App : System.Windows.Application
{
    private IslandWindow? _islandWindow;
    private Forms.NotifyIcon? _trayIcon;

    protected override void OnStartup(StartupEventArgs e)
    {
        base.OnStartup(e);

        _islandWindow = new IslandWindow();
        _islandWindow.ReminderTriggered += (title, message) =>
        {
            _trayIcon?.ShowBalloonTip(5000, title, message, Forms.ToolTipIcon.Info);
        };
        _islandWindow.Show();

        SetupTrayIcon();
    }

    private void SetupTrayIcon()
    {
        _trayIcon = new Forms.NotifyIcon
        {
            Text = "BeroLand — Dynamic Island untuk Windows",
            Icon = CreateBeroLandIcon(),
            Visible = true,
        };

        var menu = new Forms.ContextMenuStrip();

        var toggleItem = new Forms.ToolStripMenuItem("Tampilkan / Sembunyikan Island");
        toggleItem.Click += (_, _) => Dispatcher.Invoke(ToggleIslandVisibility);
        menu.Items.Add(toggleItem);

        var expandItem = new Forms.ToolStripMenuItem("Perluas / Ringkas Kapsul");
        expandItem.Click += (_, _) => Dispatcher.Invoke(() =>
        {
            if (_islandWindow is null) return;
            if (!_islandWindow.IsVisible) _islandWindow.Show();
            _islandWindow.ToggleExpanded();
            _islandWindow.Activate();
        });
        menu.Items.Add(expandItem);

        menu.Items.Add(new Forms.ToolStripSeparator());

        var autoStartItem = new Forms.ToolStripMenuItem("Jalankan saat Windows menyala")
        {
            Checked = AutoStartService.IsEnabled(),
            CheckOnClick = true,
        };
        autoStartItem.CheckedChanged += (_, _) => AutoStartService.SetEnabled(autoStartItem.Checked);
        menu.Items.Add(autoStartItem);

        menu.Items.Add(new Forms.ToolStripSeparator());

        var exitItem = new Forms.ToolStripMenuItem("Keluar dari BeroLand");
        exitItem.Click += (_, _) => Dispatcher.Invoke(() =>
        {
            _islandWindow?.Close();
            Shutdown();
        });
        menu.Items.Add(exitItem);

        _trayIcon.ContextMenuStrip = menu;
        _trayIcon.DoubleClick += (_, _) => Dispatcher.Invoke(ToggleIslandVisibility);
    }

    private void ToggleIslandVisibility()
    {
        if (_islandWindow is null) return;
        if (_islandWindow.IsVisible)
        {
            _islandWindow.Hide();
        }
        else
        {
            _islandWindow.Show();
            _islandWindow.Activate();
        }
    }

    private static Icon CreateBeroLandIcon()
    {
        using var bmp = new Bitmap(32, 32);
        using var g = Graphics.FromImage(bmp);
        g.SmoothingMode = System.Drawing.Drawing2D.SmoothingMode.AntiAlias;
        g.Clear(Color.Transparent);

        using var bg = new SolidBrush(Color.FromArgb(255, 8, 10, 15));
        using var rim = new Pen(Color.FromArgb(220, 56, 189, 248), 2f);
        g.FillEllipse(bg, 2, 6, 28, 20);
        g.DrawEllipse(rim, 2, 6, 28, 20);

        using var eye = new SolidBrush(Color.FromArgb(255, 56, 189, 248));
        g.FillEllipse(eye, 9, 13, 5, 6);
        g.FillEllipse(eye, 18, 13, 5, 6);

        return Icon.FromHandle(bmp.GetHicon());
    }

    protected override void OnExit(ExitEventArgs e)
    {
        if (_trayIcon is not null)
        {
            _trayIcon.Visible = false;
            _trayIcon.Dispose();
        }
        base.OnExit(e);
    }
}
