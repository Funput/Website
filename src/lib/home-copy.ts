import { localizedDocsHome, localizedInstallDocs, type Locale } from './locales';

const vi = {
  hero: {
    eyebrow: 'FUNPUT | BỘ GÕ TIẾNG VIỆT MÃ NGUỒN MỞ',
    headline: { first: 'Gõ là', emphasis: 'Fun,', second: 'Input là chuẩn' },
    lead: [
      'Gõ vui theo cách của bạn. Tiếng Việt trọn từng dấu.',
      'Telex hay VNI, Funput đồng hành cùng bạn',
      'từ máy tính đến điện thoại.',
    ],
    download: 'Tải Funput miễn phí',
    explore: 'Chơi với dấu',
    onDevice: 'Xử lý nhập liệu trên thiết bị',
    free: '100% miễn phí',
    newsBadge: 'MỚI',
    storeNews: 'Funput đã có trên Microsoft Store',
    keyArtLabel: 'Phím chữ ấ và những dấu tiếng Việt',
    artCaption: 'Vui từng phím. Chuẩn từng dấu.',
    footer: 'THÊM VUI KHI GÕ. TRỌN VẸN TỪNG CHỮ.',
    scroll: 'CUỘN ĐỂ KHÁM PHÁ',
  },
  keyboardMotto: 'GÕ VUI. CHUẨN TIẾNG VIỆT.',
  platformRibbon: {
    label: 'Hỗ trợ năm hệ điều hành',
    first: 'MỘT BỘ GÕ.',
    second: 'MỌI NƠI BẠN ĐẾN.',
  },
  playground: {
    eyebrow: '01 / NHỎ MÀ CÓ VÕ',
    headline: ['Một dấu nhỏ.', 'Một nghĩa khác.'],
    lead: ['Tiếng Việt đẹp từ những điều rất nhỏ.', 'Chạm vào một dấu, xem điều gì xảy ra.'],
    letterLabel: 'CHỮ QUEN. CẢM HỨNG MỚI.',
    controlLabel: 'THỬ THÊM MỘT CHÚT CÁ TÍNH',
    groupLabel: 'Chọn dấu tiếng Việt',
    note: ['Sáu thanh điệu. Vô vàn điều muốn nói.', 'Funput đồng hành cùng từng phím gõ của bạn.'],
    demoNote: 'Minh họa dấu tiếng Việt, không phải bộ gõ trực tuyến',
  },
  principles: {
    eyebrow: '02 / CỨ GÕ. CỨ LÀ BẠN.',
    headline: ['Ý tưởng của bạn.', 'Tiếng nói của bạn.', 'Dữ liệu cũng vậy.'],
    source: 'Khám phá mã nguồn',
    items: [
      {
        title: 'Riêng tư là mặc định.',
        body: 'Nhập liệu được xử lý trên thiết bị. Những gì bạn gõ thuộc về bạn.',
      },
      {
        title: 'Quen tay, ngay từ đầu.',
        body: 'Telex hay VNI, chọn cách bạn vẫn gõ. Giữ nguyên thói quen, tiếp tục dòng suy nghĩ.',
      },
      {
        title: 'Mở mã nguồn. Mở khả năng.',
        body: 'Tự do tìm hiểu, kiểm tra và đóng góp. Một bộ gõ được xây dựng cùng cộng đồng.',
      },
    ],
  },
  downloads: {
    eyebrow: '03 / MANG FUNPUT THEO BẠN',
    headline: ['Máy tính hay điện thoại,', 'đều có Funput.'],
    lead: ['Một cảm giác gõ quen thuộc.', 'Từ bàn làm việc đến lòng bàn tay.'],
    stores: {
      windows: {
        description:
          'Từ tin nhắn đến tài liệu. Cài dễ dàng, gõ quen tay và cập nhật qua Microsoft Store.',
        requirements: 'Windows 10 từ 1809 | Windows 11',
        badge: 'MỚI TRÊN STORE',
      },
      ios: {
        description:
          'Một bàn phím, trọn từng dấu. Mang Telex và VNI quen thuộc vào iPhone và iPad.',
        requirements: 'iOS / iPadOS 18.6 trở lên',
        badge: 'SẴN SÀNG TẢI',
      },
      android: {
        description:
          'Gõ vui trên mọi hành trình. Bàn phím tiếng Việt cho điện thoại và máy tính bảng Android.',
        requirements: 'Android 8.0 trở lên',
        badge: 'SẴN SÀNG TẢI',
      },
    },
    storeDetails: (name: string) => `Khám phá bản ${name}`,
    free: 'Miễn phí',
    otherPlatforms: 'Cũng có trên máy tính bạn yêu thích',
    linuxInstall: 'Hướng dẫn cài',
    macDownload: 'Xem bản tải trên GitHub',
    actionSuffix: (name: string) => ` cho ${name}`,
    desktopDetails: (name: string) => `Tìm hiểu Funput cho ${name}`,
  },
  gettingStarted: {
    eyebrow: '04 / BẮT ĐẦU VỚI FUNPUT',
    headline: ['Quen từ cách gõ.', 'Rõ từng lựa chọn.'],
    lead: 'Chọn Telex, Telex nâng cao hoặc VNI trong giao diện dành riêng cho thiết bị của bạn. Xem hướng dẫn để cài đặt và gõ câu tiếng Việt đầu tiên.',
    learnMore: { label: 'Tìm hiểu Funput', href: '/blog/funput-la-gi/' },
    screenshotAlt: 'Cài đặt Funput trên Windows với các lựa chọn Telex, Telex+ và VNI',
    screenshotCaption: 'Giao diện Funput trên Windows',
    guides: [
      {
        label: 'CHỌN KIỂU GÕ',
        title: 'Telex, VNI hay Telex nâng cao?',
        description: 'Bảng phím và ví dụ để chọn cách gõ hợp tay.',
        href: '/blog/telex-vni-va-telex-nang-cao/',
      },
      {
        label: 'IPHONE & IPAD',
        title: 'Bật bàn phím Funput',
        description: 'Từng bước thêm bàn phím, cấp quyền và bắt đầu gõ.',
        href: '/blog/cach-bat-ban-phim-funput-iphone-ipad/',
      },
      {
        label: 'WINDOWS 10 & 11',
        title: 'Cài Funput trên Windows',
        description: 'Cài từ Microsoft Store, chọn kiểu gõ và bắt đầu gõ tiếng Việt.',
        href: '/blog/cai-funput-windows-10-11/',
      },
    ],
  },
  closing: {
    eyebrow: 'THÊM DẤU CHO CHỮ. THÊM VUI CHO NGÀY.',
    headline: ['Gõ điều', 'bạn muốn.'],
    lead: 'Bắt đầu bằng một lời chào.',
    greeting: 'Xin chào, Funput.',
    action: 'Cùng gõ thôi',
  },
};

