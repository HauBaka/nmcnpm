import { Buoc, Thi, SoSanh, SoDo } from '../../khung'

export const de26h1Slides = [
  {
    id: 'de-26h1-mo',
    ten: 'Đề 26h1 · Phần mềm chấm điểm hành vi: đọc tình huống và chia bài',
    nguon: 'Đề thi HK1 2025-2026 (26h1) · Ghi lại theo trí nhớ sinh viên',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống & từ khóa</span>
            <p>
              Thành viên phải <u>đăng ký và xác thực</u>. Hệ thống dùng thang điểm <u>A, B, C, D</u> với quyền lợi và hạn chế riêng. Thành viên được <u>bổ sung hành vi tích cực kèm minh chứng</u> để cộng điểm. <u>Hệ thống giám sát vi phạm</u> sẽ trừ điểm.
            </p>
            <p>
              Khi bị trừ điểm, thành viên được <u>khiếu nại trong 30 ngày</u>. <u>Bộ phận xử lí khiếu nại</u> xử lí hồ sơ qua 4 trạng thái: <u>Chờ xử lí, Đã tiếp nhận, Đang xác minh, Hoàn tất</u>.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Giả định thống nhất toàn đề: Bộ phận xử lí kiêm duyệt minh chứng hành vi tích cực để tránh thành viên tự cộng điểm khống. Mọi bài giải sau đây là lời giải gợi ý.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-gon">
            <SoSanh
              cot={['Phần I · Lý thuyết', 'Ôn ở bài nào?']}
              hang={[
                ['I.1 · 4 nguyên tắc XP', 'Bài 10 · Phương pháp linh hoạt'],
                ['I.2 · Đặc trưng, mạnh, yếu TDD', 'Bài 9 · Kiểm thử & Bài 10'],
                ['I.3 · Sơ đồ & đặc điểm V-Model', 'Bài 9 · Kiểm thử'],
                ['I.4 · Performance vs Stress testing', 'Bài 9 · Kiểm thử'],
                ['Phần III · AI Agent & Junior Dev', 'Ôn ở Phần 2 của bài Luyện đề'],
              ]}
            />
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-26h1-use-case',
    ten: 'Đề 26h1 · II.1: Vẽ sơ đồ Use Case với 3 tác nhân và 6 chức năng chính',
    nguon: 'Đề thi 26h1, câu II.1 · Bài 5 Mô hình hoá',
    thi: ['26h1/II.1'],
    buoc: 3,
    noiDung: (
      <>
        <p className="ld-ghi-chu">
          Cách nghĩ: lọc danh từ làm tác nhân (<Thi>Thành viên</Thi>, <Thi>Bộ phận xử lí</Thi> ở bên trái; <Thi>Hệ thống giám sát vi phạm</Thi> là hệ thống ngoài ở bên phải), lọc động từ làm use case đặt trong khung biên.
        </p>

        <SoDo
          ten="Sơ đồ Use Case gợi ý cho phần mềm chấm điểm hành vi"
          w={960}
          h={384}
          vung={[{ x: 204, y: 8, w: 536, h: 368, ten: 'Phần mềm chấm điểm hành vi' }]}
          nut={{
            tv: { x: 20, y: 44, w: 120, h: 120, loai: 'nguoi', ten: 'Thành viên' },
            bp: { x: 20, y: 236, w: 120, h: 124, loai: 'nguoi', ten: 'Bộ phận xử lí' },
            dk: { x: 236, y: 44, w: 212, h: 52, loai: 'usecase', ten: 'Đăng ký & xác thực' },
            xem: { x: 236, y: 120, w: 212, h: 52, loai: 'usecase', ten: 'Xem điểm & hạng A-D' },
            tc: { x: 236, y: 196, w: 212, h: 56, loai: 'usecase', ten: 'Bổ sung hành vi tích cực', b: 2 },
            kn: { x: 236, y: 280, w: 212, h: 52, loai: 'usecase', ten: 'Gửi khiếu nại', b: 2 },
            xl: { x: 492, y: 256, w: 220, h: 64, loai: 'usecase', ten: 'Duyệt minh chứng & xử lí khiếu nại', b: 2 },
            vp: { x: 492, y: 84, w: 220, h: 64, loai: 'usecase', ten: 'Ghi nhận vi phạm & trừ điểm', b: 2 },
            gs: { x: 776, y: 76, w: 168, h: 80, loai: 'ngoai', ten: 'Hệ thống giám sát vi phạm', b: 2 },
          }}
          noi={[
            { tu: 'tv', den: 'dk', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tv', den: 'xem', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tv', den: 'tc', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'tv', den: 'kn', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'bp', den: 'xl', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', qua: [[180, 348], [468, 348]], b: 2 },
            { tu: 'gs', den: 'vp', kieu: 'lienKet', tuCanh: 'trai', denCanh: 'phai', b: 2 },
          ]}
        />

        <Buoc n={3}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên khung biên hệ thống, vẽ "Hệ thống giám sát" như một use case thay vì tác nhân ngoài, hoặc nối mũi tên có hướng tùy tiện giữa actor và use case.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> SCB có nhiều vai trò bên trái (Khách hàng, Chủ sân, Admin) và hệ thống ngoài ở bên phải (Brevo gửi email).
            </div>
          </div>
        </Buoc>
      </>
    ),
  },
  {
    id: 'de-26h1-dac-ta',
    ten: 'Đề 26h1 · II.2: Đặc tả Use Case "Bổ sung hành vi tích cực"',
    nguon: 'Đề thi 26h1, câu II.2 · Mẫu đặc tả bài 4 & 5',
    thi: ['26h1/II.2'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon">
        <p className="ld-ghi-chu">
          Lời giải gợi ý (khớp tên UC ở câu II.1). Giả định: tệp minh chứng là ảnh hoặc PDF tối đa 5 MB, cần bộ phận xử lí duyệt trước khi cộng điểm.
        </p>

        <SoSanh
          cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
          hang={[
            ['Tên UC & Tác nhân', 'Bổ sung hành vi tích cực · Tác nhân chính: Thành viên · Tác nhân phụ: Bộ phận xử lí.'],
            ['Điều kiện trước', <span key="pre">Thành viên đã <Thi>đăng nhập và xác thực tài khoản</Thi>.</span>],
            [
              'Luồng chính',
              <span key="main">
                1. Thành viên mở mục "Hành vi tích cực" và chọn "Thêm mới". 2. Nhập loại hành vi, ngày thực hiện, mô tả và tải tệp minh chứng. 3. Hệ thống kiểm tra đủ trường và định dạng tệp hợp lệ, rồi lưu hồ sơ ở trạng thái "Chờ duyệt". 4. Bộ phận xử lí kiểm tra minh chứng và nhấn "Duyệt". 5. Hệ thống <Thi>cộng điểm, cập nhật hạng A–D</Thi> nếu đổi mốc và gửi thông báo.
              </span>,
            ],
            {
              b: 2,
              o: [
                'Luồng ngoại lệ',
                <span key="alt">
                  3a. Thiếu thông tin hoặc tệp sai định dạng / vượt 5 MB: hệ thống báo lỗi, yêu cầu chọn lại. 4a. Minh chứng không hợp lệ: Bộ phận xử lí chọn "Từ chối" kèm lý do, không cộng điểm.
                </span>,
              ],
            },
            {
              b: 2,
              o: [
                'Điều kiện sau',
                'Hồ sơ lưu trong lịch sử kiểm toán; điểm và quyền lợi theo thang A–D được cập nhật nếu duyệt thành công.',
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Cho thành viên tự bấm là cộng điểm ngay không qua duyệt, hoặc bỏ trống luồng ngoại lệ.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Nạp tiền vào ví trong SCB (U005/U020) phải qua Admin xác nhận và ghi lịch sử giao dịch để tránh tự sửa số dư.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-26h1-component',
    ten: 'Đề 26h1 · II.3: Component Diagram và nhiệm vụ của 6 thành phần',
    nguon: 'Đề thi 26h1, câu II.3 · Bài 6 Thiết kế kiến trúc',
    thi: ['26h1/II.3'],
    buoc: 2,
    noiDung: (
      <>
        <SoDo
          ten="Component Diagram gợi ý cho phần mềm chấm điểm hành vi"
          w={960}
          h={280}
          nut={{
            ui: { x: 12, y: 96, w: 184, h: 88, loai: 'c4-container', ten: 'Web / Mobile UI', phu: 'Giao diện người dùng' },
            auth: { x: 264, y: 12, w: 196, h: 76, loai: 'c4-component', ten: 'Xác thực & Tài khoản' },
            diem: { x: 264, y: 104, w: 196, h: 76, loai: 'c4-component', ten: 'Chấm điểm & Hạng A-D' },
            kn: { x: 264, y: 196, w: 196, h: 76, loai: 'c4-component', ten: 'Quản lí khiếu nại' },
            db: { x: 540, y: 148, w: 176, h: 92, loai: 'kho', ten: 'CSDL Hành vi & Điểm' },
            gs: { x: 756, y: 12, w: 192, h: 84, loai: 'ngoai', ten: 'Hệ thống giám sát vi phạm' },
          }}
          noi={[
            { tu: 'ui', den: 'auth', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'ui', den: 'diem', tuCanh: 'phai', denCanh: 'trai', chay: true },
            { tu: 'ui', den: 'kn', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'gs', den: 'diem', nhan: 'Đẩy sự kiện vi phạm', tuCanh: 'trai', denCanh: 'phai' },
            { tu: 'diem', den: 'db', tuCanh: 'phai', denCanh: 'tren' },
            { tu: 'kn', den: 'db', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'kn', den: 'diem', nhan: 'Hoàn điểm', tuCanh: 'tren', denCanh: 'duoi' },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-hop">
              <h3>Mô tả ngắn để viết kèm sơ đồ</h3>
              <p>
                <strong>Web/Mobile UI:</strong> hiển thị điểm, hạng và biểu mẫu gửi minh chứng, khiếu nại. <strong>Xác thực:</strong> quản lí đăng ký, xác thực và phân quyền Thành viên / Bộ phận xử lí. <strong>Chấm điểm:</strong> tính cộng/trừ điểm từ hành vi tích cực và sự kiện vi phạm, xếp hạng A–D. <strong>Quản lí khiếu nại:</strong> kiểm tra hạn 30 ngày, chuyển 4 trạng thái và gọi Hoàn điểm khi xác minh đúng.
              </p>
            </div>
            <div className="ld-cot">
              <div className="ld-loi">
                <strong>Hay mất điểm:</strong> Vẽ nhầm thành Class Diagram (ghi thuộc tính, hàm) hoặc quên luồng kết nối từ <Thi>Hệ thống giám sát</Thi> và giữa Khiếu nại với Chấm điểm.
              </div>
              <div className="ld-scb">
                <strong>SCB cũng gặp chuyện này:</strong> API của SCB tách rõ thành phần Xác thực, Sân, Đặt sân, Ví và Hủy/Kết toán giống hệt cách phân rã này.
              </div>
            </div>
          </div>
        </Buoc>
      </>
    ),
  },
  {
    id: 'de-26h1-test-case',
    ten: 'Đề 26h1 · II.4a: Hai test case ăn điểm cho chức năng "Khiếu nại"',
    nguon: 'Đề thi 26h1, câu II.4a · Bài 9 Kiểm thử',
    thi: ['26h1/II.4a'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon ld-bang-tc">
        <p className="ld-ghi-chu">
          Cách nghĩ: đề chỉ yêu cầu <strong>2 test case</strong>, nên chọn 1 ca luồng chính hợp lệ (biên trên 30 ngày, kiểm tra trạng thái khởi tạo) và 1 ca ngoại lệ quá hạn (biên ngoài: ngày thứ 31).
        </p>

        <SoSanh
          cot={['Mã', 'Mục tiêu & đầu vào', 'Các bước thực hiện', 'Kết quả mong đợi']}
          hang={[
            [
              'TC01',
              <span key="t1">
                <strong>Khiếu nại hợp lệ tại biên 30 ngày.</strong> Thành viên đã đăng nhập; bản ghi trừ điểm ngày thứ 30; lý do 40 ký tự; ảnh minh chứng 2 MB.
              </span>,
              '1. Mở lịch sử vi phạm, chọn bản ghi trừ điểm. 2. Nhấn "Khiếu nại", nhập lý do, đính kèm ảnh. 3. Nhấn "Gửi khiếu nại".',
              <span key="e1">
                Hệ thống tạo hồ sơ ở trạng thái <Thi>Chờ xử lí</Thi>, hiện mã hồ sơ và thông báo gửi thành công; bộ phận xử lí thấy hồ sơ mới.
              </span>,
            ],
            {
              b: 2,
              o: [
                'TC02',
                <span key="t2">
                  <strong>Khiếu nại quá hạn (ngày thứ 31).</strong> Thành viên đã đăng nhập; bản ghi trừ điểm đã qua 31 ngày.
                </span>,
                '1. Mở lịch sử vi phạm, chọn bản ghi trừ điểm cách đây 31 ngày. 2. Thử nhấn "Khiếu nại" hoặc gửi yêu cầu.',
                <span key="e2">
                  Hệ thống <Thi>từ chối tạo hồ sơ</Thi>, hiện thông báo "Đã quá thời hạn khiếu nại 30 ngày" và giữ nguyên điểm.
                </span>,
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Không ghi dữ liệu đầu vào cụ thể (chỉ ghi "nhập dữ liệu hợp lệ") hoặc ghi kết quả chung chung "hệ thống báo lỗi" mà quên tên trạng thái.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Kiểm thử hủy đơn SCB (TC 8, 10) cũng chọn đúng giá trị biên mốc 24 giờ / 12 giờ và kiểm tra trạng thái đơn sau thao tác.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-26h1-giao-dien',
    ten: 'Đề 26h1 · II.4b: Phác thảo giao diện gửi và theo dõi khiếu nại',
    nguon: 'Đề thi 26h1, câu II.4b · Bài 8 Giao diện người dùng',
    thi: ['26h1/II.4b'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-khung-web" aria-label="Bản phác giao diện khiếu nại">
          <div className="ld-thanh-tren">
            <span>Khiếu nại quyết định trừ điểm</span>
            <span>Hạng hiện tại: B (72đ)</span>
          </div>
          <div className="ld-than-web">
            <div className="ld-o-nhap">
              <strong>Vi phạm được chọn:</strong> Đi trễ ngày 02/12 (-5 điểm) · Còn hạn khiếu nại: 12 ngày
            </div>
            <div className="ld-o-nhap">
              <strong>Lý do khiếu nại (*):</strong> Nhập mô tả chi tiết sự việc...
            </div>
            <div className="ld-o-nhap">
              <strong>Minh chứng đính kèm:</strong> [Chọn tệp ảnh / PDF · Tối đa 5 MB]
            </div>
            <div className="ld-hang-nut">
              <span className="ld-nut-gia chinh">Gửi khiếu nại</span>
              <span className="ld-nut-gia">Hủy bỏ</span>
            </div>
            <div>
              <div className="ld-ghi-chu" style={{ marginBottom: 6 }}>
                Tiến trình xử lí hồ sơ #KN-104:
              </div>
              <div className="ld-trang-thai">
                <span className="dang">1. Chờ xử lí</span>
                <span>2. Đã tiếp nhận</span>
                <span>3. Đang xác minh</span>
                <span>4. Hoàn tất</span>
              </div>
            </div>
          </div>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Điểm cần giải thích kèm hình vẽ</h3>
              <p>
                Hiện sẵn <strong>thông tin vi phạm và số ngày còn hạn</strong> giúp người dùng không phải nhớ mốc 30 ngày. Thanh <Thi>4 trạng thái xử lí</Thi> đặt ngay bên dưới để thành viên biết hồ sơ đang ở bước nào mà không cần hỏi thủ công.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Chỉ vẽ 2 ô nhập chữ và nút Gửi, thiếu thông tin bản ghi bị trừ điểm, thiếu vùng đính kèm minh chứng hoặc thiếu 4 trạng thái.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Màn hình hủy đơn P08 của SCB hiện rõ hạn mức hoàn cọc và số tiền nhận lại ngay trước nút xác nhận.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
]
