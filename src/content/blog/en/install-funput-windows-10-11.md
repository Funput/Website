---
translationKey: cai-funput-windows-10-11
title: 'How to install Funput on Windows 10 and 11'
seoTitle: 'Install Funput and type Vietnamese on Windows 10 and 11'
description: 'Install Funput from the Microsoft Store or use the portable edition. Set up Telex, Telex+ or VNI, manage updates and type your first Vietnamese sentence.'
pubDate: 2026-09-27T07:30:00Z
updatedDate: 2026-12-27
draft: false
tags:
  - guides
  - windows
  - installation
---

**Funput is available on the [Microsoft Store](https://apps.microsoft.com/store/detail/9NR3WL5PD4ZS).** Install it free on Windows 10 or 11, launch it from Start and get updates through the Store.

We’ll walk through installation, your first Vietnamese sentence, the system tray and updates. The last section covers the portable `.exe`.

Want a preview? [Explore the new Windows interface](/en/blog/new-funput-interface-windows/) in screenshots.

## Check your PC first

Funput supports **Windows 10 version 1809 (build 17763) or later** and **Windows 11**. The release targets **x86-64**. Windows on ARM uses emulation. There’s no native ARM build yet.

Press `Windows + R`, type `winver` and press Enter to check your version. This release requires no separate .NET or WebView2 installation.

See [Funput for Windows](/en/windows/) for requirements and official downloads, or read the [Windows installation docs](https://docs.funput.app/en/docs/install/windows) for details on each option.

## Step 1. Install from the Microsoft Store

Open [Funput’s official Microsoft Store listing](https://apps.microsoft.com/store/detail/9NR3WL5PD4ZS). Choose **Get** or **Install** (Nhận or Cài đặt in Vietnamese). If your browser prompts you to open Microsoft Store, finish the installation there.

The Store takes care of downloading, organizing and replacing the application files for you.

## Step 2. Launch Funput

Select **Open** in the Store or search for **Funput** in Start. Follow the first-run setup to choose a typing method. Look for Funput in the **system tray** near the taskbar clock.

If you’re running the portable version or another Vietnamese input tool, quit it first so only one app handles the keystrokes.

## Step 3. Choose a method and try Vietnamese

Left-click the Funput tray icon to open **Control Center**, enable Vietnamese and choose **Telex**, **Telex+** or **VNI**. Alternatively, right-click the icon, select **Settings…** and open **Overview**.

<figure>
  <img src="/brand/screenshots/windows.png" width="1600" height="1113" alt="Funput Overview on Windows with the English and Vietnamese switch and Telex, Telex+ and VNI options" loading="lazy" />
  <figcaption>Choose the typing method that feels familiar in Funput for Windows.</figcaption>
</figure>

Open Notepad or a notes app and try:

| Selected method | Keys        | Result   |
| --------------- | ----------- | -------- |
| Telex           | `xin chaof` | xin chào |
| VNI             | `xin chao2` | xin chào |
| Telex+          | `tr][ngf`   | trường   |

**Telex+ is Advanced Telex.** It keeps standard Telex rules and adds `[` → ơ, `]` → ư and contextual uses of `w`. See the [Telex, VNI and Advanced Telex charts](/en/blog/telex-vni-advanced-telex/) for more examples.

The default language toggle is **Ctrl + backtick (`` ` ``)**. Change it under **Settings → Shortcuts**. A colorful tray icon indicates Vietnamese and a monochrome one indicates English.

## Use the tray and start with Windows

You can close Settings and keep typing. Funput runs in the background.

- **Left-click** to open or close Control Center for quick language and method changes.
- **Right-click** for Settings, Convert encoding or Exit. The portable version also offers Check for updates. The Store edition updates through Microsoft Store.
- **Missing icon?** Click the taskbar arrow to show hidden icons.

To start automatically, enable **Settings → Overview → Start with Windows**. If Windows blocked startup for the Store edition, check **Settings → Apps → Startup** in Windows. If you move the portable `Funput.exe`, toggle startup off and on in Funput to register its new location.

## Funput is open but Vietnamese isn’t working

### Letters or numbers appear without accents

Check Vietnamese mode and match your keys to the method. Use `chaof` for Telex and `chao2` for VNI. Try Notepad first to separate a setup issue from an app-specific one.

Temporarily quit any other Vietnamese input tools and retry with Funput alone.

### No window or tray icon

Check hidden icons near the clock. Windows may hide the icon while the app is running. If launching Funput from Start or opening the portable `Funput.exe` again brings up Settings, Funput was likely running already.

### Notepad works but an administrator window doesn’t

Windows restricts standard apps from sending keys to elevated windows. If the target app doesn’t need administrator privileges, reopen it normally. When elevation is genuinely required, review [Windows privilege limitations](https://docs.funput.app/en/docs/install/windows#known-limitations). For the portable edition, you can quit and reopen `Funput.exe` with **Run as administrator**. Ordinary work doesn’t need elevated privileges.

### Windows 10 looks different from the Windows 11 screenshots

Windows 10 uses an opaque Settings background. The Mica effect is for Windows 11. This difference is expected and doesn’t indicate a missing component.

## Update Funput and keep your settings

**Microsoft Store edition.** Open the Store and check Library or app management for Funput updates. The Store manages the executable. **Settings → About** in Funput shows “Updates via Microsoft Store”.

**Portable edition.** Select **Check for updates…** from the tray menu or **Settings → About**. This edition doesn’t check in the background. To update manually, download the new `.exe` from GitHub Releases, quit Funput, put the new file beside `Funput.exe` and run the new file.

Before switching from portable to Store, moving computers or uninstalling, use **Settings → Data → Export configuration** to keep your preferences. Import them from Data in the new installation.

## Optional: Use the portable edition

If you need a standalone executable or don’t use Microsoft Store, GitHub Releases still offers it. The folder, renaming and SmartScreen notes below apply **only to the portable edition**.

### Download from GitHub

Open [Funput’s official GitHub Releases](https://github.com/Funput/Funput/releases) and select **`Funput-<version>.exe`** under the release assets. Replace `<version>` with the release number.

The companion `.exe.sha256` file is for integrity checks. The “Source code” downloads contain the code rather than a ready-to-run Windows app.

To check your download, open PowerShell in its folder and run:

```powershell
Get-FileHash .\Funput-*.exe -Algorithm SHA256
```

Compare `Hash` with the `.sha256` file for that exact release. If they differ, download again before running. A checksum helps detect a wrong or damaged file. Get both files from the official source.

### Choose a permanent folder

Create **`%LOCALAPPDATA%\Programs\Funput\`** and move the download there. Enter `%LOCALAPPDATA%\Programs` in File Explorer’s address bar and create `Programs` or `Funput` if missing.

A stable folder keeps Funput easy to find and safe from a Downloads cleanup. When the directory is writable, Funput usually saves `settings.json` beside the executable. Keep the whole folder together.

If the app directory is read-only, settings may fall back to **`%APPDATA%\Funput\settings.json`**. A location under `%LOCALAPPDATA%` usually lets your account save preferences without elevation.

### Open the portable edition for the first time

Double-click the `.exe`, choose a method in the setup guide and look for Funput in the **system tray** near the clock.

One detail can be surprising. **`Funput-<version>.exe` becomes `Funput.exe` in the same folder** on first launch. The app restarts under that stable name and cleans up the versioned file to support startup and updates. Open `Funput.exe` from then on.

### If SmartScreen appears

The GitHub download may trigger a SmartScreen warning. Check the source and checksum before deciding whether to run it. If you intentionally downloaded and verified the official release, the dialog may offer **More info → Run anyway**.

Leave SmartScreen and system protection enabled. On a managed computer, contact your administrator if company policy blocks the app.

Setup is complete when Funput opens, your preferred method is selected and you can type Vietnamese in your everyday app. For help, send your Windows version, Funput version and steps using sample text to [GitHub Issues](https://github.com/Funput/Funput/issues).

**[Get Funput from Microsoft Store](https://apps.microsoft.com/store/detail/9NR3WL5PD4ZS)** | [Funput for Windows](/en/windows/) | [Meet Funput](/en/blog/what-is-funput/) | [Set up Funput on iPhone and iPad](/en/blog/enable-funput-keyboard-iphone-ipad/)
