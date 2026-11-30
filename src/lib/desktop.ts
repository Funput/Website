export const DESKTOP = {
  macos: {
    title: 'Funput cho macOS: Bộ gõ tiếng Việt Telex & VNI trên Mac',
    description:
      'Tải Funput cho Mac miễn phí. Bộ gõ tiếng Việt Telex, VNI cho macOS 26 trở lên, hỗ trợ Apple Silicon và Intel. Cài bằng .pkg hoặc .app.zip, mã nguồn mở.',
    headline: 'Gõ tiếng Việt.',
    accent: 'Rất Mac.',
    lead: 'Một bộ gõ thân thuộc, trong một trải nghiệm rất Mac. Telex và VNI hòa vào nhịp làm việc hằng ngày của bạn.',
    os: 'macOS 26 (Tahoe) trở lên',
    requirements:
      'Apple Silicon hoặc Intel. Bản .pkg cần quyền admin; bản .app.zip có thể cài cho tài khoản hiện tại.',
    features: [
      [
        'Tích hợp vào macOS',
        'Chọn Funput trong nguồn nhập của hệ thống và chuyển bộ gõ bằng phím tắt quen thuộc.',
      ],
      [
        'Telex, Telex+ & VNI',
        'Chọn kiểu gõ bạn thích, gõ tiếng Việt và chuyển mã giữa Unicode, TCVN3 hoặc VNI-Windows.',
      ],
      [
        'Hai cách cài trên Mac',
        'Dùng gói .pkg cho máy có quyền admin hoặc .app.zip để cài riêng cho tài khoản của bạn.',
      ],
    ],
    steps: [
      [
        'Tải bản dành cho Mac',
        'Mở GitHub Releases, chọn tệp .pkg hoặc .app.zip của bản phát hành bạn muốn cài.',
      ],
      [
        'Cài và thêm nguồn nhập',
        'Làm theo tài liệu cài đặt, sau đó mở System Settings → Keyboard → Input Sources → Vietnamese và thêm Funput.',
      ],
      [
        'Chuyển sang Funput',
        'Chọn Funput trong menu nguồn nhập và chọn Telex hoặc VNI. Nếu chưa thấy Funput, đăng xuất rồi đăng nhập lại.',
      ],
    ],
    questions: [
      [
        'Funput có chạy trên Mac Intel không?',
        'Có. Bản macOS là universal binary cho cả Apple Silicon và Intel; yêu cầu macOS 26 (Tahoe) trở lên.',
      ],
      [
        'Cài Funput trên Mac có cần quyền admin không?',
        'Gói .pkg cần quyền admin. Nếu dùng tài khoản Standard, chọn .app.zip và làm theo hướng dẫn cài cho tài khoản hiện tại.',
      ],
    ],
  },
  windows: {
    title: 'Funput cho Windows 10 & 11: Tải trên Microsoft Store',
    description:
      'Tải Funput miễn phí trên Microsoft Store cho Windows 10 và Windows 11. Bộ gõ tiếng Việt Telex, Telex+ và VNI, mã nguồn mở. Cài đặt và cập nhật qua Store.',
    headline: 'Mở lên.',
    accent: 'Gõ tiếng Việt.',
    lead: 'Từ dòng tin nhắn đến trang tài liệu. Telex và VNI quen tay, trong một ứng dụng gọn nhẹ. Nay đã có trên Microsoft Store, để bắt đầu càng dễ dàng.',
    os: 'Windows 10 phiên bản 1809 trở lên | Windows 11',
    requirements:
      'Bản x86-64, cài từ Microsoft Store. Windows on ARM chạy qua mô phỏng; chưa có bản ARM riêng. Bản portable vẫn có trên GitHub.',
    features: [
      [
        'Cài dễ. Cập nhật gọn.',
        'Tải Funput từ Microsoft Store và nhận bản cập nhật qua Store. Không cần tự tìm tệp cài đặt.',
      ],
      [
        'Kiểu gõ quen tay',
        'Hỗ trợ Telex, Telex+ và VNI; chuyển mã văn bản giữa Unicode, TCVN3 và VNI-Windows.',
      ],
      [
        'Theo nhịp làm việc',
        'Giao diện riêng cho Windows, với tùy chọn khởi động cùng máy để bộ gõ luôn sẵn sàng.',
      ],
    ],
    steps: [
      [
        'Cài từ Microsoft Store',
        'Mở trang Funput trên Microsoft Store, chọn Nhận hoặc Cài đặt và chờ hoàn tất.',
      ],
      [
        'Mở ứng dụng',
        'Mở Funput từ menu Start. Biểu tượng ở khay hệ thống giúp bạn mở cài đặt và điều khiển bộ gõ.',
      ],
      [
        'Chọn kiểu gõ',
        'Chọn Telex hoặc VNI rồi thử gõ tiếng Việt. Bạn có thể bật khởi động cùng Windows trong cài đặt.',
      ],
    ],
    questions: [
      [
        'Funput hỗ trợ Windows nào?',
        'Funput hỗ trợ Windows 10 từ phiên bản 1809 (build 17763) và Windows 11. Bản phát hành dành cho x86-64.',
      ],
      [
        'Funput đã có trên Microsoft Store chưa?',
        'Có. Funput đã có trên Microsoft Store. Bạn có thể cài miễn phí qua nút tải trên trang này, rồi mở ứng dụng từ menu Start.',
      ],
      [
        'Cập nhật bản Microsoft Store thế nào?',
        'Microsoft Store quản lý bản cập nhật của bản cài từ Store. Mở Store để kiểm tra và tải bản cập nhật Funput; không cần thay tệp .exe thủ công.',
      ],
      [
        'Tôi vẫn dùng bản portable được không?',
        'Có. Bản .exe portable vẫn được cung cấp trên GitHub Releases. Xem hướng dẫn cài Windows để chọn cách phù hợp; nên thoát bản đang chạy trước khi mở bản khác.',
      ],
    ],
  },
  linux: {
    title: 'Funput cho Linux: Bộ gõ tiếng Việt Fcitx5 & IBus',
    description:
      'Cài Funput cho Linux: bộ gõ tiếng Việt Telex, VNI với Fcitx5 hoặc IBus. Hỗ trợ Ubuntu, Debian, Fedora, openSUSE và Arch trên x86-64. Miễn phí, mã nguồn mở.',
    headline: 'Linux của bạn.',
    accent: 'Tiếng Việt của bạn.',
    lead: 'Dù bạn chọn Fcitx5 hay IBus, cách gõ vẫn quen thuộc. Funput đưa Telex và VNI vào môi trường Linux bạn yêu thích.',
    os: 'Linux x86-64 | Fcitx5 hoặc IBus',
    requirements:
      'Debian/Ubuntu (.deb), Fedora/openSUSE (.rpm) và Arch (pacman). Chọn framework phù hợp với phiên desktop của bạn.',
    features: [
      [
        'Fcitx5 hoặc IBus',
        'Fcitx5 là lựa chọn mặc định của trình cài. Bạn cũng có thể chọn IBus cho môi trường đã cấu hình sẵn.',
      ],
      [
        'Nhiều bản phân phối',
        'Có hướng dẫn và gói cài cho Ubuntu, Debian, Fedora, openSUSE và Arch trên x86-64.',
      ],
      [
        'Cùng một cách gõ',
        'Telex, Telex+ và VNI; hỗ trợ chuyển mã Unicode, TCVN3 và VNI-Windows trong giao diện cài đặt.',
      ],
    ],
    steps: [
      [
        'Chọn cách cài',
        'Mở tài liệu Linux để chọn gói theo bản phân phối và framework Fcitx5 hoặc IBus.',
      ],
      [
        'Cấu hình phiên desktop',
        'Làm theo hướng dẫn cho desktop và Wayland hoặc X11 đang dùng. Với Fcitx5 ngoài KDE, cần cấu hình môi trường cho phiên đăng nhập.',
      ],
      [
        'Thêm Funput',
        'Thêm Funput trong Fcitx5 Configuration hoặc Input Sources của IBus. Đăng xuất rồi đăng nhập lại theo hướng dẫn và chọn kiểu gõ.',
      ],
    ],
    questions: [
      [
        'Funput dùng được trên Ubuntu và Fedora không?',
        'Có. Tài liệu hướng dẫn các gói Debian/Ubuntu (.deb), Fedora/openSUSE (.rpm) và Arch (pacman), với bản phát hành x86-64.',
      ],
      [
        'Nên chọn Fcitx5 hay IBus?',
        'Fcitx5 là lựa chọn được khuyến nghị trong tài liệu Funput. IBus phù hợp nếu bạn muốn giữ framework đã được cấu hình trong GNOME/Ubuntu. Xem hướng dẫn theo desktop trước khi cài.',
      ],
    ],
  },
} as const;

