---
translationKey: go-tieng-viet-khong-gach-chan-tren-mac
title: 'Cách gõ tiếng Việt không gạch chân trên Mac với Funput'
seoTitle: 'Gõ tiếng Việt không gạch chân trên Mac với Funput'
description: 'Thử chế độ gõ tiếng Việt không gạch chân của Funput trên macOS. Xem từng bước trong TextEdit và cách đổi dấu từ vừa gõ bằng phím Backspace.'
articleImage: /blog/go-tieng-viet-khong-gach-chan-tren-mac/minh-hoa-go-telex-tinh.webp
pubDate: 2026-12-08
draft: false
tags:
  - macos
  - huong-dan
  - bo-go-tieng-viet
---

Với Telex có sẵn của macOS, gõ `Mua caf` trong TextEdit sẽ thấy một vạch dưới chữ **cà**. Vạch biến mất khi bạn nhấn dấu cách để chốt từ. Với chế độ **Gõ không gạch chân** của Funput, chữ hiện trực tiếp trong văn bản ở những ô nhập hỗ trợ. Hãy thử gõ **Mua cà** theo hai cách rồi đổi thành **Mua cá** sau khi đã nhấn dấu cách.

## Nhìn vạch dưới chữ để biết nó đến từ đâu

Vạch liền dưới từ đang nhập thường di chuyển theo từ bạn gõ. Khi bạn thêm một phím dấu, chữ phía trên vạch đổi theo. Nhấn `Space` để chốt từ và thêm dấu cách. Nếu vạch biến mất ngay lúc đó và chỉ hiện lại dưới từ tiếp theo, bạn đang nhìn dấu hiệu của phần văn bản đang soạn, còn gọi là _marked text_.

Với kiểu hiển thị này, ứng dụng cho bạn xem chữ tạm trong lúc bộ gõ còn có thể sửa âm hoặc dấu. Khi bạn nhấn `Space`, từ trở thành một phần của văn bản và dấu cách được thêm vào. Ở chế độ gõ thẳng của Funput, chữ đã nằm trong tài liệu ngay khi hiện ra. Bộ gõ thay chữ tại chỗ khi bạn nhập phím dấu. Nhấn `Space` vẫn kết thúc từ, nhờ vậy bạn có thể bắt đầu từ mới như bình thường.

