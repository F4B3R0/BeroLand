using System.IO;
using System.Text.Json;

namespace BeroLand.Desktop.Services;

public sealed record TodoItem(string Id, string Title, bool IsDone, DateTime CreatedAt);

public sealed class TodoService
{
    private readonly List<TodoItem> _items = new();
    private readonly string? _storagePath;

    public IReadOnlyList<TodoItem> Items => _items;
    public int PendingCount => _items.Count(i => !i.IsDone);
    public event Action? Changed;

    public TodoService(string? storagePath = null)
    {
        _storagePath = storagePath ?? Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "BeroLand",
            "todos.json");

        Load();
    }

    public TodoItem? Add(string title)
    {
        var cleaned = title?.Trim();
        if (string.IsNullOrEmpty(cleaned)) return null;

        var item = new TodoItem(
            Guid.NewGuid().ToString("N")[..8],
            cleaned,
            false,
            DateTime.Now);

        _items.Insert(0, item);
        Save();
        Changed?.Invoke();
        return item;
    }

    public bool Toggle(string id)
    {
        var idx = _items.FindIndex(i => i.Id == id);
        if (idx < 0) return false;

        var current = _items[idx];
        _items[idx] = current with { IsDone = !current.IsDone };
        Save();
        Changed?.Invoke();
        return true;
    }

    public bool Remove(string id)
    {
        var removed = _items.RemoveAll(i => i.Id == id) > 0;
        if (removed)
        {
            Save();
            Changed?.Invoke();
        }
        return removed;
    }

    public int ClearCompleted()
    {
        var removed = _items.RemoveAll(i => i.IsDone);
        if (removed > 0)
        {
            Save();
            Changed?.Invoke();
        }
        return removed;
    }

    private void Load()
    {
        if (string.IsNullOrWhiteSpace(_storagePath) || !File.Exists(_storagePath)) return;

        try
        {
            var json = File.ReadAllText(_storagePath);
            var loaded = JsonSerializer.Deserialize<List<TodoItem>>(json);
            if (loaded is not null)
            {
                _items.Clear();
                _items.AddRange(loaded);
            }
        }
        catch
        {
            // Ignore malformed or inaccessible storage file.
        }
    }

    private void Save()
    {
        if (string.IsNullOrWhiteSpace(_storagePath)) return;

        try
        {
            var dir = Path.GetDirectoryName(_storagePath);
            if (!string.IsNullOrEmpty(dir))
            {
                Directory.CreateDirectory(dir);
            }

            var json = JsonSerializer.Serialize(_items, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_storagePath, json);
        }
        catch
        {
            // Ignore transient IO failures.
        }
    }
}
