# Ask Many AI Windows Installer

The installer packages the existing x64 Electron release into one GitHub-ready setup executable.

## Build

```powershell
powershell -ExecutionPolicy Bypass -File scripts\package-installer.ps1
```

The output is written to `release\installer` together with a SHA-256 checksum file.

## Behavior

- Uses a modern Windows 11 style with automatic light/dark mode.
- Shows a Chinese or English license agreement before destination selection.
- Uses `D:\Program Files\Ask Many AI` by default when drive D is available.
- Falls back to `C:\Program Files\Ask Many AI` when drive D is unavailable.
- Allows the user to choose another destination.
- Creates a Start menu shortcut and offers a desktop shortcut.
- Leaves user settings, conversations, and API configuration in `%APPDATA%\ask-many-ai` when updating or uninstalling.

