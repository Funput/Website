---
translationKey: bo-go-tieng-viet-linux-hien-dai
title: 'Why choose Funput for Vietnamese typing on a modern Linux desktop?'
seoTitle: 'Vietnamese typing on Linux with Funput, Fcitx5 and IBus'
description: 'Evaluate Funput’s Fcitx5 and IBus integration, GTK4 settings, package updates and compatibility with the Linux apps you use every day.'
pubDate: 2026-09-29T01:05:00Z
draft: false
tags:
  - linux
  - vietnamese-input
  - open-source
---

**A Vietnamese input method for Linux needs to keep up with your working environment.** Getting the accents right comes first. Over time, clear installation instructions, straightforward updates and solutions for app-specific quirks matter too.

Funput brings Telex, Advanced Telex and VNI to Linux through Fcitx5 or IBus, with a GTK4 settings app, an encoding converter and its own package repository. If you’re juggling workarounds from aging guides, it may be time to try a tool with a clearer setup and testing process.

## When is it worth switching?

Consider reviewing your setup if:

- The installation guide assumes a Linux version far removed from yours.
- An important app has an input problem with no suitable fix for the current version.
- Each desktop upgrade sends you hunting for patches or rebuilding packages without documentation.
- You can’t tell where to download, update or report bugs.

An older project or a quiet commit history alone doesn’t prove abandonment. Check releases, compatibility work, documentation and distribution patches. Stable software may need few changes to serve you well.

> When your desktop or apps change, is there a clear path to updates and support that lets you keep working?

## What Funput offers Linux users

### Familiar methods with graphical settings

Funput supports **Telex, Advanced Telex and VNI** with [traditional or modern tone placement](/en/blog/vietnamese-tone-mark-placement/), as in “hòa” or “hoà”. Adjust methods, text shortcuts and input preferences in the settings app without hand-editing configuration files.

The Fcitx5 and IBus editions share a **GTK4 and libadwaita** interface. One place for settings helps when you’re coming from Windows. See [how to keep your typing habits when moving to Linux](/en/blog/switch-windows-to-linux-vietnamese-input/).

### Choose Fcitx5 or IBus to match your environment

Funput integrates with both frameworks. The project recommends Fcitx5. IBus lets you keep your existing GNOME or Ubuntu input-source workflow.

The distribution name alone tells only part of the story. Two Ubuntu systems with different desktops or session types may need different settings. See [Fcitx5 setup](https://fcitx-im.org/wiki/Setup_Fcitx_5) and the [Wayland guide](https://fcitx-im.org/wiki/Using_Fcitx_5_on_Wayland).

### Update through your package manager

The GPG-signed **repo.funput.app** repository includes instructions for apt, dnf, zypper and pacman. Add the repository and install the correct package to receive new releases through system package updates, without hunting for another download each time.

When upgrades happen depends on when you run updates or your system’s update policy. If you install a standalone GitHub Releases package without the repository, you manage the next upgrade yourself.

### Tools beyond accents

Funput for Linux includes **text shortcuts** and **conversion** between precomposed Unicode, decomposed Unicode, TCVN3 (ABC) and VNI-Windows. They’re useful for recurring phrases and older Vietnamese documents.

If a file only reads correctly with a legacy font, try converting a short section to Unicode before moving it into your workflow. The [conversion guide](/en/blog/unicode-tcvn3-vni-windows/) helps distinguish encoding issues from font problems.

## How to evaluate maintenance

Look for evidence behind claims that an input method is “new” or “modern”.

| Question                                 | Where to check for Funput                                                                                          |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Are releases and change notes available? | [GitHub Releases](https://github.com/Funput/Funput/releases)                                                       |
| Does installation suit my system?        | [Linux documentation](https://docs.funput.app/en/docs/install/linux/)                                              |
| Are real problems covered?               | [Linux troubleshooting](https://docs.funput.app/en/docs/install/linux/troubleshooting)                             |
| Can I inspect the code and report bugs?  | [Source repository](https://github.com/Funput/Funput) and [GitHub Issues](https://github.com/Funput/Funput/issues) |
| Is data handling documented?             | [Privacy policy](/en/privacy/)                                                                                     |

Read how maintainers investigate issues and what they need to reproduce them. An open issue count alone tells you little. Check Releases for your platform. You’ll get a more current picture than an old forum comment can provide.

## Try Funput before replacing your current input method

**Step 1. Record your environment.** Note the distribution, desktop, Wayland or X11 session, framework and usual typing method. Save the configuration you’d need to switch back.

**Step 2. Follow the official installation instructions.** Start on the [Linux page](/en/linux/). Choose the package and setup for your desktop session. Let only one framework receive keys in a session to avoid Fcitx5 and IBus conflicts.

**Step 3. Test real work.** Try the following in your everyday browser, office suite or editor.

| Test                                                | What to watch                                   |
| --------------------------------------------------- | ----------------------------------------------- |
| Type `xin chaof` with Telex or `xin chao2` with VNI | Expect “xin chào”                               |
| Edit an accented word mid-sentence                  | Does surrounding text stay intact?              |
| Delete letters and keep typing                      | Any missing or repeated characters?             |
| Switch windows while writing                        | Is the text preserved?                          |
| Sign out and back in                                | Does the framework start with Funput available? |

**Step 4. Decide based on the results.** For problems in important apps, record the keys, actual output and software versions. Use sample text in reports and review diagnostic output before sharing it.

If Text Editor works but Chrome or VS Code loses accents, use our [Ubuntu checks](/en/blog/fix-vietnamese-input-ubuntu-chrome-vscode/) to isolate the app.

For KDE Plasma on Wayland, see [how to check Funput and Fcitx5 when accents are missing](/en/blog/fix-vietnamese-input-kde-plasma-wayland/).

## Limitations to know about

Linux input depends on the framework, desktop and app. Wayland support doesn’t guarantee identical behavior in every field.

Funput for Linux **doesn’t yet remember Vietnamese or English mode per app**. The docs describe **Direct input** as experimental, so try it in the apps you need. The troubleshooting guide covers differences in Chrome, WPS and Electron-based editors.

On KDE Wayland, follow the sign-out and sign-in instructions after configuration changes or updates. Running `fcitx5 -r` can break the current session’s input connection.

## Frequently asked questions

### Does Funput replace Fcitx5 or IBus?

No. Funput handles Vietnamese inside your chosen framework. Configure that framework for your desktop too.

### Is Funput free and open source?

Yes. Funput uses the MIT license. The code and issue tracker are public on GitHub so you can review development before deciding.

### How should a team moving to Linux try Funput?

Choose machines representative of your desktops and apps. Repeat the same typing, editing and window-switching tests on each. Record the package versions, framework and settings that worked, then use those findings for an internal guide before a wider rollout.

**Vietnamese typing deserves the same care as the rest of your new Linux desktop.** [Explore Funput for Linux](/en/linux/) and try it in your everyday work.
