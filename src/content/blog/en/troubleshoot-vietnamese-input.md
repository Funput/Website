---
translationKey: khong-go-duoc-tieng-viet
title: 'Can’t type Vietnamese? Start with these checks'
seoTitle: 'Troubleshoot Vietnamese typing with Funput'
description: 'Troubleshoot missing accents, repeated letters and app-specific problems in Funput on Windows, macOS, Linux, iPhone, iPad and Android.'
pubDate: 2026-09-28T00:00:00Z
draft: false
tags:
  - guides
  - vietnamese-typing
  - troubleshooting
---

Does `chaof` stay exactly as typed? Does a word change as soon as you add a tone? Before reinstalling, check **the active keyboard, Vietnamese mode and typing method**. These are separate settings. Opening Funput doesn’t guarantee the current field uses it, and Telex keystrokes won’t work as expected with VNI selected.

To narrow down the problem on your computer or phone, try one sample phrase at each step, then return to the app you need.

## A quick typing test

Open a regular text field in Notepad on Windows or Notes on iPhone. Select Funput, enable Vietnamese if there’s a mode switch and choose **one** method.

| Method | Keys        | Expected result |
| ------ | ----------- | --------------- |
| Telex  | `xin chaof` | xin chào        |
| VNI    | `xin chao2` | xin chào        |

Press Space to finish. In Advanced Telex, start with the Telex example before testing shortcuts.

If your note looks right but another app fails, skip to **Only one app fails** below. If neither shows accents, keep checking the keyboard and method.

## Match the symptom

| Symptom                                              | Check first                                                            |
| ---------------------------------------------------- | ---------------------------------------------------------------------- |
| `chaof` or `chao2` stays unchanged                   | Active keyboard, Vietnamese mode and matching method                   |
| Adding a tone duplicates, loses or changes letters   | Two input methods processing the same keys, or an app-specific problem |
| You downloaded Funput but still see the old keyboard | Enable and select it on mobile or select the input source on Mac       |
| Only one app rejects Vietnamese                      | Windows privilege level or how the app integrates with input methods   |
| `hòa` becomes `hoà`, `khỏe` becomes `khoẻ`           | Tone placement if available in your version                            |

These are starting points. Change one setting at a time so you know what helped.

## Check Telex or VNI

**Telex uses letters for tones. VNI uses numbers.** Choose Telex for `chaof` and VNI for `chao2`. After switching, start a fresh word rather than editing one in progress.

- Acute accent (sắc) — `s` in Telex, `1` in VNI.
- Grave accent (huyền) — `f` in Telex, `2` in VNI.
- Letter đ — `dd` in Telex, `d9` in VNI.

Advanced Telex adds shortcuts and contextual rules. Try standard Telex for comparison if the result feels unfamiliar. See [all three key charts](/en/blog/telex-vni-advanced-telex/).

## Funput is installed but inactive

### Windows

Find Funput in the system tray near the clock, including hidden icons. Open Control Center from that icon to check Vietnamese mode and your typing method.

Temporarily quit any other Vietnamese input tool and try again. Two tools handling the same keys can give unpredictable results. You can leave both installed.

If Funput isn’t running, see [Windows 10 and 11 setup](/en/blog/install-funput-windows-10-11/).

### macOS

Add Funput under **Input Sources**, then select it. Opening Funput Settings alone leaves the current source unchanged.

Under **System Settings → Keyboard**, find input sources, add **Vietnamese → Funput** if missing and select Funput in the Input menu. Check Vietnamese mode in Funput too. Menu names and locations vary by macOS version.

Check requirements on [Funput for macOS](/en/macos/) and follow the [Mac walkthrough](/en/blog/vietnamese-input-for-mac/) or [macOS installation docs](https://docs.funput.app/en/docs/install/macos).

### iPhone and iPad

Check **Settings → General → Keyboard → Keyboards** for Funput. Open Notes, hold the globe and choose **Funput**.

If the keyboard hasn’t picked up your preferred method, review **Allow Full Access** in the [iPhone and iPad setup guide](/en/blog/enable-funput-keyboard-iphone-ipad/). The illustrated steps explain the scope of the permission before you decide.

### Android

Follow the **Set up Funput** card in the app to enable the keyboard. Tap a text field and use Android’s keyboard picker to choose **Funput**. Its location varies by manufacturer and Android version.

Complete both **enable** and **select**. If Funput is missing, see [Funput for Android](/en/android/) or the [Android setup guide](https://docs.funput.app/en/docs/install/android).

### Linux

Identify whether you use **Fcitx5 or IBus**. The `funput` package is for Fcitx5 and `funput-ibus` is for IBus. Keep one input framework active per session.

For Fcitx5, check the add-on and session configuration with:

```bash
fcitx5-diagnose
```

If Funput appears in the list but apps don’t receive text, check settings for your X11 or Wayland environment. On KDE Plasma Wayland with Fcitx5 started through Virtual Keyboard, the documentation recommends saving your work, signing out and signing back in instead of restarting the Fcitx5 process.

See [Funput for Linux](/en/linux/) and [Linux troubleshooting](https://docs.funput.app/en/docs/install/linux/troubleshooting) for your environment.

If only your browser or editor loses accents on Ubuntu, see [Chrome and VS Code troubleshooting](/en/blog/fix-vietnamese-input-ubuntu-chrome-vscode/).

## Only one app fails

If identical keys work in a note but fail elsewhere, record the app name, version and field type. Try another regular text field in the same app if possible.

**Windows.** An app running as administrator may reject input from a standard-privilege typing tool. If the app doesn’t need elevation, reopen it normally and retry. The [Windows guide](/en/blog/install-funput-windows-10-11/) covers cases that require elevated privileges.

**iOS.** Secure password fields use the system keyboard and apps may block third-party keyboards. [Apple’s custom keyboard documentation](https://developer.apple.com/library/archive/documentation/General/Conceptual/ExtensibilityPG/CustomKeyboard.html) describes these limits. Test in Notes before assuming Funput is broken.

**Linux.** Some Qt or XWayland apps need specific integration settings. Check the [session setup guide](https://docs.funput.app/en/docs/install/linux/session-setup) before applying the same environment variables across desktops.

## The accent appears on a different vowel

**Hòa / hoà** and **khỏe / khoẻ** reflect **Traditional** and **Modern** placement. Open **Tone placement** in Funput settings to choose. [Hòa or hoà?](/en/blog/vietnamese-tone-mark-placement/) lists the affected vowel combinations and where to find the option on each device.

Missing or repeated letters are a separate issue. Use a single input method, record the exact keys and test two apps. Those details are more useful than “typing is wrong” if the issue persists.

## Still stuck? Send a reproducible example

[Report an issue on GitHub](https://github.com/Funput/Funput/issues) or email [hello@funput.app](mailto:hello@funput.app). Include:

- Operating system and Funput version.
- Affected app and version.
- Telex, VNI or Advanced Telex.
- Exact keys, expected result and actual result.
- Whether the problem also occurs in a notes app.

For example, “With Telex selected, I typed `xin chaof` in app A and got `xin chaof`. The same keys in Notepad gave `xin chào`.” Use sample text in place of private content. Review Linux diagnostics and redact personal details before posting publicly.

You’re done when the sample works in both your test field and everyday app. If you’re new here, the [Funput introduction](/en/blog/what-is-funput/) will point you to the right download and device guide.
