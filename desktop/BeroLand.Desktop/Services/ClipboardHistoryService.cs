namespace BeroLand.Desktop.Services;

public sealed record ClipboardEntry(string Text, DateTime CapturedAt)
{
    public string Preview
    {
        get
        {
            var singleLine = Text.Replace("\r", " ").Replace("\n", " ").Trim();
            return singleLine.Length > 58 ? singleLine[..58] + "..." : singleLine;
        }
    }
}

public sealed class ClipboardHistoryService
{
    private readonly int _maxItems;
    private readonly List<ClipboardEntry> _entries = new();

    public ClipboardHistoryService(int maxItems = 8)
    {
        _maxItems = maxItems;
    }

    public IReadOnlyList<ClipboardEntry> Entries => _entries;

    public bool Add(string? rawText, DateTime? timestamp = null)
    {
        if (string.IsNullOrWhiteSpace(rawText)) return false;

        var trimmed = rawText.Trim();
        if (_entries.Count > 0 && string.Equals(_entries[0].Text, trimmed, StringComparison.Ordinal))
        {
            return false;
        }

        _entries.RemoveAll(e => string.Equals(e.Text, trimmed, StringComparison.Ordinal));
        _entries.Insert(0, new ClipboardEntry(trimmed, timestamp ?? DateTime.Now));

        if (_entries.Count > _maxItems)
        {
            _entries.RemoveRange(_maxItems, _entries.Count - _maxItems);
        }

        return true;
    }

    public void Clear() => _entries.Clear();
}
