using System.IO;

namespace BeroLand.Desktop.Services;

public sealed record ShelfFileItem(string FullPath, string FileName, string SizeLabel);

public sealed class FileShelfService
{
    private readonly List<ShelfFileItem> _items = new();
    public IReadOnlyList<ShelfFileItem> Items => _items;

    public bool AddPath(string path)
    {
        if (string.IsNullOrWhiteSpace(path)) return false;
        if (_items.Any(i => string.Equals(i.FullPath, path, StringComparison.OrdinalIgnoreCase)))
        {
            return false;
        }

        var name = Path.GetFileName(path);
        if (string.IsNullOrWhiteSpace(name)) name = path;

        string sizeLabel = "Folder";
        if (File.Exists(path))
        {
            var bytes = new FileInfo(path).Length;
            sizeLabel = FormatSize(bytes);
        }

        _items.Insert(0, new ShelfFileItem(path, name, sizeLabel));
        return true;
    }

    public bool RemovePath(string path)
    {
        return _items.RemoveAll(i => string.Equals(i.FullPath, path, StringComparison.OrdinalIgnoreCase)) > 0;
    }

    public void Clear() => _items.Clear();

    public static string FormatSize(long bytes)
    {
        if (bytes < 1024) return $"{bytes} B";
        if (bytes < 1024 * 1024) return $"{bytes / 1024.0:0.0} KB";
        if (bytes < 1024L * 1024 * 1024) return $"{bytes / (1024.0 * 1024):0.0} MB";
        return $"{bytes / (1024.0 * 1024 * 1024):0.00} GB";
    }
}
