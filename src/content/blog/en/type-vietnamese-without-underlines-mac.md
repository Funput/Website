---
translationKey: go-tieng-viet-khong-gach-chan-tren-mac
title: 'How to type Vietnamese without an underline on Mac'
seoTitle: 'Type Vietnamese without underlining on Mac with Funput'
description: 'Compare Funput’s direct input with macOS Telex in TextEdit, then use Backspace to change a Vietnamese tone after pressing Space.'
articleImage: /blog/go-tieng-viet-khong-gach-chan-tren-mac/minh-hoa-go-telex-tinh.webp
pubDate: 2026-12-08
draft: false
tags:
  - macos
  - guides
  - vietnamese-input
---

With the built-in macOS Telex keyboard, type `Mua caf` in TextEdit. A line appears under **cà** and disappears when you press Space to commit the word. Funput’s **Type without underlining** mode puts letters directly into supported text fields. Try **Mua cà** both ways, then change it to **Mua cá** after pressing Space.

## What does the underline mean?

A solid line that follows the word you’re typing usually marks text still being composed. Press a tone key and the letters above the line change. If `Space` commits the word, adds a space and moves the underline to the next word as you start typing, you’re looking at _marked text_.

The app shows a temporary version while the input method can still change letters and tones. With marked text, `Space` makes the word part of the document. With Funput’s direct input, letters are already in the document when you see them. Tone keys replace them in place. `Space` still ends the word so you can start another.

A red spelling underline usually persists after you’ve moved on. In **TextEdit → Settings → New Document**, review the spelling options and try a new document to isolate the composition underline. [Apple’s TextEdit spelling guide](https://support.apple.com/en-ie/guide/textedit/txte86b1c1b9/mac).

## Turn on direct input in Funput

Funput for Mac requires **macOS 26** or later. After installing it, open **System Settings → Keyboard**, find Text Input and add Funput to your input sources. [Install and add Funput on Mac](/en/blog/vietnamese-input-for-mac/).

1. **Select the macOS input source.** Choose **Funput** in the menu bar’s Input menu so your keys go through Funput.
2. **Enable Vietnamese.** Check Vietnamese/English mode in Funput’s menu. If it remembers the language per app, you may have to enable Vietnamese again when returning to TextEdit.
3. **Choose a method and display mode.** In **Funput Settings**, choose your preferred method under **Quick controls** on the left. Under **Typing → Text display while typing**, check **Gõ không gạch chân** (Type without underlining). It’s on by default.

**Direct input and tone editing after Backspace work with Telex, Telex+ (Advanced Telex) and VNI** in supported fields. The illustration uses Telex for comparison with macOS.

For **cà**, use `caf` in Telex or Telex+, or `ca2` in VNI. Use the number row above the letters for VNI. If you don’t get a tone, check the input source, Vietnamese mode and typing method.

## Compare the same word in TextEdit

1. Create a new document and select the built-in **Vietnamese – Telex** input source. Type `Mua`, press `Space` and type `caf`. Pause after `f`. Look for the solid line under **cà** in **Mua cà**. Press `Space` and watch the line disappear.
2. Open another new document and choose **Funput**. Repeat `Mua`, `Space`, `caf` and pause. For VNI, substitute `ca2`. With direct input enabled, **cà** appears in the document with the cursor after it. Compare now, since both methods commit the word by the time you press `Space`.

You can also keep Funput selected, turn off direct input in Settings and try a fresh line. Look for the underline, then turn the option back on.

<details open>
  <summary>Animated example</summary>
  <figure>
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="/blog/go-tieng-viet-khong-gach-chan-tren-mac/minh-hoa-go-telex-tinh.webp" />
      <img src="/blog/go-tieng-viet-khong-gach-chan-tren-mac/minh-hoa-go-telex.webp" width="840" height="520" alt="macOS Telex underlines cà in Mua cà. Funput shows no underline and changes Mua cà to Mua cá after Backspace and s." loading="lazy" decoding="async" />
    </picture>
    <figcaption>Typing Mua cà in Telex and changing it to Mua cá after deleting the space.</figcaption>
  </figure>
</details>

## Change the last tone with Backspace

Suppose you wanted **Mua cá** (“Buy fish”) on your shopping list but typed **Mua cà** and pressed Space. Try this on a new line in TextEdit with your usual Funput method.

1. Type **Mua cà**, then `Space`. For **cà**, use `caf` in Telex or Telex+, or `ca2` in VNI.
2. Press `Backspace` (`⌫`) exactly once. That removes the space and puts the cursor immediately after **cà**.
3. Add the acute accent with `s` in Telex or Telex+, or `1` in VNI. Funput changes **Mua cà** to **Mua cá**. Press `Space` to continue.

Leave the cursor where it landed after the space. Another `⌫` deletes a character. For text elsewhere in the document, move the cursor and edit normally. This shortcut is handiest immediately after finishing a word.

## What if the underline stays or the tone won’t change?

**A line flashes in an empty field.** Funput may need the first character to detect direct input support. Keep typing. Starting with `Mua` and a space in TextEdit isolates what happens to **cà**.

**Only one app shows a line.** Some fields, including Google Docs in Chrome, need marked text for Vietnamese input. If TextEdit works, keep typing in that app and let Space commit the word.

**Only TextEdit lets you change the tone.** Funput needs to read the word beside the cursor. The documentation describes inconsistent cursor positions reported by Cursor, in which case Funput leaves the tone alone. Edit directly in that field. [Known macOS limitations](https://docs.funput.app/en/docs/install/macos#known-limitations).

Check the requirements and download [Funput for macOS](/en/macos/) to try it yourself.
