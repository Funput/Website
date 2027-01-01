import type { Locale } from './locales';

const vi = {
  vniGuide: {
    label: 'Ví dụ gõ từ đá bằng VNI',
    keys: 'Phím bạn gõ',
    result: 'Chữ hiện ra',
    letter: 'tạo chữ',
    tone: 'đặt dấu sắc',
  },
  vniExercise: {
    exercise: 'Bài',
    hint: 'Gợi ý',
    keys: 'Chuỗi phím VNI',
    forExercise: 'cho bài',
    check: 'Kiểm tra',
    answer: 'Xem đáp án',
    correct: (target: string) => `Đúng rồi! Bạn đã gõ được “${target}”.`,
    retry: 'Chưa đúng. Xem gợi ý rồi thử lại.',
    empty: 'Nhập chuỗi phím VNI để kiểm tra.',
  },
  ubuntuCover: {
    label: 'Gõ c h a o rồi nhấn f trong Telex để thêm dấu huyền vào chữ chào.',
  },
  ubuntuSession: {
    wayland: 'GNOME trên Wayland',
  },
  terminal: {
    button: 'Sao chép',
    copied: 'Đã sao chép',
    manual: 'Nhấn Ctrl + C',
  },
  typing: {
    title: 'Thử gõ ngay',
    note: 'Gõ trực tiếp bằng bộ gõ đang dùng, rồi nhấn dấu cách.',
    method: 'Kiểu gõ của câu mẫu',
    keys: 'Phím cần gõ',
    result: 'Chữ cần thấy',
    input: 'Ô thử gõ của bạn',
    match: 'Có dấu rồi!',
  },
  restore: {
    input: 'Bạn gõ',
    keys: 't, e, x, t, dấu cách',
    space: 'Dấu cách',
    off: 'Tắt tự khôi phục',
    on: 'Bật tự khôi phục',
    key: 'Phím',
    caption:
      'đặt dấu ngã trong Telex. Khi tự khôi phục được bật, Funput trả từ này về đúng chuỗi phím đã gõ.',
  },
  shortcut: {
    label: 'Ví dụ gõ tắt sau khi đã tạo mục cm trong Funput',
    title: 'ÍT PHÍM HƠN, ĐỦ Ý HƠN',
    input: 'BẠN GÕ',
    output: 'FUNPUT ĐIỀN',
    caption: 'Tạo một lần trong bảng gõ tắt. Dùng lại khi viết email, nhắn tin hay soạn tài liệu.',
  },
  suggestion: {
    nextLabel: 'Sau từ xin và dấu cách, thanh gợi ý có thể hiện chào',
    nextTitle: 'SAU MỘT CẶP BẠN HAY VIẾT',
    previous: 'BẠN VỪA GÕ',
    predicted: 'THANH CÓ THỂ HIỆN',
    label: 'Gõ wor, thanh gợi ý hiện work, world và words',
    title: 'TỪ NGÀY CÀI ĐẦU',
    input: 'BẠN GÕ',
    bar: 'THANH GỢI Ý',
    nextCaption:
      'Máy mới chưa có chữ này. Funput hiện chào khi bạn đã viết “xin chào” hơn một lần, và cặp đó rõ hơn các từ khác.',
    caption:
      'Hai chữ Latin là đủ để hỏi từ điển tiếng Anh đi kèm. Chạm từ nào cũng được; work đứng đầu.',
  },
  tone: {
    keysLabel: 'Gõ hoaf rồi dấu cách: kiểu truyền thống ra hòa, kiểu hiện đại ra hoà',
    keysTitle: 'GÕ MỘT LẦN, DẤU TỰ VÀO CHỖ',
    input: 'BẠN GÕ (TELEX)',
    grave: ', phím dấu huyền',
    old: 'KIỂU CŨ · TRUYỀN THỐNG',
    new: 'KIỂU MỚI · HIỆN ĐẠI',
    traditional: 'TRUYỀN THỐNG',
    modern: 'HIỆN ĐẠI',
    label: 'So sánh kiểu cũ hòa, khỏe, thủy với kiểu mới hoà, khoẻ, thuỷ',
    title: 'CÙNG MỘT TỪ, HAI CÁCH ĐẶT DẤU',
    keysCaption:
      'Telex hofa hay VNI hoa2 cũng ra cùng kết quả. Bạn giữ thói quen gõ, Funput đặt dấu theo kiểu đã chọn.',
    caption:
      'Chữ tô màu là chữ mang dấu thanh. Hai kiểu chỉ khác nhau ở vần oa, oe, uy khi sau đó không có phụ âm cuối.',
  },
  typo: {
    barLabel: 'Ba thao tác trên thanh gợi ý của Funput',
    barTitle: 'TRÊN THANH GỢI Ý',
    keep: 'GIỮ NGUYÊN',
    replace: 'SỬA THÀNH',
    undo: 'HOÀN TÁC',
    label: 'Gõ tpoi rồi nhấn dấu cách, Funput sửa thành tôi',
    title: 'TRƯỢT MỘT PHÍM, RA ĐÚNG TỪ',
    input: 'BẠN GÕ',
    mistake: ', phím chạm lệch',
    output: 'FUNPUT SỬA',
    barCaption:
      'Giữ nguyên và Sửa thành hiện khi từ chưa chốt. Hoàn tác hiện sau khi Funput đã sửa, cho tới phím tiếp theo.',
    caption: 'Phím p nằm cạnh o. tpoi không phải âm tiết tiếng Việt, nên dấu cách đổi thành tôi.',
  },
  windows: {
    open: (alt: string) => `Xem ảnh lớn — ${alt}`,
  },
  recap: {
    next: 'Đọc tiếp',
    zoom: (n: number, alt: string) => `Phóng to ảnh ${n}. ${alt}`,
  },
  newYear: {
    label: 'Funput chúc mừng năm mới 2027',
    wish: 'Chúc mừng năm mới',
  },
};