Gạch đỏ do kiểm tra chính tả thường vẫn nằm dưới chữ sau khi bạn đã gõ sang từ khác. Trong TextEdit, bạn có thể mở **TextEdit → Cài đặt → Tài liệu mới**, xem các tùy chọn chính tả rồi thử lại trong một tài liệu mới. Cách này giúp bạn xem riêng vạch đánh dấu lúc nhập. [Hướng dẫn kiểm tra chính tả trong TextEdit của Apple](https://support.apple.com/en-ie/guide/textedit/txte86b1c1b9/mac)

## Bật gõ không gạch chân trong Funput

Funput là bộ gõ tiếng Việt cho Mac chạy từ **macOS 26** trở lên. Sau khi cài, mở **Cài đặt hệ thống → Bàn phím**, tìm phần nhập văn bản và thêm Funput vào danh sách nguồn nhập. [Cách cài và thêm Funput vào Nguồn nhập trên Mac](/blog/bo-go-tieng-viet-cho-mac/)

1. **Chọn nguồn nhập trong macOS.** Mở menu nguồn nhập trên thanh menu và chọn **Funput** để các phím bạn gõ đi qua bộ gõ này.
2. **Bật tiếng Việt trong Funput.** Kiểm tra chế độ Việt/Anh trong menu của Funput. Với tính năng nhớ chế độ theo ứng dụng, bạn có thể cần bật tiếng Việt riêng khi quay lại TextEdit.
3. **Chọn cách gõ và cách hiển thị.** Trong **Cài đặt Funput**, chọn kiểu gõ bạn quen dùng ở mục **Điều khiển nhanh** bên trái. Vào **Cách gõ → Hiển thị chữ đang gõ** để kiểm tra **Gõ không gạch chân**. Funput bật tùy chọn này mặc định.

**Gõ không gạch chân và sửa dấu sau Backspace đều dùng được với Telex, Telex+ (Telex nâng cao) và VNI** trong các ô nhập hỗ trợ. Hình minh họa dùng Telex để đối chiếu với bộ gõ có sẵn của macOS.

Để gõ **cà**, dùng `caf` với Telex hoặc Telex+ và `ca2` với VNI. Khi gõ VNI, dùng hàng phím số phía trên các phím chữ. Nếu dấu vẫn chưa hiện, hãy kiểm tra nguồn nhập, chế độ tiếng Việt và kiểu gõ đang chọn.

## Thử cùng một từ trong TextEdit

1. Mở một tài liệu mới trong TextEdit. Chọn nguồn nhập **Tiếng Việt – Telex** có sẵn của macOS. Gõ `Mua`, nhấn `Space`, rồi gõ `caf`. Dừng ở phím `f` và nhìn vạch liền dưới chữ **cà** trong **Mua cà**. Nhấn `Space` để xem vạch biến mất khi từ được chốt.
2. Mở một tài liệu mới khác trong TextEdit và chọn **Funput**. Lặp lại `Mua`, `Space`, `caf` rồi dừng. Nếu đang dùng VNI, gõ `ca2` thay cho `caf`. Khi bật **Gõ không gạch chân**, chữ **cà** hiện ngay trong văn bản và con trỏ nằm sau chữ. Nhìn lúc này để so sánh hai cách hiển thị, vì sau khi nhấn `Space` cả hai đều đã chốt từ.

Bạn cũng có thể giữ nguyên nguồn nhập Funput rồi tắt **Gõ không gạch chân** trong Cài đặt. Thử lại trên một dòng mới để nhìn vạch dưới từ đang nhập, sau đó bật lại tùy chọn để tiếp tục.

<details open>
  <summary>Ảnh động minh họa</summary>
  <figure>
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="/blog/go-tieng-viet-khong-gach-chan-tren-mac/minh-hoa-go-telex-tinh.webp" />
      <img
        src="/blog/go-tieng-viet-khong-gach-chan-tren-mac/minh-hoa-go-telex.webp"
        width="840"
        height="520"
        alt="Telex của macOS gạch chân chữ cà trong Mua cà. Funput hiện chữ không gạch chân và đổi Mua cà thành Mua cá khi xóa dấu cách rồi gõ s."
        loading="lazy"
        decoding="async"
      />
    </picture>
    <figcaption>Ví dụ dùng Telex để gõ Mua cà và đổi thành Mua cá sau khi xóa dấu cách.</figcaption>
  </figure>
</details>

## Đổi dấu của từ vừa gõ bằng Backspace

Giả sử bạn định ghi **Mua cá** vào danh sách đi chợ nhưng đã gõ **Mua cà** và nhấn dấu cách. Trên một dòng mới trong TextEdit, thử lại tình huống này với kiểu gõ bạn đang dùng trong Funput.

1. Gõ **Mua cà**, rồi nhấn `Space` để kết thúc từ. Để gõ **cà**, dùng `caf` với Telex hoặc Telex+, hay `ca2` với VNI.
2. Nhấn `Backspace` (`⌫`) đúng một lần. Phím này xóa dấu cách vừa thêm và đưa con trỏ về ngay sau chữ **cà**.
3. Gõ phím dấu sắc, tức `s` với Telex hoặc Telex+ và `1` với VNI. Funput đổi **Mua cà** thành **Mua cá**. Nhấn `Space` để tiếp tục viết.

Để thử đúng thao tác, hãy giữ nguyên con trỏ sau dấu cách vừa gõ. Nếu nhấn `⌫` thêm lần nữa, bạn đang tiếp tục xóa ký tự. Khi cần sửa một chữ ở phần khác của tài liệu, đặt con trỏ tại đó và sửa như bình thường. Đổi dấu bằng `⌫` thuận tiện nhất ngay sau khi bạn vừa kết thúc từ.

## Khi nào vẫn thấy gạch chân hoặc chưa đổi được dấu?

**Vạch hiện thoáng qua ở đầu ô trống.** Funput có thể cần ký tự đầu tiên để nhận ra ô nhập hỗ trợ gõ thẳng. Hãy gõ tiếp và quan sát các chữ sau. Khi thử trong TextEdit, việc gõ `Mua` và dấu cách trước giúp bạn nhìn riêng cách hiển thị của **cà**.

**Vạch chỉ hiện trong một ứng dụng.** Một số ô nhập cần chế độ có gạch chân để nhận chữ tiếng Việt. Google Docs trong Chrome là một ví dụ. Nếu TextEdit gõ thẳng bình thường nhưng ô nhập đó vẫn hiện vạch, bạn có thể tiếp tục gõ và để ứng dụng chốt từ khi nhấn dấu cách.

**TextEdit đổi dấu được, nhưng ứng dụng khác thì không.** Funput cần đọc được từ sát con trỏ để biết chữ nào nên đổi dấu. Tài liệu Funput ghi nhận trường hợp Cursor báo vị trí con trỏ thiếu nhất quán và Funput giữ nguyên dấu. Hãy sửa từ trực tiếp trong ô nhập đó. [Các giới hạn đã biết của Funput trên macOS](https://docs.funput.app/docs/install/macos/#known-limitations)

Nếu muốn thử trên máy của mình, xem yêu cầu hệ thống và tải bản phù hợp. [Funput cho macOS](/macos/)
