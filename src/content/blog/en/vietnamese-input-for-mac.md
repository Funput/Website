---
translationKey: bo-go-tieng-viet-cho-mac
title: 'Vietnamese typing on Mac: Install Funput step by step'
seoTitle: 'Vietnamese input for Mac: Install Funput on macOS'
description: 'Choose the right macOS installer, add Funput to Input Sources and test Telex or VNI. Troubleshoot Chrome and VS Code, update Funput or remove it cleanly.'
pubDate: 2026-10-06T00:00:00Z
draft: false
tags:
  - macos
  - guides
  - vietnamese-input
---

Just installed a Vietnamese input method on your Mac, opened TextEdit and typed `chaof`, only to see those exact letters? The installation probably worked. **On macOS, installing an input method and selecting it are separate steps.** Add Funput to **Input Sources**, then switch to it.

This guide takes you from choosing a download for your MacBook, iMac or Mac mini to writing your first sentence. We’ll also cover useful settings, common problems in Chrome and VS Code and how to uninstall cleanly.

## Check your Mac before downloading

Funput requires **macOS 26 (Tahoe) or later**. The universal binary runs on **Apple silicon (M-series) and Intel Macs**. It’s Developer ID signed and notarized so Gatekeeper can identify the publisher.

Open the Apple menu at the top left and choose **About This Mac** to check your version.

> macOS 15 (Sequoia) and earlier won’t load Funput. The interface uses new macOS 26 APIs, so the minimum version is enforced by the app.

Find the full requirements and downloads on [Funput for macOS](/en/macos/).

## Which installer should I choose?