const en = {
  vniGuide: {
    label: 'How to type đá with VNI',
    keys: 'Keys you press',
    result: 'What you get',
    letter: 'turns d into',
    tone: 'adds the acute accent',
  },
  vniExercise: {
    exercise: 'Exercise',
    hint: 'Hint',
    keys: 'VNI keystrokes',
    forExercise: 'for exercise',
    check: 'Check answer',
    answer: 'Show answer',
    correct: (target: string) => `Correct! You typed “${target}”.`,
    retry: 'Not quite. Check the hint and try again.',
    empty: 'Enter the VNI keystrokes first.',
  },
  ubuntuCover: {
    label: 'In Telex, type c h a o, then press f to add the grave accent and get chào.',
  },
  ubuntuSession: {
    wayland: 'GNOME on Wayland',
  },
  terminal: {
    button: 'Copy',
    copied: 'Copied',
    manual: 'Press Ctrl + C',
  },
  typing: {
    title: 'Try it now',
    note: 'Type with your current input method, then press Space.',
    method: 'Input method for the example',
    keys: 'Keys to press',
    result: 'Expected text',
    input: 'Type here',
    match: 'The accent is in place!',
  },
  restore: {
    input: 'You type',
    keys: 't, e, x, t, Space',
    space: 'Space',
    off: 'Auto-restore off',
    on: 'Auto-restore on',
    key: 'The key',
    caption:
      'adds a tilde in Telex. With auto-restore on, Funput restores the original keystrokes.',
  },
  shortcut: {
    label: 'How the cm shortcut expands in Funput',
    title: 'SAY MORE WITH FEWER KEYS',
    input: 'YOU TYPE',
    output: 'FUNPUT INSERTS',
    caption: 'Set up the shortcut once and reuse it in emails, messages and documents.',
  },
  suggestion: {
    nextLabel: 'After you type xin and press Space, Funput may suggest chào',
    nextTitle: 'WORDS YOU OFTEN TYPE TOGETHER',
    previous: 'YOU JUST TYPED',
    predicted: 'YOU MIGHT SEE',
    label: 'Type wor to see work, world and words in the suggestion bar',
    title: 'FROM DAY ONE',
    input: 'YOU TYPE',
    bar: 'SUGGESTION BAR',
    nextCaption:
      'On a new device, Funput hasn’t learned this pair yet. It suggests chào once you’ve typed “xin chào” more than once and chào is the most likely word to follow xin.',
    caption:
      'Two Latin letters are enough to search the built-in English dictionary. Tap any suggestion. Here, work comes first.',
  },
  tone: {
    keysLabel:
      'Type hoaf and press Space to get hòa in the traditional style or hoà in the modern style',
    keysTitle: 'SAME KEYS, AUTOMATIC TONE PLACEMENT',
    input: 'YOU TYPE (TELEX)',
    grave: ', the grave accent key',
    old: 'OLD STYLE · TRADITIONAL',
    new: 'NEW STYLE · MODERN',
    traditional: 'TRADITIONAL',
    modern: 'MODERN',
    label: 'Compare traditional hòa, khỏe, thủy with modern hoà, khoẻ, thuỷ',
    title: 'ONE WORD, TWO TONE MARK POSITIONS',
    keysCaption:
      'Typing hofa in Telex or hoa2 in VNI works too. Keep typing as usual and Funput places the tone mark according to your chosen style.',
    caption:
      'The highlighted vowel carries the tone mark. The two styles differ only when a syllable ends in oa, oe or uy.',
  },
  typo: {
    barLabel: 'Three actions in the Funput suggestion bar',
    barTitle: 'IN THE SUGGESTION BAR',
    keep: 'KEEP',
    replace: 'CHANGE TO',
    undo: 'UNDO',
    label: 'Type tpoi and press Space to let Funput correct it to tôi',
    title: 'ONE SLIP, THE RIGHT WORD',
    input: 'YOU TYPE',
    mistake: ', pressed by mistake',
    output: 'FUNPUT CORRECTS TO',
    barCaption:
      'Keep and Change to appear while you’re typing a word. After Funput corrects it, Undo stays available until your next keystroke.',
    caption:
      'The p key is next to o. Since tpoi isn’t a valid Vietnamese syllable, Funput changes it to tôi when you press Space.',
  },
  windows: {
    open: (alt: string) => `View full-size image — ${alt}`,
  },
  recap: {
    next: 'Keep reading',
    zoom: (n: number, alt: string) => `Enlarge image ${n}. ${alt}`,
  },
  newYear: {
    label: 'Happy New Year 2027 from Funput',
    wish: 'Happy New Year',
  },
};

export const BLOG_COPY: Record<Locale, typeof vi> = { vi, en };

export function blogCopy(locale: string | undefined) {
  return BLOG_COPY[locale === 'en' ? 'en' : 'vi'];
}
