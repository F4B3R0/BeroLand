namespace BeroLand.Desktop.Services;

public sealed class EyeRestEngine
{
    public const int DefaultBreakSeconds = 20;

    public int SecondsLeft { get; private set; } = DefaultBreakSeconds;
    public bool IsRunning { get; private set; }
    public bool IsCompleted { get; private set; }

    public double ProgressRatio => 1.0 - ((double)SecondsLeft / DefaultBreakSeconds);

    public void Toggle()
    {
        if (!IsRunning && SecondsLeft <= 0)
        {
            SecondsLeft = DefaultBreakSeconds;
            IsCompleted = false;
        }
        IsRunning = !IsRunning;
    }

    public void Reset()
    {
        IsRunning = false;
        IsCompleted = false;
        SecondsLeft = DefaultBreakSeconds;
    }

    public bool Tick()
    {
        if (!IsRunning) return false;
        if (SecondsLeft <= 1)
        {
            SecondsLeft = 0;
            IsRunning = false;
            IsCompleted = true;
            return true;
        }

        SecondsLeft--;
        return false;
    }
}