const en: typeof vi = {
  hero: {
    eyebrow: 'FUNPUT | OPEN-SOURCE VIETNAMESE INPUT',
    headline: { first: 'Vietnamese', emphasis: 'typing,', second: 'your way.' },
    lead: [
      'Use Telex or VNI to write in Vietnamese on your computer, phone, or tablet. Funput is free and open source, and it processes what you type on your device.',
    ],
    download: 'Download Funput',
    explore: 'Explore Vietnamese tones',
    onDevice: 'On-device processing',
    free: 'Free to use',
    newsBadge: 'NEW',
    storeNews: 'Funput is now on the Microsoft Store',
    keyArtLabel: 'The Vietnamese letter ấ on a key, surrounded by accent marks',
    artCaption: 'Every tone mark in its place.',
    footer: 'VIETNAMESE TYPING MADE SIMPLE.',
    scroll: 'SCROLL TO EXPLORE',
  },
  keyboardMotto: 'MADE FOR VIETNAMESE.',
  platformRibbon: {
    label: 'Supported operating systems',
    first: 'ONE INPUT METHOD.',
    second: 'FIVE PLATFORMS.',
  },
  playground: {
    eyebrow: '01 / THE SIX TONES',
    headline: ['One tone mark.', 'A different meaning.'],
    lead: [
      'Tone marks can change the meaning of a Vietnamese word.',
      'Choose one to see it in action.',
    ],
    letterLabel: 'THE LETTER A',
    controlLabel: 'CHOOSE A TONE',
    groupLabel: 'Vietnamese tones',
    note: ['Vietnamese has six tones.', 'Funput lets you type each one with Telex or VNI.'],
    demoNote: 'Interactive illustration of Vietnamese tone marks',
  },
  principles: {
    eyebrow: '02 / BUILT AROUND YOUR TYPING',
    headline: ['Your words.', 'Your voice.', 'Your privacy.'],
    source: 'View the source code',
    items: [
      {
        title: 'Private by design',
        body: 'Funput processes your keystrokes on your device. What you type stays yours.',
      },
      {
        title: 'Familiar from the first word',
        body: 'Stick with Telex or VNI and focus on what you want to say.',
      },
      {
        title: 'Open source, built with the community',
        body: 'Anyone can inspect the code, report an issue, or contribute to Funput.',
      },
    ],
  },
  downloads: {
    eyebrow: '03 / DOWNLOAD FUNPUT',
    headline: ['Type Vietnamese', 'on your devices.'],
    lead: ['Keep the typing method you know,', 'from your desk to wherever you go.'],
    stores: {
      windows: {
        description:
          'Use Telex or VNI in your everyday Windows apps. Install Funput and get updates through the Microsoft Store.',
        requirements: 'Windows 10 version 1809 or later | Windows 11',
        badge: 'NEW STORE RELEASE',
      },
      ios: {
        description: 'Add a Vietnamese keyboard to your iPhone or iPad and type with Telex or VNI.',
        requirements: 'iOS or iPadOS 18.6 or later',
        badge: 'AVAILABLE NOW',
      },
      android: {
        description: 'Write in Vietnamese with a keyboard built for Android phones and tablets.',
        requirements: 'Android 8.0 or later',
        badge: 'AVAILABLE NOW',
      },
    },
    storeDetails: (name: string) => `Explore Funput for ${name}`,
    free: 'Free',
    otherPlatforms: 'Also available for macOS and Linux',
    linuxInstall: 'Installation guide',
    macDownload: 'View downloads on GitHub',
    actionSuffix: (name: string) => ` for ${name}`,
    desktopDetails: (name: string) => `Explore Funput for ${name}`,
  },
  gettingStarted: {
    eyebrow: '04 / GET STARTED',
    headline: ['Pick your preferred', 'input method.'],
    lead: 'Choose Telex, Advanced Telex (Telex+), or VNI in Funput’s settings. Follow a setup guide and start writing in Vietnamese.',
    learnMore: {
      label: 'Get to know Funput',
      href: new URL('docs/intro', localizedDocsHome('en')).href,
    },
    screenshotAlt: 'Funput settings on Windows with options for Telex, Telex+, and VNI',
    screenshotCaption: 'Funput settings on Windows, shown in Vietnamese',
    guides: [
      {
        label: 'TYPING GUIDE',
        title: 'Telex or VNI?',
        description: 'See the key mappings for both methods and try them with examples.',
        href: new URL('docs/input-methods/vietnamese', localizedDocsHome('en')).href,
      },
      {
        label: 'IPHONE & IPAD',
        title: 'Enable the Funput keyboard',
        description: 'Add Funput in Settings and switch to it when you type.',
        href: localizedInstallDocs('en', 'ios'),
      },
      {
        label: 'WINDOWS 10 & 11',
        title: 'Install Funput on Windows',
        description: 'Get Funput from the Microsoft Store and choose how you want to type.',
        href: localizedInstallDocs('en', 'windows'),
      },
    ],
  },
  closing: {
    eyebrow: 'READY TO WRITE IN VIETNAMESE?',
    headline: ['Make every', 'word yours.'],
    lead: 'Say hello to Funput.',
    greeting: 'Xin chào!',
    action: 'Get Funput',
  },
};

export const HOME_COPY: Record<Locale, typeof vi> = { vi, en };

export const ENGLISH_DESKTOP_CARDS = {
  macos: {
    description:
      'Add Funput to your Mac’s input sources and type with the Telex or VNI method you know.',
    requirements: 'macOS 26 (Tahoe) or later',
  },
  linux: {
    description:
      'Choose Fcitx5 or IBus and use the same Vietnamese typing method on your Linux desktop.',
    requirements: 'Compatible with Fcitx5 and IBus',
  },
};