Each release on [Funput’s GitHub Releases page](https://github.com/Funput/Funput/releases) includes two Mac downloads. Both contain the same input method. The installation steps and permissions differ.

| File               | Admin required? | Installation folder                       | Best for                                            |
| ------------------ | --------------- | ----------------------------------------- | --------------------------------------------------- |
| `Funput-*.pkg`     | Yes             | `/Library/Input Methods/` (all users)     | A quick installation on your own Mac                |
| `Funput-*.app.zip` | No              | `~/Library/Input Methods/` (your account) | A work Mac or standard account without admin access |

To verify the file, open Terminal in the download folder and run:

```bash
shasum -a 256 Funput-*.pkg
```

Compare the result with the `.sha256` file from that exact release. For the zip, substitute the appropriate filename. If the values differ, download again before installing.

**Funput isn’t in the Mac App Store.** The macOS input method can’t run inside the App Store sandbox. Official builds are distributed through GitHub Releases and linked from our website.

## Step 1. Install Funput on your Mac

### Using the .pkg

1. Double-click `Funput-*.pkg` to launch macOS **Installer**.
2. Follow the prompts and enter an administrator password when asked.
3. The installer places Funput in `/Library/Input Methods/Funput.app` for all accounts.

### Using the .app.zip

1. Double-click `Funput-*.app.zip` to extract `Funput.app`.
2. In **Finder**, press `Cmd + Shift + G`, enter `~/Library/Input Methods` and press Enter. If the folder is missing, create an `Input Methods` folder inside `~/Library`.
3. Drag `Funput.app` into `Input Methods`.

Move Funput out of Downloads or off your Desktop. macOS recognizes it as an input method only in an **Input Methods** folder.

## Step 2. Add Funput to Input Sources

This is the step people most often miss. Once installed, Funput still needs to be added to the system list.

**System Settings → Keyboard → Text Input → Input Sources → Edit… → + → Vietnamese → Funput → Add**

If your Mac is set to Vietnamese, follow:

**Cài đặt Hệ thống → Bàn phím → Nhập văn bản → Nguồn nhập → Sửa… → + → Tiếng Việt → Funput → Thêm**

Button names and positions can vary slightly across macOS versions. Look for Funput in the menu bar after adding it. If it’s missing from the list, see **Quick troubleshooting** below.

## Step 3. Choose a method and try Vietnamese

Select Funput from the Input menu in the menu bar or use the macOS input-source shortcut, usually `Control + Space` or the **Globe** key.

Open Funput Settings, go to **Typing** (Cách gõ) and choose **Telex**, **Advanced Telex** or **VNI**.

<figure>
  <img
    src="/brand/screenshots/macos.png"
    width="960"
    height="756"
    alt="Mac settings showing Telex, Advanced Telex, VNI and startup options"
    loading="lazy"
  />
  <figcaption>Choose your preferred typing method in Funput Settings on macOS.</figcaption>
</figure>

Open TextEdit or Notes and try the row for your method.

| Method         | Keys             | Result     |
| -------------- | ---------------- | ---------- |
| Telex          | `tieesng vieejt` | tiếng việt |
| VNI            | `xin chao2`      | xin chào   |
| Advanced Telex | `tr][ngf`        | trường     |

**The default Vietnamese toggle is `Control + \`** (Control and backslash). Change it in **Settings → Shortcuts**. Custom shortcuts must include `Control`, `Option` or `Command` to avoid accidental activation while typing.

Unsure about Telex or VNI? The [Telex, VNI and Advanced Telex charts](/en/blog/telex-vni-advanced-telex/) include examples for each mark.

## Where do I find Funput after installation?

The input method lives in `Library/Input Methods`, which **Spotlight doesn’t index**. Funput adds a small launcher to open Settings.

| Installation | Launcher location                                    |
| ------------ | ---------------------------------------------------- |
| `.pkg`       | `/Applications/Funput.app`                           |
| `.app.zip`   | `~/Applications/Funput.app`, created on first launch |

Search Spotlight for “Funput” to open Settings. The **VI** menu bar icon also lets you toggle Vietnamese, change methods and open Settings quickly. For a cleaner menu bar, disable **Settings → Overview → Show menu bar icon**.

## Useful features on macOS

Once typing works, take a few minutes to explore these options, especially if you mix languages or work across several apps.

- **Tone placement.** Choose traditional (`hòa`, `khỏe`) or modern (`hoà`, `khoẻ`) under **Typing**. See [how the conventions differ](/en/blog/vietnamese-tone-mark-placement/).
- **English auto-restore.** Keep English words from picking up unwanted Vietnamese accents.
- **Change a tone after Backspace.** Backspace and enter a different tone key to update the word.
- **Remember language per app.** Funput remembers each app’s last Vietnamese or English setting. Turn Vietnamese off in Terminal once. Next time you return, Terminal uses English while Pages stays in Vietnamese. There’s no list to configure.
- **Text shortcuts.** Build a list under **Gõ tắt**, then type a trigger and press Space. For example, `vn` can expand to “Việt Nam”. With automatic case detection on, `Vn` and `VN` expand too.
- **Encoding conversion.** Convert between precomposed Unicode, decomposed Unicode, TCVN3 (ABC) and VNI-Windows. See [when to use each encoding](/en/blog/unicode-tcvn3-vni-windows/).
- **Export and import configuration.** Transfer your preferences and shortcut list to another Mac in one file.

## Typing stops in Chrome, VS Code or Slack

On macOS 26 and the macOS 27 beta, there’s a known limitation in Chromium and Electron apps including Chrome, VS Code, Cursor, Slack, Discord and Notion. **The telltale sign** is that letter keys stop producing text after you switch input sources while a field has focus. `Cmd + C`, Delete and arrow keys still work.

An internal macOS change outpaced Chromium’s input bridge. According to the [Funput documentation](https://docs.funput.app/en/docs/install/macos#known-limitations), the issue affects third-party input methods across macOS, including Funput.

**Workarounds**

1. Select Funput **before** clicking into the field.
2. If you switched sources mid-sentence, click outside the field, then click back in.

Native AppKit apps such as TextEdit, Notes, Mail, Safari and Pages aren’t affected. Separately, changing a tone after Backspace doesn’t currently work in Cursor. Cursor reports inconsistent insertion positions and Funput avoids guessing to prevent damage to your text. The feature works in VS Code.

## Quick troubleshooting

### Funput is missing from Input Sources

macOS rescans input methods at login. **Sign out and sign back in** once. Check that `Funput.app` is in `/Library/Input Methods` or `~/Library/Input Methods` and that you’re running macOS 26 or later.

### Funput is selected but I still get English

Funput may be in English mode. Press `Control + \` to enable Vietnamese or click **VI** in the menu bar to see the current mode.

### VNI isn’t adding accents

VNI uses **digits**. Type `chao2` for “chào”. If you normally type `chaof`, select Telex from the menu bar or **Settings → Typing**.

### macOS shows a warning when opening the installer

The official release is signed and notarized. Verify that you downloaded it from Funput’s GitHub Releases and compare the SHA-256 checksum as described above. Keep Gatekeeper enabled.

For issues across platforms, such as two input methods processing keys or a single app failing, see [where to start troubleshooting](/en/blog/troubleshoot-vietnamese-input/).

## Updating and uninstalling Funput

**Updates.** Funput on Mac doesn’t check in the background or notify you of new releases. Occasionally choose **Check for updates** under **Tools** in the Settings sidebar or in the panel opened from **VI**. Funput reads the signed release list from GitHub Releases, verifies the signature and installs the update. To update manually, download the new build and install over the previous one using the same method.

**Removal.** macOS remembers input sources separately from files on disk, so follow this order.

1. Open **System Settings → Keyboard → Input Sources**, select **Funput** and click **−**.
2. Delete `Funput.app` from Input Methods and the launcher from Applications using the paths for your installation.
3. **Sign out and back in**, or restart the Mac, to clear the input source completely.

Before uninstalling or moving to another Mac, find **Data** under **Tools** in Settings and click **Export configuration** to keep your preferences and shortcuts. See the [macOS removal instructions](https://docs.funput.app/en/docs/install/macos#uninstalling) for the full list of files and folders to remove.

## Frequently asked questions

### Is Funput free on Mac?

Yes. Funput is free and open source under the MIT license. Browse the [source on GitHub](https://github.com/Funput/Funput) and download official builds from GitHub Releases.

### Does it work on an Intel MacBook?

Yes, provided it runs macOS 26 (Tahoe) or later. The universal binary supports Apple silicon and Intel. The deciding factor is the OS version.

### Can I keep another Vietnamese input method?

Keep as many input sources as you like in the list, but let only one Vietnamese input method handle keys at a time. Quit other background typing apps temporarily when testing Funput to avoid doubled accents or lost text.

### Does Funput send what I type to a server?

Our [privacy policy](/en/privacy/) explains that the input path is designed to keep your text off Funput’s servers. Configuration stays on your Mac. You can inspect the open-source code to see how the app handles data.

### What if I also use an iPhone, Windows or Linux?

Funput supports Telex and VNI across five platforms. Read [our introduction](/en/blog/what-is-funput/) to find the right download or [enable Funput on iPhone and iPad](/en/blog/enable-funput-keyboard-iphone-ipad/) to keep the same typing habits on mobile.

You’re ready when you can select Funput in Input Sources, enable Vietnamese with `Control + \` and type the sample correctly in your everyday app. For help, send your macOS version, Funput version, app name and sample keys through [GitHub Issues](https://github.com/Funput/Funput/issues) or [hello@funput.app](mailto:hello@funput.app).

**[Get Funput for macOS](/en/macos/)** | [Meet Funput](/en/blog/what-is-funput/) | [macOS setup docs](https://docs.funput.app/en/docs/install/macos)
