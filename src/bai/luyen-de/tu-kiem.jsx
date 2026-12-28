import { Buoc, Nho } from '../../khung'

const mucKiem = [
  ['1. Vai trò & thành phẩm', 'Phân biệt công việc (task) và thành phẩm (artifact) của Dev, Tester, PM.', '#/tong-quan', 'Bài 1'],
  ['2. Quy trình phần mềm', 'So sánh Plan-driven (Waterfall, Evolutionary) với Agile; biết khi nào chọn mô hình nào.', '#/quy-trinh', 'Bài 2'],
  ['3. Kế hoạch dự án', 'Lập bảng nhân sự – mốc thời gian – chi phí man-month kèm hạ tầng và dự phòng 10–20%.', '#/quan-ly', 'Bài 3'],
  ['4. Yêu cầu chức năng & NFR', 'Liệt kê đủ số lượng đề hỏi và luôn gắn con số đo được cho yêu cầu phi chức năng.', '#/yeu-cau', 'Bài 4'],
  ['5. Use Case & Đặc tả', 'Vẽ đúng khung biên, kế thừa, «include»/«extend», dịch vụ ngoài bên phải; đặc tả đủ 5 mục.', '#/mo-hinh', 'Bài 5'],
  ['6. Kiến trúc phần mềm', 'Vẽ rõ Client-Server / phân tầng / Component Diagram và giải thích 2–3 lý do chọn.', '#/kien-truc', 'Bài 6'],
  ['7. Class Diagram & ERD', 'Tách quan hệ nhiều–nhiều, ghi đủ bội số (1, 0..*) và tên lớp khớp toàn đề.', '#/huong-doi-tuong', 'Bài 7'],
  ['8. Thiết kế giao diện', 'Phác thảo đủ trường dữ liệu đề nhắc, kèm đặc tả thành phần và lý giải tính tiện dụng.', '#/giao-dien', 'Bài 8'],
  ['9. V-Model & Test case', 'Thuộc V-Model, V&V, các pha kiểm thử; viết test case đủ cột, có ca hợp lệ, biên và ngoại lệ.', '#/kiem-thu', 'Bài 9'],
  ['10. Agile, Scrum, XP & Phần III', 'Nhớ 4 nguyên tắc XP, Scrum, TDD và chuẩn bị sẵn 3 ý thật từ đồ án nhóm (cả bản tiếng Anh).', '#/agile', 'Bài 10'],
]

export const tuKiemSlides = [
  {
    id: 'tu-kiem-truoc-gio-thi',
    ten: 'Danh sách tự kiểm trước khi vào phòng thi (mục 1–5)',
    nguon: 'Tổng hợp từ 8 đề thi cuối kỳ và 10 bài học · Bổ sung',
    buoc: 1,
    noiDung: (
      <ul className="ld-kiem">
        {mucKiem.slice(0, 5).map(([ten, moTa, href, bai]) => (
          <li key={ten}>
            <div>
              <strong>{ten}:</strong> {moTa}
            </div>
            <a href={href}>{bai}</a>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: 'tu-kiem-truoc-gio-thi-2',
    ten: 'Danh sách tự kiểm trước khi vào phòng thi (mục 6–10)',
    nguon: 'Tổng hợp từ 8 đề thi cuối kỳ và 10 bài học · Bổ sung',
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <ul className="ld-kiem">
          {mucKiem.slice(5).map(([ten, moTa, href, bai]) => (
            <li key={ten}>
              <div>
                <strong>{ten}:</strong> {moTa}
              </div>
              <a href={href}>{bai}</a>
            </li>
          ))}
        </ul>

        <Buoc n={2}>
          <Nho>
            Năm phút cuối giờ, rà lại 3 thứ: tên tác nhân và use case có khớp nhau không, NFR có con số đo không, và phần Tự đánh giá đã ghi rõ tên thành viên, vai trò chưa.
          </Nho>
        </Buoc>
      </div>
    ),
  },
]