export const DESKTOP_EN = {
  macos: {
    title: 'Funput for Mac | Free Vietnamese Input Method for macOS',
    description:
      'Type Vietnamese with Telex, Telex+, or VNI on your Mac. Funput is free and open source for Apple silicon and Intel Macs running macOS 26 or later.',
    headline: 'Type Vietnamese',
    accent: 'on your Mac.',
    lead: 'Add Funput to your Mac’s input sources and write in Vietnamese with familiar Telex or VNI keystrokes. Switch input methods with the macOS shortcut you already use.',
    os: 'macOS 26 (Tahoe) or later',
    requirements:
      'Runs on Apple silicon and Intel Macs. The .pkg installer requires administrator access. The .app.zip version can be installed for your user account.',
    features: [
      [
        'Use it like any Mac input source',
        'Select Funput from the input menu or switch to it with your usual keyboard shortcut.',
      ],
      [
        'Type and convert Vietnamese text',
        'Choose Telex, Telex+, or VNI and convert text between Unicode, TCVN3, and VNI-Windows.',
      ],
      [
        'Choose how to install',
        'Use the .pkg installer for a system-wide installation or the .app.zip download for your own account.',
      ],
    ],
    steps: [
      [
        'Download Funput for Mac',
        'Open GitHub Releases and choose the .pkg installer or .app.zip archive for the release you want.',
      ],
      [
        'Add Funput as an input source',
        'Follow the installation guide, then open System Settings → Keyboard. Under Text Input, edit your input sources and add Funput under Vietnamese.',
      ],
      [
        'Select Funput and start typing',
        'Switch to Funput from the input menu and choose Telex or VNI. If Funput is missing from the list, sign out of macOS and back in.',
      ],
    ],
    questions: [
      [
        'Will Funput run on my Intel Mac?',
        'Yes. The universal macOS build runs on both Intel and Apple silicon Macs with macOS 26 or later.',
      ],
      [
        'Do I need administrator access?',
        'You need it for the .pkg installer. With a standard user account, download .app.zip and follow the per-user installation steps.',
      ],
    ],
  },
  windows: {
    title: 'Funput for Windows 10 and 11 | Microsoft Store Download',
    description:
      'Download Funput for free from the Microsoft Store. Type Vietnamese with Telex, Telex+, or VNI on Windows 10 and 11, or get the portable build from GitHub.',
    headline: 'Vietnamese typing',
    accent: 'for Windows.',
    lead: 'Write messages and documents in Vietnamese with Telex or VNI. Install Funput from the Microsoft Store, or download the portable build from GitHub.',
    os: 'Windows 10 (version 1809 or later) or Windows 11',
    requirements:
      'The Windows release is built for x86-64. Windows on Arm runs it through emulation. You can install from the Microsoft Store or use the portable build.',
    features: [
      [
        'Install and update through the Store',
        'The Microsoft Store handles installation and updates for the Store version.',
      ],
      [
        'Keep your preferred input method',
        'Use Telex, Telex+, or VNI. Convert existing Vietnamese text between Unicode, TCVN3, and VNI-Windows.',
      ],
      [
        'Keep Funput ready when you sign in',
        'Enable startup in Funput’s Windows settings and manage the input method from the system tray.',
      ],
    ],
    steps: [
      [
        'Get Funput from the Microsoft Store',
        'Open the Funput listing, select Get or Install, and wait for Windows to finish installing it.',
      ],
      [
        'Open Funput from Start',
        'Once Funput is running, use the system tray icon to open settings or control the input method.',
      ],
      [
        'Choose how you type',
        'Select Telex or VNI and try typing in Vietnamese. You can also have Funput start when you sign in to Windows.',
      ],
    ],
    questions: [
      [
        'Which Windows versions are supported?',
        'Funput runs on Windows 10 version 1809 (build 17763) or later and on Windows 11. The release is built for x86-64.',
      ],
      [
        'Where do I install the Microsoft Store version?',
        'Use the Microsoft Store button on this page to install Funput for free, then open it from the Start menu.',
      ],
      [
        'How do I update the Store version?',
        'Open the Microsoft Store to check for updates. The Store handles the update for you.',
      ],
      [
        'Can I still use the portable build?',
        'Yes. GitHub Releases has the portable .exe. Exit any running copy of Funput before opening a different build.',
      ],
    ],
  },
  linux: {
    title: 'Funput for Linux | Vietnamese Input with Fcitx5 or IBus',
    description:
      'Type Vietnamese with Telex, Telex+, or VNI on Linux. Find the free, open-source Funput package for your distribution and set it up with Fcitx5 or IBus.',
    headline: 'Vietnamese input',
    accent: 'for Linux.',
    lead: 'Use Telex or VNI on your Linux desktop. Funput comes in Fcitx5 and IBus builds so you can choose the one that fits your setup.',
    os: 'Linux with Fcitx5 or IBus',
    requirements:
      'The installation guide covers Debian and Ubuntu (.deb), Fedora and openSUSE (.rpm), and Arch (pacman). Check the guide for packages for your architecture.',
    features: [
      [
        'Choose your input framework',
        'Start with Fcitx5 or choose IBus if your desktop already uses it and you want to keep that setup.',
      ],
      [
        'Install for your distribution',
        'Find packages and setup instructions for Ubuntu, Debian, Fedora, openSUSE, and Arch.',
      ],
      [
        'Type and convert Vietnamese text',
        'Use Telex, Telex+, or VNI and convert between Unicode, TCVN3, and VNI-Windows in Funput settings.',
      ],
    ],
    steps: [
      [
        'Choose a package',
        'Use the Linux installation guide to select the Fcitx5 or IBus package for your distribution and architecture.',
      ],
      [
        'Configure your desktop session',
        'Follow the instructions for your desktop and for Wayland or X11. Some Fcitx5 setups require configuring the login session and signing out and back in.',
      ],
      [
        'Enable Funput',
        'Add Funput in Fcitx5 Configuration or in your IBus input sources, then select your preferred input method.',
      ],
    ],
    questions: [
      [
        'Can I use Funput on Ubuntu or Fedora?',
        'Yes. The Linux guide covers both. Choose the package for your distribution, input framework, and architecture.',
      ],
      [
        'Should I use Fcitx5 or IBus?',
        'Fcitx5 is the recommended starting point. Choose IBus if your desktop already uses it, as Ubuntu with GNOME commonly does.',
      ],
    ],
  },
} as const;
