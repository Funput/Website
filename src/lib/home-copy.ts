import { localizedDocsHome, localizedInstallDocs, privacyPaths, type Locale } from './locales';
import { FUNPUT_CONSTANTS as links } from './constants';

const compareVi = '/blog/telex-vni-va-telex-nang-cao/';
const compareEn = new URL('docs/input-methods/vietnamese', localizedDocsHome('en')).href;

const vi = {
  hero: {
    typing: 'Gõ là',
    input: 'Input là',
    result: 'chuẩn',
    lead: 'Funput là bộ gõ tiếng Việt mã nguồn mở cho máy tính và điện thoại. Ứng dụng hỗ trợ ba kiểu gõ Telex, Telex+ và VNI, cùng tính năng gõ tắt và tự khôi phục từ tiếng Anh.',
    download: 'Tải miễn phí',
  },
  platforms: {
    title: 'Gõ tiếng Việt ở mọi nơi.',
    label: 'Chọn nền tảng',
    prefix: 'Funput cho',
    details: 'Tìm hiểu thêm',
    scan: 'Quét để tải',
    macDownload: 'Tải từ GitHub',
    linuxInstall: 'Hướng dẫn cài đặt',
    windows: {
      lead: 'Bạn có thể cài đặt và cập nhật Funput qua Microsoft Store.',
      features: ['Tự khởi động cùng Windows', 'Chuyển đổi giữa Unicode, TCVN3 và VNI-Windows'],
    },
    macos: {
      lead: 'Thêm Funput vào danh sách nguồn nhập của macOS để chuyển bộ gõ bằng phím tắt.',
      features: ['Hỗ trợ cả Apple Silicon và Intel', 'Bản .app.zip không cần quyền quản trị'],
    },
    linux: {
      lead: 'Có sẵn gói cài đặt cho Ubuntu, Debian, Fedora, openSUSE và Arch Linux.',
      features: ['Tích hợp với Fcitx5 hoặc IBus', 'Dùng trên cả Wayland và X11'],
    },
    ios: {
      lead: 'Thêm Funput vào danh sách bàn phím trong phần Cài đặt của iPhone hoặc iPad.',
      features: ['Đổi bàn phím bằng nút hình quả địa cầu', 'Giao diện Liquid Glass trên iOS 26'],
    },
    android: {
      lead: 'Mở ứng dụng Funput để bật bàn phím và chọn kiểu gõ bạn quen dùng.',
      features: ['Hỗ trợ điện thoại và máy tính bảng', 'Gợi ý từ khi soạn tin nhắn'],
    },
  },
  features: {
    title: 'Funput giúp bạn gõ thế nào?',
    pause: 'Tạm dừng minh họa',
    play: 'Tiếp tục minh họa',
    mixed: {
      title: 'Gõ xen tiếng Việt và tiếng Anh',
      body: 'Nếu Telex biến “text” thành “tẽt”, tính năng tự khôi phục tiếng Anh sẽ trả lại từ bạn vừa gõ.',
    },
    shortcut: {
      title: 'Gõ tắt trên mọi nền tảng',
      body: 'Lưu “Cảm ơn bạn!” vào bảng gõ tắt với từ khóa “cm”. Lần sau, bạn chỉ cần gõ “cm” rồi nhấn phím cách.',
    },
    fix: {
      title: 'Tự sửa khi chạm nhầm phím',
      body: 'Lỡ chạm vào “p” thay vì “o”? Trên iPhone, iPad và Android, Funput có thể sửa “tpoi” thành “tôi” khi bạn nhấn phím cách.',
    },
    suggest: {
      title: 'Gợi ý từ tiếp theo',
      body: 'Trên điện thoại và máy tính bảng, Funput học những cụm từ bạn hay dùng. Chẳng hạn, sau “xin”, bàn phím có thể gợi ý “chào”.',
    },
    local: {
      title: 'Xử lý ngay trên thiết bị',
      body: 'Funput không gửi nội dung bạn gõ về máy chủ. Bàn phím chỉ lưu các từ đã học trên thiết bị của bạn.',
    },
    open: {
      title: 'Mã nguồn mở',
      body: 'Cả năm phiên bản dùng chung một lõi xử lý tiếng Việt. Bạn có thể xem và chỉnh sửa mã nguồn theo giấy phép MIT.',
    },
    github: 'Xem mã nguồn trên GitHub',
  },
  faq: {
    title: 'Câu hỏi thường gặp.',
    docs: 'Xem tài liệu',
    items: [
      {
        question: 'Funput có miễn phí không?',
        answer: 'Có. Bạn có thể tải và sử dụng Funput miễn phí trên cả năm nền tảng.',
        links: [['Chọn phiên bản', '#platforms']],
      },
      {
        question: 'Funput có thu thập nội dung tôi gõ không?',
        answer:
          'Không. Khi bạn bật gợi ý từ, bàn phím có thể ghi nhớ những từ bạn hay dùng. Dữ liệu này chỉ được lưu trên thiết bị của bạn.',
        links: [['Chính sách quyền riêng tư', privacyPaths.vi]],
      },
      {
        question: 'Funput hỗ trợ những kiểu gõ nào?',
        answer:
          'Funput hỗ trợ ba kiểu gõ trên cả máy tính và điện thoại. Để viết “cảm ơn”, bạn gõ “carm own” với Telex, “carm [n” với Telex nâng cao (Telex+) hoặc “cam3 o7n” với VNI.',
        links: [['So sánh các kiểu gõ', compareVi]],
      },
      {
        question: 'Làm thế nào để cài đặt Funput?',
        answer:
          'Chọn hệ điều hành ở phần tải xuống rồi làm theo hướng dẫn. Trên điện thoại và máy tính bảng, hãy bật bàn phím Funput trong cài đặt hệ thống sau khi cài ứng dụng.',
        links: [
          ['Cài trên Windows', '/blog/cai-funput-windows-10-11/'],
          ['Bật trên iPhone và iPad', '/blog/cach-bat-ban-phim-funput-iphone-ipad/'],
          ['Các nền tảng khác', localizedInstallDocs('vi')],
        ],
      },
      {
        question: 'Tôi có thể xem mã nguồn ở đâu?',
        answer:
          'Bạn có thể xem mã nguồn của cả năm phiên bản trên GitHub. Đây cũng là nơi để báo lỗi hoặc đề xuất tính năng mới.',
        links: [
          ['Mã nguồn trên GitHub', links.GITHUB_URL],
          ['Tìm hiểu Funput', '/blog/funput-la-gi/'],
        ],
      },
    ],
  },
};

