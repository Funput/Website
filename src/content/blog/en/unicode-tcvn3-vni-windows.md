---
translationKey: unicode-tcvn3-vni-windows
title: 'Unicode, TCVN3 and VNI-Windows: Fixing garbled Vietnamese text'
seoTitle: 'Unicode, TCVN3 and VNI-Windows: Convert Vietnamese text'
description: 'Tell a font problem from an encoding mismatch and convert older Vietnamese documents to Unicode with Funput on Windows, macOS or Linux.'
pubDate: 2026-09-29T00:10:00Z
draft: false
tags:
  - unicode
  - text-conversion
  - vietnamese
---

A Vietnamese document reads perfectly on an older computer. Then you change the font and strange characters appear. The problem may lie in the **text encoding**, even if your keyboard works perfectly. Unicode is usually the right choice for new writing in modern apps. TCVN3 and VNI-Windows turn up mostly in older files.

Before converting anything, separate how you type, how characters are represented and how they look. It’ll save you from converting the same unreadable text back and forth.

## Typing methods, encodings and fonts

| Concept       | What it does                           | Examples                                                    |
| ------------- | -------------------------------------- | ----------------------------------------------------------- |
| Typing method | Turns keystrokes into accented letters | Telex `as` and VNI `a1` both produce “á”                    |
| Encoding      | Represents characters in text          | Unicode, TCVN3 (ABC), VNI-Windows                           |
| Font          | Draws characters on screen             | Arial, Times New Roman, fonts designed for legacy encodings |

**Typing with VNI doesn’t require VNI-Windows encoding.** You can type Unicode with VNI. Likewise, switching from Telex to VNI won’t repair existing text with the wrong encoding.

For accents in new text, see our [Telex and VNI guide](/en/blog/telex-vni-advanced-telex/). Here we’ll focus on text you already have.

## When to use each encoding

**Unicode** is a character encoding standard covering many languages, including Vietnamese. It gives systems a shared way to exchange text. Read the [Unicode Consortium’s introduction](https://www.unicode.org/faq/basic_q.html).

**TCVN3 (ABC)** and **VNI-Windows** are older Vietnamese encodings found in archives. Documents often rely on matching fonts. Names like `.VnTime` and `VNI-Times` offer clues, but one file may contain passages copied from different sources.

| Situation                                     | Approach                                                                          |
| --------------------------------------------- | --------------------------------------------------------------------------------- |
| New email, article or document                | Use Unicode and a font with Vietnamese support                                    |
| Old document only readable in one font        | Identify the source encoding before converting to Unicode                         |
| Recipient requires a legacy encoding          | Keep your Unicode original, convert a separate copy and check for lost characters |
| Some sections read correctly and others don’t | Handle sections by source instead of assuming one encoding throughout             |

## Can changing fonts fix Vietnamese text?

Changing fonts can help when the text is correct but the font lacks certain characters. **A font change leaves the encoding untouched.** To use TCVN3 text as Unicode, you still need to convert it.

Work on a copy. Select a short passage, apply a font with Vietnamese support and inspect it. If characters still look scrambled, check the encoding. Empty squares can indicate missing glyphs, though that symptom alone is inconclusive.

For plain text, check how the app decodes the file. UTF-8 is one way of representing Unicode as bytes. The [Unicode Consortium’s documentation](https://www.unicode.org/faq/utf_bom.html) explains UTF-8, UTF-16 and UTF-32.

## Convert Vietnamese text with Funput

Funput’s desktop **encoding converter** supports precomposed Unicode, decomposed Unicode, TCVN3 (ABC) and VNI-Windows. Start small to identify the source before processing a large document.

1. **Keep the original.** Make a copy and select a passage with a good range of Vietnamese marks.
2. **Open Chuyển mã (Convert encoding).** On Windows, right-click Funput in the system tray. On Mac, open Tools in settings. On Linux, use the conversion tool in settings or Funput Chuyển mã in the applications menu.
3. **Paste the passage and check the source.** Choose the encoding that matches the text. Even with automatic detection, inspect the preview.
4. **Choose the destination.** For modern apps, try precomposed Unicode unless the recipient specifies otherwise.
5. **Read the result and warnings.** Check ă, â, ê, ô, ơ, ư, đ and their tones. If something’s wrong, revisit the source setting and start from the original passage.
6. **Paste into the document copy.** Choose a font with Vietnamese support and double-check names, figures and punctuation before saving.

> Pasting focuses on the text itself. Tables, images and formatting from Word or PDF files may not survive.

Need the desktop app? Choose [Windows](/en/windows/), [macOS](/en/macos/) or [Linux](/en/linux/).

## Precomposed or decomposed Unicode?

Both are Unicode. For many accented letters, the precomposed form uses a single character that includes the accent. The decomposed form uses a base letter plus combining marks. They can look identical while differing internally.

A document using decomposed Unicode doesn’t need conversion to TCVN3 or VNI-Windows. If you need a consistent form, check what the receiving app expects. The [Unicode normalization FAQ](https://www.unicode.org/faq/normalization.html) explains NFC and NFD.

## Frequently asked questions

### Can I recover characters replaced by question marks?

If question marks have overwritten the original characters and you saved that version, a converter can’t infer what was there. Find the original, check version history or reopen the source with the right encoding.

### Is garbled text copied from a PDF always an encoding problem?

No. A PDF may have a broken character map or contain scanned images requiring optical character recognition. TCVN3 conversion only helps in specific cases.

### What if old text reads correctly but new typing looks wrong?

Check input separately from display. Look at the active input method, typing rules and font at the cursor. See [Troubleshoot Vietnamese input](/en/blog/troubleshoot-vietnamese-input/).

**Try a short passage first.** Once you know the source and can read the result, convert the rest while keeping the original for comparison.
