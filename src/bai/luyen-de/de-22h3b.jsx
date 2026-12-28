import { Buoc, Thi, BaiMau, SoSanh, SoDo } from '../../khung'

export const de22h3bSlides = [
  {
    id: 'de-22h3b-mo',
    ten: 'Đề 22h3-b · Hotel Booking System: đề tiếng Anh sát nghiệp vụ SCB nhất',
    nguon: 'Đề thi HK3 2021-2022, CLC (22h3-b · 10/08/2022)',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống &amp; từ khóa</span>
            <p>
              Hệ thống gồm 3 phần: <u>Web</u> cho <u>Hotel Owner</u> quảng cáo phòng, cập nhật tình trạng, xem thống kê sử dụng và doanh thu; <u>Mobile App</u> cho <u>Tourist</u> tìm phòng, đặt phòng, thanh toán trực tuyến; <u>Back-end Server</u> cho <u>Administrator</u> quản lý hồ sơ. Hệ thống dùng <u>third-party services</u> cho <u>maps</u> và <u>online payments</u>.
            </p>
          </div>

          <div className="ld-scb">
            <strong>Đối chiếu với SCB:</strong> Hotel ↔ Cơ sở; Room ↔ Sân con; Khoảng ngày ↔ Khung giờ; Tourist / Owner / Admin ↔ Khách hàng / Chủ sân / Admin; Maps &amp; Payment ↔ OpenStreetMap &amp; Ví cọc.
          </div>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-mo">
            <SoSanh
              cot={['Phần lý thuyết & tự đánh giá', 'Ôn ở bài nào?']}
              hang={[
                ['1a · V-Model & lý do đặt tên', 'Bài 9 · Kiểm thử'],
                ['1b · Evolutionary models & dự án phù hợp', 'Bài 2 · Quy trình phần mềm'],
                ['3 · Viết tiếng Anh (150 từ) 3 điều học được', 'Phần Tự đánh giá cuối bài này'],
              ]}
            />
            <p className="ld-ghi-chu">
              Đề 22h3-b thi bằng tiếng Anh nên toàn bộ sơ đồ và test case mẫu dưới đây viết bằng tiếng Anh kèm 1 dòng tiếng Việt giải thích.
            </p>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-22h3b-use-case',
    ten: 'Đề 22h3-b · 2a: Use Case Diagram for Hotel Booking System',
    nguon: 'Đề thi 22h3-b, câu 2a · Bài 5 Mô hình hoá',
    thi: ['22h3-b/2a'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          3 tác nhân chính bên trái (Tourist, Hotel Owner, Admin) và 2 dịch vụ ngoài bên phải (Map, Payment).
        </p>

        <BaiMau>
          <SoDo
            ten="Use Case Diagram for Hotel Booking System"
            w={1040}
            h={464}
            vung={[{ x: 184, y: 12, w: 620, h: 440, ten: 'Hotel Booking System' }]}
            nut={{
              dk: { x: 16, y: 28, w: 128, h: 112, loai: 'nguoi', ten: 'Tourist' },
              ch: { x: 16, y: 188, w: 128, h: 116, loai: 'nguoi', ten: 'Hotel Owner' },
              ad: { x: 16, y: 340, w: 128, h: 112, loai: 'nguoi', ten: 'Administrator' },
              tim: { x: 244, y: 40, w: 344, h: 64, loai: 'usecase', ten: 'Search rooms & view map' },
              dat: { x: 244, y: 120, w: 344, h: 64, loai: 'usecase', ten: 'Book rooms & pay online', b: 2 },
              qc: { x: 244, y: 200, w: 344, h: 64, loai: 'usecase', ten: 'Advertise & update rooms', b: 2 },
              tk: { x: 244, y: 280, w: 344, h: 64, loai: 'usecase', ten: 'View usage & revenue stats', b: 2 },
              hs: { x: 244, y: 364, w: 344, h: 64, loai: 'usecase', ten: 'Manage user profiles', b: 2 },
              map: { x: 840, y: 36, w: 184, h: 72, loai: 'ngoai', ten: 'Map Service', b: 2 },
              pay: { x: 840, y: 116, w: 184, h: 72, loai: 'ngoai', ten: 'Payment Gateway', b: 2 },
            }}
            noi={[
              { tu: 'dk', den: 'tim', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
              { tu: 'dk', den: 'dat', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
              { tu: 'ch', den: 'qc', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
              { tu: 'ch', den: 'tk', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
              { tu: 'ad', den: 'hs', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
              { tu: 'tim', den: 'map', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
              { tu: 'dat', den: 'pay', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-22h3b-use-case-luu-y',
    ten: 'Đề 22h3-b · 2a: Lỗi hay mất điểm khi vẽ Use Case Hotel Booking',
    nguon: 'Đề thi 22h3-b, câu 2a · Bài 5 Mô hình hoá',
    thi: ['22h3-b/2a'],
    buoc: 1,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-loi">
          <strong>Hay mất điểm:</strong> Nhầm 3 hệ thống con (Web, Mobile App, Back-end Server) thành 3 actor thay vì vẽ đúng 3 vai trò người dùng và 2 dịch vụ bên thứ ba.
        </div>
        <div className="ld-scb">
          <strong>Đối chiếu SCB:</strong> Giống SCB (Khách hàng, Chủ sân, Admin bên trái; OpenStreetMap, Brevo bên phải). Bản nháp AR 4.1 của SCB từng đặt Brevo bên trái, nhưng vào phòng thi luôn đặt dịch vụ ngoài sang phải.
        </div>
      </div>
    ),
  },
  {
    id: 'de-22h3b-class',
    ten: 'Đề 22h3-b · 2b: Domain Class Diagram for Hotel Booking System',
    nguon: 'Đề thi 22h3-b, câu 2b · Bài 5 Mô hình hoá & Bài 7 Hướng đối tượng',
    thi: ['22h3-b/2b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Lọc 5 lớp miền cốt lõi: User (Tourist / Hotel Owner), Hotel gồm nhiều Room (hợp thành), Booking và Payment.
        </p>

        <BaiMau>
          <SoDo
            ten="Domain Class Diagram for Hotel Booking System"
            w={1040}
            h={436}
            nut={{
              nd: {
                x: 16, y: 16, w: 260, h: 168, loai: 'lop', ten: 'User',
                thuocTinh: ['- userId: String', '- fullName: String', '- role: String'],
                phuongThuc: ['+ login()'],
              },
              ks: {
                x: 388, y: 16, w: 264, h: 168, loai: 'lop', ten: 'Hotel',
                thuocTinh: ['- hotelId: String', '- name: String', '- address: String'],
                phuongThuc: ['+ viewRevenue()'],
              },
              ph: {
                x: 764, y: 16, w: 260, h: 168, loai: 'lop', ten: 'Room',
                thuocTinh: ['- roomId: String', '- roomType: String', '- nightlyRate: Decimal'],
                phuongThuc: ['+ isAvailable()'],
              },
              dp: {
                x: 204, y: 260, w: 268, h: 160, loai: 'lop', ten: 'Booking', b: 2,
                thuocTinh: ['- checkIn: Date', '- checkOut: Date', '- totalAmount: Decimal'],
                phuongThuc: ['+ confirm()'],
              },
              tt: {
                x: 616, y: 260, w: 268, h: 160, loai: 'lop', ten: 'Payment', b: 2,
                thuocTinh: ['- paymentId: String', '- amount: Decimal', '- status: String'],
                phuongThuc: ['+ process()'],
              },
            }}
            noi={[
              { tu: 'nd', den: 'ks', kieu: 'lienKet', nhan: 'owns', soTu: '1', soDen: '0..*', tuCanh: 'phai', denCanh: 'trai' },
              { tu: 'ks', den: 'ph', kieu: 'hopThanh', soTu: '1', soDen: '1..*', tuCanh: 'phai', denCanh: 'trai' },
              { tu: 'nd', den: 'dp', kieu: 'lienKet', soTu: '1', soDen: '0..*', tuCanh: 'duoi', denCanh: 'trai', b: 2 },
              { tu: 'ph', den: 'dp', kieu: 'lienKet', soTu: '1', soDen: '0..*', tuCanh: 'duoi', denCanh: 'tren', qua: [[894, 224], [360, 224]], b: 2 },
              { tu: 'dp', den: 'tt', kieu: 'lienKet', soTu: '1', soDen: '0..1', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-22h3b-class-luu-y',
    ten: 'Đề 22h3-b · 2b: Lỗi hay gặp ở Class Diagram Hotel Booking',
    nguon: 'Đề thi 22h3-b, câu 2b · Bài 5 Mô hình hoá & Bài 7 Hướng đối tượng',
    thi: ['22h3-b/2b'],
    buoc: 1,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-loi">
          <strong>Hay mất điểm:</strong> Gộp chung Hotel và Room thành một lớp (không đặt được nhiều phòng trong một khách sạn), hoặc quên bội số và quan hệ hợp thành (composition).
        </div>
        <div className="ld-scb">
          <strong>Đối chiếu SCB:</strong> Khớp 1–1 với chuỗi Cơ sở → Sân con → Đơn đặt sân → Giao dịch ví trong ERD (DR 2) và C4 mức 4 của SCB.
        </div>
      </div>
    ),
  },
  {
    id: 'de-22h3b-test-case',
    ten: 'Đề 22h3-b · 2c: Test Cases for "Book hotel rooms" (TC01–TC03)',
    nguon: 'Đề thi 22h3-b, câu 2c · Bài 9 Kiểm thử',
    thi: ['22h3-b/2c'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot ld-bang-tc">
        <p className="ld-ghi-chu">
          Phủ 5 rủi ro đặt phòng: đặt hợp lệ, trùng lịch, biên ngày nhận–trả, lỗi thanh toán và đặt đồng thời.
        </p>

        <BaiMau>
          <SoSanh
            cot={['ID', 'Objective & Input', 'Steps', 'Expected Result']}
            hang={[
              [
                'TC01',
                'Valid booking. Room 201 free 10–12 Aug ($50/night); valid card.',
                <div className="ld-dong-buoc" key="s1">
                  <p>1. Search 10–12 Aug, pick Room 201.</p>
                  <p>2. Click Book and pay $100.</p>
                </div>,
                <span key="e1">Booking <Thi>Confirmed</Thi>, Room 201 locked, receipt sent.</span>,
              ],
              [
                'TC02',
                'Overlapping dates. Room 201 booked 10–12 Aug; user picks 11–13 Aug.',
                <div className="ld-dong-buoc" key="s2">
                  <p>1. Search 11–13 Aug.</p>
                  <p>2. Try to book Room 201.</p>
                </div>,
                <span key="e2">Blocked: <Thi>"Room unavailable for selected dates"</Thi>.</span>,
              ],
              [
                'TC03',
                'Zero-night boundary. Check-in = check-out = 12 Aug.',
                <div className="ld-dong-buoc" key="s3">
                  <p>1. Pick check-in = check-out.</p>
                  <p>2. Click Search / Book.</p>
                </div>,
                'Error: "Check-out must be after check-in".',
              ],
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-22h3b-test-case-tiep',
    ten: 'Đề 22h3-b · 2c: Test Cases for "Book hotel rooms" (TC04–TC05)',
    nguon: 'Đề thi 22h3-b, câu 2c · Bài 9 Kiểm thử',
    thi: ['22h3-b/2c'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-tc">
        <BaiMau>
          <SoSanh
            cot={['ID', 'Objective & Input', 'Steps', 'Expected Result']}
            hang={[
              [
                'TC04',
                'Payment failure. Room 201 free; Payment Gateway declines card.',
                <div className="ld-dong-buoc" key="s4">
                  <p>1. Select Room 201 and click Book.</p>
                  <p>2. Simulate gateway decline.</p>
                </div>,
                'Booking marked Failed/Cancelled; Room 201 is released back to available.',
              ],
              [
                'TC05',
                'Concurrent booking. Two tourists book Room 201 for 10–12 Aug simultaneously.',
                <div className="ld-dong-buoc" key="s5">
                  <p>1. Both open Room 201 at the same time.</p>
                  <p>2. Submit booking concurrently.</p>
                </div>,
                <span key="e5"><Thi>Exactly one booking succeeds</Thi>; the other sees "Room just booked".</span>,
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>Đối chiếu SCB:</strong> Khớp trực tiếp với 3 nhóm kịch bản của SCB (TR 2.2, TS 3): DAT (đặt hợp lệ &amp; biên), TRUNG (chống đặt trùng đồng thời) và COC (lỗi thanh toán không giữ chỗ).
          </div>
        </Buoc>
      </div>
    ),
  },
]
