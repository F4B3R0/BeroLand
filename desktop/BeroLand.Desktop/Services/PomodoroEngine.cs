namespace BeroLand.Desktop.Services;

public enum PomodoroPreset
{
    Focus25 = 25 * 60,
    Break5 = 5 * 60,
}

public sealed class PomodoroEngine
{
    public PomodoroPreset Preset { get; private set; } = PomodoroPreset.Focus25;
    public int SecondsLeft { get; private set; } = (int)PomodoroPreset.Focus25;
    public bool IsRunning { get; private set; }

    public string FormattedTime => $"{SecondsLeft / 60:00}:{SecondsLeft % 60:00}";

    public void Toggle()
    {
        if (!IsRunning && SecondsLeft <= 0)
        {
            SecondsLeft = (int)Preset;
        }
        IsRunning = !IsRunning;
    }

    public void Reset()
    {
        IsRunning = false;
        SecondsLeft = (int)Preset;
    }

    public void SetPreset(PomodoroPreset preset)
    {
        Preset = preset;
        IsRunning = false;
        SecondsLeft = (int)preset;
    }

    public bool Tick()
    {
        if (!IsRunning) return false;
        if (SecondsLeft <= 1)
        {
            SecondsLeft = 0;
            IsRunning = false;
            return true;
        }

        SecondsLeft--;
        return false;
    }
}
