export const MOBILE = {
  vi: {
    ios: {
      title: 'Funput cho iPhone & iPad: Bàn phím tiếng Việt iOS',
      description:
        'Tải Funput cho iPhone và iPad trên App Store. Bàn phím tiếng Việt miễn phí, mã nguồn mở, hỗ trợ Telex và VNI. Yêu cầu iOS/iPadOS 18.6 trở lên.',
      lead: 'Mang niềm vui gõ tiếng Việt vào iPhone và iPad của bạn. Funput hỗ trợ Telex, VNI và giao diện dành riêng cho thiết bị Apple.',
      compatibility: 'iOS / iPadOS 18.6 trở lên',
      features: [
        [
          'Quen tay với Telex & VNI',
          'Gõ tiếng Việt trên iPhone và iPad bằng kiểu gõ bạn quen thuộc.',
        ],
        [
          'Giao diện cho thiết bị Apple',
          'Liquid Glass trên iOS 26; vẫn sử dụng được từ iOS và iPadOS 18.6.',
        ],
        [
          'Nhập liệu trên thiết bị',
          'Đường xử lý nhập liệu được thiết kế để không gửi nội dung bạn gõ lên máy chủ Funput.',
        ],
      ],
    },
    android: {
      title: 'Funput cho Android: Bàn phím tiếng Việt Telex & VNI',
      description:
        'Tải Funput cho Android trên Google Play. Bàn phím tiếng Việt miễn phí, mã nguồn mở, hỗ trợ Telex và VNI cho điện thoại, máy tính bảng Android 8.0 trở lên.',
      lead: 'Gõ tiếng Việt theo cách bạn quen. Funput mang Telex và VNI đến điện thoại, máy tính bảng Android của bạn.',
      compatibility: 'Android 8.0 (API 26) trở lên',
      features: [
        [
          'Telex & VNI trên Android',
          'Hai kiểu gõ tiếng Việt quen thuộc trên điện thoại và máy tính bảng.',
        ],
        [
          'Giao diện dành cho Android',
          'Bàn phím được thiết kế riêng cho Android, hỗ trợ từ Android 8.0 (API 26).',
        ],
        [
          'Mã nguồn mở, dễ tìm hiểu',
          'Funput phát hành theo giấy phép MIT. Bạn có thể xem mã nguồn và đóng góp trên GitHub.',
        ],
      ],
    },
  },
  en: {
    ios: {
      title: 'Funput for iPhone and iPad | Free Vietnamese Keyboard',
      description:
        'Get Funput on the App Store and type Vietnamese with Telex or VNI. The free, open-source keyboard requires iOS or iPadOS 18.6 or later.',
      lead: 'Write in Vietnamese on your iPhone or iPad with Telex or VNI. Add Funput as a keyboard, then switch to it when you’re ready to type.',
      compatibility: 'iOS or iPadOS 18.6 or later',
      features: [
        [
          'Use the input method you know',
          'Choose Telex or VNI, then use the same input method in Messages, Notes, and other apps.',
        ],
        [
          'Designed for iPhone and iPad',
          'Funput uses Liquid Glass on iOS 26 and supports devices running iOS or iPadOS 18.6 and later.',
        ],
        [
          'Your typing stays on your device',
          'Funput processes what you type on your iPhone or iPad.',
        ],
      ],
    },
    android: {
      title: 'Funput for Android | Free Vietnamese Keyboard',
      description:
        'Download Funput from Google Play and type Vietnamese with Telex or VNI on Android. Funput is free, open source, and supports Android 8.0 and later.',
      lead: 'Use Telex or VNI to write in Vietnamese on your Android phone or tablet. Enable Funput in your keyboard settings, then switch to it as you type.',
      compatibility: 'Android 8.0 (API 26) or later',
      features: [
        [
          'Type with Telex or VNI',
          'Use letter combinations with Telex or the number row with VNI to enter Vietnamese characters and tones.',
        ],
        [
          'Made for Android devices',
          'Use Funput on phones and tablets running Android 8.0 or later.',
        ],
        [
          'Free and open source',
          'Funput is released under the MIT license. Browse the code or contribute to the project on GitHub.',
        ],
      ],
    },
  },
} as const;
