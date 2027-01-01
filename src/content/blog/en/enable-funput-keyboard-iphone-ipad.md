---
translationKey: cach-bat-ban-phim-funput-iphone-ipad
title: 'How to enable the Funput keyboard on iPhone and iPad'
seoTitle: 'Set up the Funput Vietnamese keyboard on iPhone and iPad'
description: 'Add Funput to iOS or iPadOS, understand Allow Full Access, switch keyboards with the globe key and type your first Vietnamese sentence.'
pubDate: 2026-09-27T07:25:00Z
draft: false
tags:
  - guides
  - ios
  - ipad
---

Installed Funput but still see your old keyboard in Messages? iOS probably hasn’t switched yet. **Installing the app and enabling the keyboard are separate steps.** Add Funput in Settings, then select it in a text field.

We’ll walk you from the download to your first Vietnamese sentence. The screenshots from the Funput docs show an iPhone in English. We’ve included the Vietnamese menu path too. Layouts vary slightly on iPad and across OS versions.

## Before you start

You’ll need **iOS 18.6 or later on iPhone** or **iPadOS 18.6 or later on iPad**. Check **Settings → General → About**.

Download [Funput from the App Store](https://apps.apple.com/vn/app/id6788829996). On a computer, open [Funput for iOS](/en/ios/) and scan the QR code with your phone.

You can leave your iPhone’s language as it is. Adding Funput gives you another keyboard option, and you can switch back to the system keyboard whenever you like.

## Step 1. Open Funput after installing it

Launch **Funput** from the Home Screen or App Library. In the **Settings** tab, find the **Finish setting up Funput** card (Hoàn tất thiết lập Funput).

It tracks your progress. Tap **Open Settings** to jump to the relevant settings or follow the path in step 2 manually.

Simply opening and closing the app can leave your previous keyboard active.

## Step 2. Add Funput to your keyboards

On your iPhone or iPad, go to:

**Settings → General → Keyboard → Keyboards → Add New Keyboard… → Funput**

If your device is in Vietnamese, follow:

**Cài đặt → Cài đặt chung → Bàn phím → Các bàn phím → Thêm bàn phím mới… → Funput**

Choose **Funput** under Third-Party Keyboards. Already in your active keyboard list? Skip to step 3.

![Funput under Third-Party Keyboards on the Add New Keyboard screen](../../../assets/blog/ios-install-add.png)

_Choose Funput under Third-Party Keyboards. The suggested Vietnamese keyboard is a separate option._

## Step 3. Understand and enable Full Access

Under **Keyboards**, tap **Funput** and switch on **Allow Full Access** (Cho phép truy cập đầy đủ). Read the iOS notice and confirm if you agree.

![Funput and Allow Full Access switched on in iOS Settings](../../../assets/blog/ios-install-access.png)

_Both Funput and Allow Full Access are enabled here._

### What does this permission do?

iOS separates the Funput app from its keyboard extension. According to the [Funput setup docs](https://docs.funput.app/en/docs/install/ios), Full Access lets the two share typing preferences, themes and personal word suggestions. It also supports haptic and sound options.

Without it, the keyboard may miss settings you chose in the app. That’s why the setup guide includes this step.

### Why does iOS warn me about typing data?

This is a broad permission. [Apple’s custom keyboard documentation](https://developer.apple.com/library/archive/documentation/General/Conceptual/ExtensibilityPG/CustomKeyboard.html) explains that expanded access can give a keyboard network access and shared storage with its containing app. Its scope extends well beyond changing themes.

Funput’s [privacy policy](/en/privacy/) says the input system is designed to keep what you type off Funput’s servers and store preferences locally. Review the policy and [Funput source code](https://github.com/Funput/Funput) before deciding whether to grant access.

## Step 4. Switch to Funput and try it

Adding a keyboard doesn’t automatically switch the app you’re writing in. Try an ordinary field.

1. Create a note in **Notes**.
2. Tap the writing area to bring up the keyboard.
3. **Touch and hold the globe** near the keyboard.
4. Select **Funput**.
5. Try a short phrase such as “xin chào”.

![Hold the globe to open the keyboard menu and select Funput on iPhone](../../../assets/blog/ios-install-switch.png)

_This iPhone screenshot shows the keyboard menu in a search field. The same gesture works in Notes._

A quick tap on the globe can jump straight to another keyboard. If you use several, **hold and select by name**.

After opening the Funput keyboard at least once, return to the app. Once the keyboard confirms access, the card should read **Funput is ready** (Funput đã sẵn sàng).

## Step 5. Choose Telex, VNI or Advanced Telex

Open **Funput → Settings → Keyboard → Typing method**. Names and locations can vary by version.

- **Telex** uses letters for tone marks. Try `xin chaof` → “xin chào”.
- **VNI** uses numbers. Try `xin chao2` → “xin chào”.
- **Advanced Telex / Telex+** keeps Telex and adds context-sensitive shortcuts such as `w`, `[` and `]`.

See the [key charts and examples for all three methods](/en/blog/telex-vni-advanced-telex/) if you’re unsure. Start with what feels familiar and try a few sentences in Notes. You can learn the others later.

## If Funput is missing or accents don’t appear

### Funput isn’t in the globe menu

Check **Settings → General → Keyboard → Keyboards**. Add Funput as in step 2 if needed. Reopen the app you’re typing in, hold the globe and choose Funput.

### I changed the method but the keyboard hasn’t changed

Check **Allow Full Access**, then open Funput in a text field so the keyboard can pick up your settings. Match the keys to the method. `chaof` is Telex and `chao2` is VNI.

### The keyboard changes when I enter a password

[Apple](https://developer.apple.com/library/archive/documentation/General/Conceptual/ExtensibilityPG/CustomKeyboard.html) uses the system keyboard in secure fields. Some apps also block custom keyboards. Test in Notes first to rule that out.

### Funput still says setup is incomplete

After granting access, open the Funput keyboard once and return to the app. If you’re still stuck, record your iOS or iPadOS version, Funput version and the step that failed when [requesting help](mailto:hello@funput.app). Use sample text and leave out passwords and personal messages.

## How do I switch back?

Hold the globe and select another keyboard. You can keep Funput installed.

To remove Funput from the list, open **Settings → General → Keyboard → Keyboards → Edit** and remove its entry. The app itself stays on your device.

Once you can select Funput and see Vietnamese accents appear with Telex or VNI, you’re ready to use it in everyday conversations and notes.

**[Get Funput for iPhone and iPad](/en/ios/)** | [Meet Funput](/en/blog/what-is-funput/) | [iOS setup docs](https://docs.funput.app/en/docs/install/ios)
