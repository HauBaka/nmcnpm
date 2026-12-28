# Nhập môn Công nghệ phần mềm

Sổ tay tự học qua web đặt sân SCB (Sport Court Booking). Mở bài 2 để xem từng bước. Bấm dấu dạ quang ở lề để đọc câu từng thi và mở đề gốc.

## Chạy tại máy

Dùng Node.js 22.12 trở lên. Chạy `npm install` rồi `npm run dev`. Vite phục vụ trên cổng 36410. `npm test` kiểm tra dữ liệu và kết xuất từng bước. `npm run build` tạo trang tĩnh trong `dist/`.

| Phím | Thao tác |
|---|---|
| → hoặc Space, ← | Tiến, lùi một bước |
| PageDown, PageUp | Sang slide sau, trước |
| M, Esc | Mở mục lục, đóng hộp thoại |
| H, F | Hiện hết bước, bật hoặc tắt toàn màn hình |

Có thể vuốt ngang. Lần đầu mở nền tối. Nút trên cùng đổi nền và lưu lựa chọn. Dùng liên kết như `#/quy-trinh/thac-nuoc` hoặc `#/de-thi/23h2` để chia sẻ.

## Thêm bài và slide

- `src/main.jsx` hiển thị trang, `src/danh-muc.js` tự tìm bài và nối câu hỏi từ `src/du-lieu/de-thi.js`.
- `src/khung/` chứa các thành phần dùng chung. Xem bài 2 trong `src/bai/quy-trinh/`.
- Tạo `src/bai/<mã-bài>/index.jsx`, dùng mã chữ thường không dấu, phân cách bằng dấu gạch nối. Đặt hình và CSS riêng trong cùng thư mục. Dùng số bài theo mục lục.

```jsx
import { Buoc, Nho, Thi } from '../../khung'

export default {
  id: 'quy-trinh', so: 2, ten: 'Quy trình phần mềm',
  tomTat: 'Chọn cách phát triển web đặt sân SCB.',
  slides: [{
    id: 'dac-ta', ten: 'Chốt luật giữ chỗ trước khi viết mã',
    thi: ['25h1-tn/I.1a'], nguon: 'Bài 2, trang 4', buoc: 2,
    noiDung: <>
      <p>SCB giữ chỗ tối đa bao lâu?</p>
      <Buoc n={2}><Nho><Thi>Đặc tả</Thi> xác định dịch vụ và ràng buộc.</Nho></Buoc>
    </>,
  }],
}
```

Thêm phần tử vào `slides` cho mỗi trang. Bước bắt đầu từ 1. Bỏ `thi` nếu chưa từng thi. Chỉ tô ý trả lời. Kiến thức ngoài bài ghi `nguon: 'Bổ sung'`.

Với `SoDo`, đặt `w, h` cho khung, `x, y, w, h, ten` cho nút và `b` cho bước xuất hiện. Mỗi đường nối có `tu, den`. Có thể ép `tuCanh, denCanh` bằng `trai, phai, tren, duoi` và dẫn qua `qua: [[x,y]]`. Dùng `net: 'dut'` cho nét đứt. UML nhận `kieu` là `keThua`, `hopThanh`, `ketTap`, `phuThuoc` hoặc `lienKet`. Hình thoi nằm ở đầu `tu`. Dùng `soTu, soDen` cho bội số.