const en: typeof vi = {
  hero: {
    typing: 'Typing is',
    input: 'Input is',
    result: 'precise',
    lead: 'Funput is an open-source Vietnamese keyboard for desktop and mobile. Use Telex, Advanced Telex, or VNI. All keystrokes are processed on your device.',
    download: 'Download for free',
  },
  platforms: {
    title: 'Type Vietnamese anywhere.',
    label: 'Choose a platform',
    prefix: 'Funput for',
    details: 'Learn more',
    scan: 'Scan to download',
    macDownload: 'Download from GitHub',
    linuxInstall: 'Installation guide',
    windows: {
      lead: 'Install and update Funput through the Microsoft Store.',
      features: ['Start Funput when you sign in', 'Convert between Unicode, TCVN3 and VNI-Windows'],
    },
    macos: {
      lead: 'Add Funput to your Mac’s input sources and switch with your usual keyboard shortcut.',
      features: ['Works on Apple Silicon and Intel', 'Install the .app.zip without admin access'],
    },
    linux: {
      lead: 'Packages are available for Ubuntu, Debian, Fedora, openSUSE, and Arch Linux.',
      features: ['Integrates with Fcitx5 or IBus', 'Works with Wayland and X11'],
    },
    ios: {
      lead: 'Add Funput to the list of keyboards in Settings on your iPhone or iPad.',
      features: ['Switch keyboards with the globe key', 'Liquid Glass on iOS 26'],
    },
    android: {
      lead: 'Open the Funput app to enable the keyboard and choose your input method.',
      features: ['Designed for phones and tablets', 'Get word suggestions as you type'],
    },
  },
  features: {
    title: 'How does Funput help you type?',
    pause: 'Pause animations',
    play: 'Resume animations',
    mixed: {
      title: 'Mix Vietnamese and English',
      body: 'Telex can turn “text” into “tẽt”. Enable English auto-restore to get “text” back when you finish the word.',
    },
    shortcut: {
      title: 'Text shortcuts on every platform',
      body: 'Save “cm” as a shortcut for “Cảm ơn bạn!” Then type “cm” and press Space to insert the whole phrase.',
    },
    fix: {
      title: 'Autocorrect for mistyped keys',
      body: 'On iPhone, iPad, and Android, Funput can correct a slip like “tpoi” to “tôi” when you press Space.',
    },
    suggest: {
      title: 'Next-word suggestions',
      body: 'On phones and tablets, the keyboard learns phrases you use often. If you regularly type “xin chào”, it can suggest “chào” after “xin”.',
    },
    local: {
      title: 'On-device processing',
      body: 'Funput processes keystrokes locally. Words the keyboard learns for suggestions stay on your device, too.',
    },
    open: {
      title: 'Open source',
      body: 'All five versions share the same Vietnamese input engine. You can read and modify its code under the MIT license.',
    },
    github: 'View source on GitHub',
  },
  faq: {
    title: 'Frequently asked questions.',
    docs: 'Read the docs',
    items: [
      {
        question: 'Is Funput free?',
        answer: 'Yes. You can download and use Funput for free on all five platforms.',
        links: [['Choose a platform', '#platforms']],
      },
      {
        question: 'Does Funput collect what I type?',
        answer:
          'No. Funput does not send what you type to a server. If you enable word suggestions, the keyboard stores the words it learns only on your device.',
        links: [['Privacy policy', privacyPaths.en]],
      },
      {
        question: 'Which input methods does Funput support?',
        answer:
          'Choose Telex, Advanced Telex (Telex+), or VNI on both desktop and mobile. To type “cảm ơn”, use “carm own” in Telex, “carm [n” in Advanced Telex or “cam3 o7n” in VNI.',
        links: [['Compare input methods', compareEn]],
      },
      {
        question: 'How do I install Funput?',
        answer:
          'Choose your operating system in the download section and follow the installation instructions. On phones and tablets, enable the Funput keyboard in your device settings.',
        links: [
          ['Windows', localizedInstallDocs('en', 'windows')],
          ['iPhone and iPad', localizedInstallDocs('en', 'ios')],
          ['Other platforms', localizedInstallDocs('en')],
        ],
      },
      {
        question: 'Where can I find the source code?',
        answer:
          'The source code for all five platforms is on GitHub. You can also report bugs and request features there.',
        links: [
          ['Source code on GitHub', links.GITHUB_URL],
          ['About Funput', new URL('docs/intro', localizedDocsHome('en')).href],
        ],
      },
    ],
  },
};

export const HOME_COPY: Record<Locale, typeof vi> = { vi, en };
