import { Buoc, Thi, SoSanh, SoDo } from '../../khung'

export const de22h3bSlides = [
  {
    id: 'de-22h3b-mo',
    ten: 'Đề 22h3-b · Hotel Booking System: bài toán sát SCB nhất trong 8 đề',
    nguon: 'Đề thi HK3 2021-2022, CLC (22h3-b · 10/08/2022)',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống & từ khóa</span>
            <p>
              Hệ thống đặt phòng gồm 3 phần: <u>Web</u> cho <u>chủ khách sạn</u> quảng cáo phòng, cập nhật tình trạng, xem thống kê sử dụng và doanh thu; <u>Mobile App</u> cho <u>du khách</u> tìm phòng, đặt phòng, thanh toán trực tuyến; <u>Back-end Server</u> cho <u>quản trị viên</u> quản lý hồ sơ hai nhóm trên. Hệ thống dùng <u>dịch vụ bên thứ ba</u> cho <u>bản đồ</u> và <u>thanh toán</u>.
            </p>
          </div>

          <div className="ld-scb">
            <strong>Đối chiếu trực tiếp với SCB:</strong> Khách sạn ↔ <strong>Cơ sở</strong>; Phòng ↔ <strong>Sân con</strong>; Khoảng ngày đặt ↔ <strong>Khung giờ</strong>; 3 vai trò Du khách / Chủ khách sạn / Admin ↔ <strong>Khách hàng / Chủ sân / Admin</strong>; Bản đồ &amp; Thanh toán ↔ <strong>OpenStreetMap &amp; Ví đặt cọc</strong>.
          </div>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-gon ld-bang-mo">
            <SoSanh
              cot={['Phần lý thuyết & tự đánh giá', 'Ôn ở bài nào?']}
              hang={[
                ['1a · Các pha V-Model & lý do đặt tên V-Model', 'Bài 9 · Kiểm thử'],
                ['1b · Đặc điểm mô hình Evolutionary & dự án phù hợp', 'Bài 2 · Quy trình phần mềm'],
                ['3 · Viết tiếng Anh (150 từ) về 3 điều học được', 'Xem phần Tự đánh giá cuối bài này'],
              ]}
            />
            <p className="ld-ghi-chu">
              Vì cấu trúc nghiệp vụ gần như trùng khớp với SCB, bạn chỉ cần ánh xạ từ vựng sang khách sạn là vẽ được sơ đồ và viết test case rất nhanh.
            </p>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-22h3b-use-case',
    ten: 'Đề 22h3-b · 2a: Sơ đồ Use Case toàn hệ thống với 3 vai trò và 2 dịch vụ ngoài',
    nguon: 'Đề thi 22h3-b, câu 2a · Bài 5 Mô hình hoá',
    thi: ['22h3-b/2a'],
    buoc: 3,
    noiDung: (
      <>
        <p className="ld-ghi-chu">
          Cách nghĩ: đặt 3 tác nhân chính bên trái (<Thi>Du khách, Chủ khách sạn, Quản trị viên</Thi>) và 2 dịch vụ bên thứ ba bên phải (<Thi>Dịch vụ Bản đồ, Cổng Thanh toán</Thi>), mỗi nhóm nối đúng chức năng đề nêu.
        </p>

        <SoDo
          ten="Sơ đồ Use Case gợi ý cho Hotel Booking System"
          w={960}
          h={384}
          vung={[{ x: 196, y: 8, w: 540, h: 368, ten: 'Hotel Booking System' }]}
          nut={{
            dk: { x: 16, y: 12, w: 112, h: 108, loai: 'nguoi', ten: 'Du khách' },
            ch: { x: 16, y: 140, w: 112, h: 112, loai: 'nguoi', ten: 'Chủ khách sạn' },
            ad: { x: 16, y: 268, w: 112, h: 112, loai: 'nguoi', ten: 'Quản trị viên' },
            tim: { x: 228, y: 36, w: 228, h: 52, loai: 'usecase', ten: 'Tìm phòng & xem bản đồ' },
            dat: { x: 228, y: 108, w: 228, h: 56, loai: 'usecase', ten: 'Đặt phòng & thanh toán', b: 2 },
            qc: { x: 488, y: 140, w: 228, h: 56, loai: 'usecase', ten: 'Quảng cáo & cập nhật phòng', b: 2 },
            tk: { x: 488, y: 220, w: 228, h: 56, loai: 'usecase', ten: 'Xem thống kê & doanh thu', b: 2 },
            hs: { x: 228, y: 296, w: 248, h: 56, loai: 'usecase', ten: 'Quản lý hồ sơ khách & chủ KS', b: 2 },
            map: { x: 772, y: 32, w: 172, h: 72, loai: 'ngoai', ten: 'Dịch vụ Bản đồ', b: 2 },
            pay: { x: 772, y: 120, w: 172, h: 72, loai: 'ngoai', ten: 'Cổng Thanh toán', b: 2 },
          }}
          noi={[
            { tu: 'dk', den: 'tim', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'dk', den: 'dat', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'ch', den: 'qc', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', qua: [[172, 196], [468, 196], [468, 168]], b: 2 },
            { tu: 'ch', den: 'tk', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', qua: [[172, 204], [468, 204], [468, 248]], b: 2 },
            { tu: 'ad', den: 'hs', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'tim', den: 'map', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'dat', den: 'pay', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', qua: [[472, 128], [752, 128], [752, 156]], b: 2 },
          ]}
        />

        <Buoc n={3}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Nhầm 3 hệ thống con (Web, Mobile, Server) thành 3 actor thay vì vẽ đúng 3 vai trò người dùng và 2 dịch vụ bên thứ ba.
            </div>
            <div className="ld-scb">
              <strong>Đối chiếu SCB:</strong> Giống hệt SCB (Khách hàng, Chủ sân, Admin bên trái; OpenStreetMap, Brevo bên phải). Lưu ý: bản nháp AR 4.1 của SCB từng đặt Brevo bên trái — vào phòng thi luôn đặt dịch vụ ngoài sang phải.
            </div>
          </div>
        </Buoc>
      </>
    ),
  },
  {
    id: 'de-22h3b-class',
    ten: 'Đề 22h3-b · 2b: Class Diagram đối tượng miền ánh xạ trực tiếp từ SCB',
    nguon: 'Đề thi 22h3-b, câu 2b · Bài 5 Mô hình hoá & Bài 7 Hướng đối tượng',
    thi: ['22h3-b/2b'],
    buoc: 3,
    noiDung: (
      <>
        <p className="ld-ghi-chu">
          Cách nghĩ: lọc danh từ cốt lõi trong miền nghiệp vụ: <Thi>NguoiDung</Thi> (Du khách / Chủ KS), <Thi>KhachSan</Thi> gồm nhiều <Thi>Phong</Thi>, khách tạo <Thi>DonDatPhong</Thi> và gắn với <Thi>ThanhToan</Thi>.
        </p>

        <SoDo
          ten="Class Diagram gợi ý cho Hotel Booking System"
          w={960}
          h={384}
          nut={{
            nd: {
              x: 16, y: 16, w: 224, h: 168, loai: 'lop', ten: 'NguoiDung',
              thuocTinh: ['- maND: String', '- hoTen: String', '- vaiTro: String'],
              phuongThuc: ['+ dangNhap()'],
            },
            ks: {
              x: 368, y: 16, w: 224, h: 168, loai: 'lop', ten: 'KhachSan',
              thuocTinh: ['- maKS: String', '- tenKS: String', '- diaChi: String'],
              phuongThuc: ['+ xemThongKe()'],
            },
            ph: {
              x: 720, y: 16, w: 224, h: 168, loai: 'lop', ten: 'Phong',
              thuocTinh: ['- maPhong: String', '- loaiPhong: String', '- giaDem: Decimal'],
              phuongThuc: ['+ kiemTraTrong()'],
            },
            dp: {
              x: 180, y: 212, w: 256, h: 168, loai: 'lop', ten: 'DonDatPhong', b: 2,
              thuocTinh: ['- ngayNhan: Date', '- ngayTra: Date', '- tongTien: Decimal'],
              phuongThuc: ['+ xacNhanDon()'],
            },
            tt: {
              x: 560, y: 212, w: 248, h: 168, loai: 'lop', ten: 'ThanhToan', b: 2,
              thuocTinh: ['- maGD: String', '- soTien: Decimal', '- trangThai: String'],
              phuongThuc: ['+ xuLyThanhToan()'],
            },
          }}
          noi={[
            { tu: 'nd', den: 'ks', kieu: 'lienKet', nhan: 'sở hữu', soTu: '1', soDen: '0..*', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'ks', den: 'ph', kieu: 'hopThanh', soTu: '1', soDen: '1..*', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'nd', den: 'dp', kieu: 'lienKet', soTu: '1', soDen: '0..*', tuCanh: 'duoi', denCanh: 'trai', b: 2 },
            { tu: 'ph', den: 'dp', kieu: 'lienKet', soTu: '1', soDen: '0..*', tuCanh: 'duoi', denCanh: 'tren', qua: [[832, 198], [308, 198]], b: 2 },
            { tu: 'dp', den: 'tt', kieu: 'lienKet', soTu: '1', soDen: '0..1', tuCanh: 'phai', denCanh: 'trai', b: 2 },
          ]}
        />

        <Buoc n={3}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên phân biệt Khách sạn với Phòng (gộp chung một lớp làm không đặt được nhiều phòng), hoặc bỏ quên bội số và quan hệ hợp thành (composition).
            </div>
            <div className="ld-scb">
              <strong>Đối chiếu SCB:</strong> Khớp 1–1 với chuỗi <strong>Cơ sở → Sân con → Đơn đặt sân → Giao dịch ví</strong> trong ERD (DR 2) và C4 mức 4 của SCB.
            </div>
          </div>
        </Buoc>
      </>
    ),
  },
  {
    id: 'de-22h3b-test-case',
    ten: 'Đề 22h3-b · 2c: Năm test case trọng tâm cho "Book hotel rooms"',
    nguon: 'Đề thi 22h3-b, câu 2c · Bài 9 Kiểm thử',
    thi: ['22h3-b/2c'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon ld-bang-tc">
        <p className="ld-ghi-chu">
          Cách nghĩ: phủ 5 rủi ro cốt lõi của đặt phòng (giống hệt đặt sân SCB): đặt hợp lệ, đặt trùng ngày, biên ngày nhận–trả, thanh toán thất bại và hai người cùng đặt 1 phòng.
        </p>

        <SoSanh
          cot={['Mã', 'Mục tiêu & đầu vào', 'Các bước thực hiện', 'Kết quả mong đợi']}
          hang={[
            [
              'TC01',
              'Đặt phòng hợp lệ. Phòng 201 trống 10/08–12/08 (2 đêm × 500.000đ); thẻ hợp lệ.',
              '1. Tìm phòng 10/08–12/08, chọn phòng 201. 2. Nhấn Đặt phòng và thanh toán 1.000.000đ.',
              <span key="e1">Tạo đơn trạng thái <Thi>Đã xác nhận</Thi>, khóa phòng 201 hai đêm đó, gửi xác nhận.</span>,
            ],
            [
              'TC02',
              'Trùng lịch đã đặt. Phòng 201 đã có đơn 10/08–12/08; khách chọn 11/08–13/08.',
              '1. Tìm phòng ngày 11/08–13/08. 2. Thử chọn phòng 201 để đặt.',
              <span key="e2">Không cho đặt phòng 201, báo <Thi>"Phòng không trống trong khoảng ngày này"</Thi>.</span>,
            ],
            [
              'TC03',
              'Biên ngày không hợp lệ. Ngày nhận 12/08, ngày trả 12/08 (0 đêm) hoặc ngày nhận quá khứ.',
              '1. Chọn ngày nhận = ngày trả. 2. Nhấn Tìm / Đặt phòng.',
              'Chặn tiếp tục, báo "Ngày trả phải sau ngày nhận ít nhất 1 đêm".',
            ],
            {
              b: 2,
              o: [
                'TC04',
                'Thanh toán thất bại. Phòng 201 trống; cổng thanh toán từ chối giao dịch.',
                '1. Chọn phòng 201, nhấn Đặt. 2. Giả lập cổng thanh toán trả lỗi.',
                'Đơn ở trạng thái Thất bại/Hủy, phòng 201 được nhả về trạng thái trống.',
              ],
            },
            {
              b: 2,
              o: [
                'TC05',
                'Đặt đồng thời (Concurrency). Hai du khách cùng đặt phòng 201 ngày 10/08–12/08.',
                '1. Cả hai mở phòng 201 cùng lúc. 2. Gửi yêu cầu đặt đồng thời.',
                <span key="e5"><Thi>Đúng 1 người đặt thành công</Thi>; người còn lại nhận báo phòng vừa được đặt.</span>,
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>Đối chiếu SCB:</strong> Khớp trực tiếp với 3 nhóm kịch bản trọng tâm của SCB (TR 2.2, TS 3): <strong>DAT</strong> (đặt hợp lệ &amp; biên), <strong>TRUNG</strong> (chống đặt trùng đồng thời) và <strong>COC</strong> (lỗi thanh toán không giữ chỗ).
          </div>
        </Buoc>
      </div>
    ),
  },
]
