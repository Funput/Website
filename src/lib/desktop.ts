export const DESKTOP = {
  macos: {
    title: 'Funput cho Mac | Bộ gõ tiếng Việt trên macOS',
    description:
      'Tải Funput miễn phí cho máy Mac dùng chip Apple Silicon hoặc Intel. Xem cách chọn bản cài, thêm nguồn nhập và gõ tiếng Việt trên macOS 26 trở lên.',
    headline: 'Gõ tiếng Việt',
    accent: 'trên Mac',
    lead: 'Funput hoạt động như một nguồn nhập của macOS. Sau khi cài, bạn có thể chọn Funput ngay trên thanh menu để gõ tiếng Việt bằng Telex, Telex+ hoặc VNI.',
    os: 'macOS 26 (Tahoe) trở lên',
    requirements: 'Máy Mac dùng chip Apple Silicon và Intel đều dùng chung một bản cài.',
    features: [
      [
        'Chuyển bộ gõ',
        'Bạn có thể dùng phím tắt chuyển nguồn nhập của macOS để đổi giữa Funput và bàn phím tiếng Anh. Phím tắt thường dùng là Control + phím cách.',
      ],
      [
        'Gõ tắt khi viết email',
        'Lưu “Trân trọng,” vào bảng gõ tắt với từ khóa “tt”. Khi viết thư, gõ “tt” rồi nhấn phím cách để chèn lời kết.',
      ],
      [
        'Chuyển mã văn bản',
        'Nếu tài liệu cũ dùng bảng mã TCVN3 hoặc VNI-Windows, bạn có thể chuyển nội dung sang Unicode để đọc và chỉnh sửa.',
      ],
    ],
    steps: [
      [
        'Tải và cài Funput từ GitHub',
        'Nếu có quyền quản trị, mở tệp .pkg để cài cho mọi tài khoản. Nếu chỉ cài cho mình, giải nén tệp .app.zip rồi kéo Funput.app vào thư mục ~/Library/Input Methods trong Finder.',
      ],
      [
        'Thêm nguồn nhập tiếng Việt',
        'Mở Cài đặt hệ thống → Bàn phím. Trong phần Nhập văn bản, chọn Sửa bên cạnh Nguồn nhập. Nhấn dấu +, chọn Tiếng Việt → Funput rồi nhấn Thêm.',
      ],
      [
        'Chọn kiểu gõ và thử trong Ghi chú',
        'Chọn Funput trên thanh menu. Trong cài đặt Funput, mở mục Cách gõ và chọn Telex, Telex nâng cao hoặc VNI. Nếu dùng Telex, thử gõ “chaof” để viết “chào”.',
      ],
    ],
    questions: [
      [
        'Tôi nên tải tệp .pkg hay .app.zip?',
        'Chọn .pkg nếu bạn có quyền quản trị và muốn cài cho mọi người dùng trên máy. Bản .app.zip chỉ cài cho tài khoản hiện tại và không cần quyền quản trị.',
      ],
      [
        'Tại sao tôi chưa thấy Funput trong Nguồn nhập?',
        'Đăng xuất khỏi macOS rồi đăng nhập lại. Nếu vẫn chưa thấy, kiểm tra xem Funput.app có nằm trong /Library/Input Methods/ hoặc ~/Library/Input Methods/ không.',
      ],
      [
        'Tôi dùng Mac Intel thì tải bản nào?',
        'Bạn dùng cùng bản cài với máy Mac chạy chip Apple Silicon. Máy cần chạy macOS 26 trở lên.',
      ],
    ],
  },
  windows: {
    title: 'Funput cho Windows 10 và 11 | Bộ gõ tiếng Việt miễn phí',
    description:
      'Cài Funput từ Microsoft Store hoặc tải bản chạy trực tiếp từ GitHub. Gõ tiếng Việt bằng Telex, Telex+ hoặc VNI trên Windows 10 và 11.',
    headline: 'Gõ tiếng Việt',
    accent: 'trên Windows',
    lead: 'Bạn có thể cài đặt và cập nhật Funput qua Microsoft Store. Nếu muốn chạy trực tiếp, hãy tải bản portable (.exe) từ GitHub.',
    os: 'Windows 10 phiên bản 1809 trở lên | Windows 11',
    requirements:
      'Bản tải về dành cho máy x86-64. Trên máy dùng chip ARM, Windows chạy bản x86-64 qua chế độ giả lập.',
    features: [
      [
        'Chuyển giữa tiếng Việt và tiếng Anh',
        'Nhấp vào biểu tượng Funput cạnh đồng hồ để đổi ngôn ngữ. Biểu tượng có màu khi bạn đang gõ tiếng Việt.',
      ],
      [
        'Đọc văn bản dùng bảng mã cũ',
        'Nhấp chuột phải vào biểu tượng Funput rồi chọn Chuyển mã để đổi văn bản từ TCVN3 hoặc VNI-Windows sang Unicode.',
      ],
      [
        'Mở cùng Windows',
        'Trong Cài đặt → Tổng quan, bật Khởi động cùng Windows để không phải mở lại Funput mỗi lần đăng nhập.',
      ],
    ],
    steps: [
      [
        'Cài từ Microsoft Store',
        'Trên trang Funput trong Microsoft Store, chọn Nhận hoặc Cài đặt. Khi cài xong, chọn Mở.',
      ],
      [
        'Bật chế độ tiếng Việt',
        'Nhấp vào biểu tượng Funput cạnh đồng hồ trên thanh tác vụ. Bật tiếng Việt rồi chọn Telex, Telex nâng cao hoặc VNI.',
      ],
      [
        'Gõ thử trong Notepad',
        'Mở Notepad và thử viết “chào”. Với Telex hoặc Telex+, gõ “chaof”. Với VNI, gõ “chao2”.',
      ],
    ],
    questions: [
      [
        'Biểu tượng Funput nằm ở đâu sau khi cài đặt?',
        'Mở Funput từ menu Start. Nếu biểu tượng chưa hiện cạnh đồng hồ, nhấp vào mũi tên trên thanh tác vụ để xem các biểu tượng ẩn.',
      ],
      [
        'Vì sao chữ bị lặp hoặc sai dấu?',
        'Kiểm tra xem có hai bộ gõ tiếng Việt đang chạy cùng lúc không. Nếu có, hãy thoát một bộ gõ rồi thử lại trong Notepad.',
      ],
      [
        'Cập nhật Funput bằng cách nào?',
        'Nếu cài qua Microsoft Store, hãy kiểm tra bản cập nhật trong Store. Với bản chạy trực tiếp, nhấp chuột phải vào biểu tượng Funput rồi chọn Kiểm tra cập nhật.',
      ],
      [
        'Tôi có thể chuyển từ bản portable sang bản Microsoft Store không?',
        'Có. Hãy thoát bản portable trước khi mở bản vừa cài từ Microsoft Store để tránh cả hai cùng xử lý phím.',
      ],
    ],
  },
  linux: {
    title: 'Funput cho Linux | Bộ gõ tiếng Việt cho Fcitx5 và IBus',
    description:
      'Cài Funput trên Ubuntu, Debian, Fedora, openSUSE hoặc Arch Linux. Chọn bản Fcitx5 hoặc IBus và thiết lập bộ gõ tiếng Việt cho Wayland hoặc X11.',
    headline: 'Gõ tiếng Việt',
    accent: 'trên Linux',
    lead: 'Funput gõ tiếng Việt thông qua Fcitx5 hoặc IBus. Nếu máy đang dùng IBus, hãy chọn bản dành cho IBus. Nếu chưa biết chọn bản nào, bạn có thể bắt đầu với Fcitx5.',
    os: 'Linux x86-64 | Fcitx5 hoặc IBus',
    requirements:
      'Chọn gói .deb cho Ubuntu hoặc Debian, gói .rpm cho Fedora hoặc openSUSE. Trên Arch Linux, cài bằng pacman.',
    features: [
      [
        'Chọn kiểu gõ',
        'Trong cài đặt Funput, chọn Telex, Telex nâng cao hoặc VNI. Với Telex nâng cao, bạn có thể nhấn phím [ để gõ “ơ” và phím ] để gõ “ư”.',
      ],
      [
        'Gõ xen tiếng Anh',
        'Nếu Telex đổi “text” thành “tẽt”, hãy bật tính năng tự khôi phục tiếng Anh để lấy lại từ gốc khi gõ xong.',
      ],
      [
        'Chuyển mã văn bản',
        'Mở công cụ Chuyển mã trong cài đặt Funput để chuyển văn bản giữa Unicode, TCVN3 và VNI-Windows.',
      ],
    ],
    steps: [
      [
        'Cài gói Funput',
        'Trong hướng dẫn cài đặt, chọn Fcitx5 hoặc IBus rồi làm theo các bước dành cho bản phân phối Linux của bạn.',
      ],
      [
        'Thiết lập cho Wayland hoặc X11',
        'Chọn hướng dẫn theo môi trường bạn đang dùng. Ví dụ, trên KDE Plasma với Wayland, chọn Fcitx 5 trong mục Virtual Keyboard nếu bạn cài bản Fcitx5.',
      ],
      [
        'Thêm Funput vào danh sách bộ gõ',
        'Với Fcitx5, mở Fcitx 5 Configuration và thêm Funput. Với IBus trên GNOME, thêm Funput trong Input Sources. Đăng xuất rồi đăng nhập lại để áp dụng thay đổi.',
      ],
    ],
    questions: [
      [
        'Tôi dùng Ubuntu với GNOME thì chọn bản nào?',
        'Ubuntu với GNOME thường dùng IBus. Chọn bản IBus để tiếp tục chuyển bộ gõ trong mục Nguồn nhập của GNOME. Nếu đã chuyển sang Fcitx5, hãy cài bản tương ứng.',
      ],
      [
        'Vì sao Funput không hiện trong Fcitx5?',
        'Kiểm tra xem bạn có cài đúng bản dành cho Fcitx5 không. Trong Fcitx 5 Configuration, nhấn dấu +, bỏ chọn Only Show Current Language rồi tìm Funput trong nhóm Vietnamese.',
      ],
      [
        'Đã chọn Funput nhưng vẫn không gõ được dấu thì làm gì?',
        'Thử gõ trong một trình soạn thảo khác. Nếu ứng dụng nào cũng gặp lỗi, kiểm tra lại phần thiết lập Wayland hoặc X11 trong hướng dẫn cài đặt. Lưu công việc trước khi đăng xuất và đăng nhập lại.',
      ],
    ],
  },
} as const;
export const DESKTOP_EN = {
  macos: {
    title: 'Funput for Mac | Free Vietnamese Input Method for macOS',
    description:
      'Download Funput for Intel and Apple silicon Macs running macOS 26 or later. Choose an installer, add an input source, and type Vietnamese with Telex, Telex+, or VNI.',
    headline: 'Type Vietnamese',
    accent: 'on your Mac',
    lead: 'Add Funput as a macOS input source. You can then switch between Funput and your English keyboard using the Mac input menu or a keyboard shortcut.',
    os: 'macOS 26 (Tahoe) or later',
    requirements: 'The same download works on both Intel and Apple silicon Macs.',
    features: [
      [
        'Switch input sources',
        'Select Funput from the menu bar. If you use the default macOS shortcuts, try Control + Space to switch input sources.',
      ],
      [
        'Save email sign-offs',
        'Save your sign-off in Funput’s shortcuts. For example, you can type “tt” and press Space to insert “Trân trọng,” at the end of an email.',
      ],
      [
        'Convert older documents',
        'If a document uses TCVN3 or VNI-Windows, convert its text to Unicode before editing it.',
      ],
    ],
    steps: [
      [
        'Choose a download on GitHub Releases',
        'Run the .pkg installer to install Funput for all users with administrator approval. For your account only, unzip the .app.zip file and move Funput.app to the ~/Library/Input Methods folder in Finder.',
      ],
      [
        'Add a Vietnamese input source',
        'Open System Settings → Keyboard. Under Text Input, click Edit next to Input Sources. Click +, select Vietnamese → Funput, then click Add.',
      ],
      [
        'Try it in Notes',
        'Select Funput from the input menu. In Funput settings, choose Telex, Advanced Telex, or VNI. With Telex, type “chaof” in Notes to get “chào”.',
      ],
    ],
    questions: [
      [
        'Should I download .pkg or .app.zip?',
        'Use .pkg if you have administrator access and want to install Funput for everyone on the Mac. Use .app.zip to install it for your own account without administrator access.',
      ],
      [
        'Why is Funput missing from Input Sources?',
        'Sign out of macOS and sign back in. If Funput still doesn’t appear, check that Funput.app is in /Library/Input Methods/ or ~/Library/Input Methods/.',
      ],
      [
        'Which version should I download for an Intel Mac?',
        'The same installer works for Intel and Apple silicon Macs running macOS 26 or later.',
      ],
    ],
  },
  windows: {
    title: 'Funput for Windows 10 and 11 | Free Vietnamese Keyboard',
    description:
      'Install Funput from the Microsoft Store or get the portable version from GitHub. Type Vietnamese with Telex, Telex+, or VNI on Windows 10 and 11.',
    headline: 'Type Vietnamese',
    accent: 'on Windows',
    lead: 'Install and update Funput through the Microsoft Store, or run the portable .exe from GitHub without installing it.',
    os: 'Windows 10 (version 1809 or later) or Windows 11',
    requirements: 'Funput is built for x86-64. Windows on Arm runs this version through emulation.',
    features: [
      [
        'Switch languages',
        'Click the Funput icon next to the clock to switch between English and Vietnamese. The icon appears in color when Vietnamese is active.',
      ],
      [
        'Convert older text',
        'Right-click the Funput icon and choose the text converter to convert TCVN3 or VNI-Windows text to Unicode.',
      ],
      [
        'Start with Windows',
        'In Funput settings, open General and enable startup to launch Funput each time you sign in.',
      ],
    ],
    steps: [
      [
        'Install from the Microsoft Store',
        'On the Funput page, select Get or Install. When the installation finishes, select Open.',
      ],
      [
        'Enable Vietnamese',
        'Click the Funput icon next to the clock on the taskbar. Turn on Vietnamese and select Telex, Advanced Telex, or VNI.',
      ],
      [
        'Try typing in Notepad',
        'To write “chào”, type “chaof” with Telex or Telex+, or “chao2” with VNI.',
      ],
    ],
    questions: [
      [
        'Where is the Funput icon?',
        'Open Funput from the Start menu. If the icon isn’t next to the clock, click the arrow on the taskbar to show hidden icons.',
      ],
      [
        'Why am I seeing repeated letters or misplaced accents?',
        'Check whether two Vietnamese input methods are running at the same time. If so, quit one and try typing in Notepad again.',
      ],
      [
        'How do I update Funput?',
        'If you installed Funput from the Microsoft Store, check for updates there. For the portable version, right-click the Funput icon and select Check for updates.',
      ],
      [
        'Can I switch from the portable version to the Store version?',
        'Yes. Quit the portable version before starting the Store version so that only one copy processes your keystrokes.',
      ],
    ],
  },
  linux: {
    title: 'Funput for Linux | Vietnamese Input with Fcitx5 or IBus',
    description:
      'Install Funput on Ubuntu, Debian, Fedora, openSUSE, or Arch Linux. Choose the Fcitx5 or IBus package and set up Vietnamese input for Wayland or X11.',
    headline: 'Type Vietnamese',
    accent: 'on Linux',
    lead: 'If you already use IBus, install Funput for IBus to keep your current setup. If you’re setting up a Linux input method for the first time, start with Fcitx5.',
    os: 'Linux with Fcitx5 or IBus',
    requirements:
      'Packages are available for x86-64. Use .deb for Ubuntu or Debian, .rpm for Fedora or openSUSE, and pacman on Arch Linux.',
    features: [
      [
        'Choose an input method',
        'Select Telex, Advanced Telex, or VNI in Funput settings. With Advanced Telex, press [ for “ơ” or ] for “ư”.',
      ],
      [
        'Mix English and Vietnamese',
        'If Telex turns “text” into “tẽt”, enable English auto-restore to recover the original word when you finish typing it.',
      ],
      [
        'Convert text encodings',
        'Use the converter in Funput settings to switch between Unicode, TCVN3, and VNI-Windows.',
      ],
    ],
    steps: [
      [
        'Install the package',
        'In the installation guide, choose Fcitx5 or IBus and follow the instructions for your Linux distribution.',
      ],
      [
        'Set up Wayland or X11',
        'Follow the steps for your desktop environment. For example, if you use Fcitx5 on KDE Plasma with Wayland, select Fcitx 5 under Virtual Keyboard.',
      ],
      [
        'Add Funput',
        'For Fcitx5, add Funput in Fcitx 5 Configuration. For IBus on GNOME, add it under Input Sources. Sign out and back in to apply your changes.',
      ],
    ],
    questions: [
      [
        'Which version should I use on Ubuntu with GNOME?',
        'If you use IBus, choose Funput for IBus to keep switching input sources through GNOME. If you already use Fcitx5, choose the Fcitx5 package.',
      ],
      [
        'Why can’t I find Funput in Fcitx5?',
        'Check that you installed the Fcitx5 package. In Fcitx 5 Configuration, click +, clear Only Show Current Language, and look for Funput under Vietnamese.',
      ],
      [
        'Why am I still getting unaccented text?',
        'Try a different text editor. If the problem affects all apps, review the Wayland or X11 setup instructions for your desktop. Save your work before signing out and back in.',
      ],
    ],
  },
} as const;
