# Nhập môn Công nghệ phần mềm

Bài giảng tự học môn Nhập môn Công nghệ phần mềm (HCMUS), làm bằng React. Mỗi bài là một bộ slide bấm từng bước, có hình, ví dụ và câu hỏi nhanh. Ví dụ xuyên suốt là SCB (Sport Court Booking), web đặt sân thể thao.

Chỗ tô vàng là ý từng ra thi. Mã bên cạnh cho biết đề nào hỏi, ví dụ `25h1 · I.2a`. Bài 11 giải 8 đề cũ.

Xem luôn tại https://nmcnpm.haubaka.xyz

## Chạy

Cần Node.js 22.12 trở lên.

```bash
npm install
npm run dev
```

Rồi mở http://localhost:36410. Muốn có trang tĩnh thì chạy `npm run build`, kết quả nằm trong `dist/`.

## Phím tắt

| Phím | Tác dụng |
|---|---|
| → hoặc Space, ← | Tới, lùi một bước |
| PageDown, PageUp | Sang slide sau, trước |
| M | Mục lục |
| H | Hiện hết các bước |
| F | Toàn màn hình |

Mỗi slide có đường dẫn riêng, chép trên thanh địa chỉ là gửi cho bạn được.

## Sửa hoặc thêm bài

Mỗi bài nằm trong `src/bai/<mã-bài>/index.jsx` và tự hiện ra mục lục. Đề thi ở `src/du-lieu/de-thi.js`, thành phần dùng chung ở `src/khung/`. Chạy `npm test` trước khi gửi thay đổi.

Để gắn video cho một bài, đặt tệp `.mp4` (dưới 95 MB) vào `public/video/` rồi thêm trường `video: { tep: 'video/<tên-tệp>.mp4', phut: <số phút> }` trong `src/bai/<mã-bài>/index.jsx`. Nút xem video sẽ tự hiện ở mục lục và trên thanh đầu của máy chiếu.

Lời giải trong bài do nhóm tự soạn để ôn tập, không phải đáp án chính thức của môn.
