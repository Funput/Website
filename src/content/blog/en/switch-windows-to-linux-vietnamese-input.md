---
translationKey: chuyen-windows-sang-linux-go-tieng-viet
title: 'Switch from Windows to Linux and keep typing Vietnamese your way'
seoTitle: 'From Windows to Linux: Type Vietnamese with Funput'
description: 'Keep Telex or VNI as you move to Linux. Choose Fcitx5 or IBus, configure your desktop session and test everyday Vietnamese writing before the switch.'
pubDate: 2026-09-29T01:00:00Z
draft: false
tags:
  - linux
  - digital-transformation
  - vietnamese-typing
---

Trying a new desktop might be what gets you interested in Linux. Using it every day means doing familiar things like answering email, writing documents, searching and messaging in Vietnamese. **Set up Vietnamese input early in your move from Windows to Linux.**

Funput lets you keep Telex or VNI with editions for Fcitx5 and IBus. You’ll learn where to select an input source on the new system while keeping the same keys for accents.

## Start with everyday work

For individuals and teams considering Linux, installing the operating system is only the beginning. What matters is how it feels to open documents, enter customer names, edit reports and talk to colleagues.

A comfortable input method makes the transition easier. Before moving your main workspace, test Linux with the apps and documents you need. For a team, start with a few representative machines and record what works.

| Windows task                 | What to try on Linux                                                  |
| ---------------------------- | --------------------------------------------------------------------- |
| Write email and use web apps | Type accents, edit mid-sentence and send sample text                  |
| Prepare office documents     | Reopen files and check Vietnamese fonts, tables and formatting        |
| Mix Vietnamese and English   | Switch modes, enter product names and paths                           |
| Use familiar shortcuts       | Check the language toggle for conflicts with desktop or app shortcuts |
| Work with older documents    | Identify the encoding and try converting a copy to Unicode            |

Judge the move by what you can accomplish on the new machine. The desktop’s appearance tells you only so much.

## Keep Telex and VNI while learning a new input system

On Windows, Funput runs in the system tray. On Linux, **Funput is a Vietnamese input engine inside Fcitx5 or IBus**. These frameworks connect the engine to your desktop and the text fields in your apps.

Leave the Windows `.exe` on Windows. Install the Linux package for the framework that fits your session.

| Option             | When to consider it                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------------- |
| Funput with Fcitx5 | The recommended setup in Funput’s docs. Configuration depends on your desktop and Wayland or X11 session |
| Funput with IBus   | You want to keep an existing GNOME or Ubuntu setup integrated with IBus                                  |

Use one active input framework per session. Fcitx5 and IBus provide the infrastructure Funput plugs into. You don’t need to remove them to use Funput.

## Install Funput on Ubuntu, Fedora and other supported distributions

The Linux packages listed on our website target **x86-64**. We have instructions for Ubuntu/Debian, Fedora/openSUSE and Arch. Check [Funput for Linux](/en/linux/) before selecting a package.

### 1. Identify the desktop and session type

Open a terminal and run these two read-only commands.

```bash
echo "$XDG_SESSION_TYPE"
echo "$XDG_CURRENT_DESKTOP"
```

Use the output to choose Wayland or X11 and GNOME or KDE instructions. If a value is blank, check system information or the login screen before choosing settings.

### 2. Get the right package from the official source

Open the [Linux installation guide](https://docs.funput.app/en/docs/install/linux/) and select your distribution. The recommended route uses a GPG-signed repository. Once added, it delivers updates through your system package manager.

Install **`funput`** for Fcitx5. For IBus, follow the [Funput on IBus guide](https://docs.funput.app/en/docs/install/linux/ibus) with **`funput-ibus`**.

### 3. Connect the framework to your desktop

This is the easiest step to miss. A successful package installation doesn’t guarantee that applications receive keys through the right framework. Follow the instructions for your desktop session, then sign out and back in when prompted.

On KDE Plasma Wayland, select Fcitx 5 under **Virtual Keyboard**. Wayland and X11 apps connect differently, so avoid applying the same environment variables to every desktop. The [Fcitx5 Wayland documentation](https://fcitx-im.org/wiki/Using_Fcitx_5_on_Wayland) covers each environment.

### 4. Add Funput and select a typing method

For Fcitx5, open **Fcitx5 Configuration**, add an input method, clear **Only Show Current Language** if necessary and search for Funput. For IBus on GNOME, look under **Settings → Keyboard → Input Sources → Vietnamese**. Labels can vary by desktop version.

Choose Telex or VNI in Funput settings and try a regular text field.

| Method | Type        | Result   |
| ------ | ----------- | -------- |
| Telex  | `xin chaof` | xin chào |
| VNI    | `xin chao2` | xin chào |

Advanced Telex is available too. Refresh your memory with [key charts and exercises](/en/blog/telex-vni-advanced-telex/).

<figure>
  <img
    src="/brand/screenshots/linux.png"
    width="960"
    height="878"
    alt="Funput typing preferences on the Linux desktop"
    loading="lazy"
  />
  <figcaption>The Fcitx5 and IBus editions share the same Linux settings interface.</figcaption>
</figure>

## Bring your documents and habits with you

For Unicode documents, check Vietnamese font support and rendering in your chosen app. For older TCVN3 or VNI-Windows files, Funput for Linux includes an encoding converter. Try a short passage and keep the original for comparison. See the [Vietnamese encoding guide](/en/blog/unicode-tcvn3-vni-windows/).

If you use text shortcuts, set up your recurring phrases and test uppercase and lowercase triggers. Check your Vietnamese/English toggle for conflicts with the new desktop.

**The Linux edition doesn’t yet remember Vietnamese or English mode per app the way the Windows edition does.** Plan for that if you often switch between writing Vietnamese and programming.

## Before your first workday

Write an accented paragraph in your browser, office suite and messaging app. Delete letters, edit a sentence, switch windows and retry after a fresh login. These small tests catch issues a single phrase might miss.

If Fcitx5 doesn’t detect Funput, run `fcitx5-diagnose`. If only one app fails, record its name, version and the keys that reproduce the problem. Check [Linux troubleshooting](https://docs.funput.app/en/docs/install/linux/troubleshooting) before changing multiple settings.

## Frequently asked questions

### I use UniKey on Windows. Do I have to relearn typing?

If you use Telex or VNI, choose the same method on Linux. Advanced options and behavior in specific apps can differ. Try a passage you write often.

### Do I need to switch to X11?

Start with your current Wayland or X11 session and follow its setup guide. Test each important app. Input depends on the desktop, framework and receiving app.

### Can I keep using my Windows computer?

Yes. Use Funput with the same typing method on both systems. That lets you try Linux gradually without moving all your work at once.

**Change operating systems and keep your way of writing.** Start with [Funput for Linux](/en/linux/), finish configuring your input source and write a few lines in Vietnamese on your new desktop.
