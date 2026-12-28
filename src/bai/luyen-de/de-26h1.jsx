import { Buoc, Thi, BaiMau, SoSanh, SoDo } from '../../khung'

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
            <span className="ld-nhan">Tình huống &amp; từ khóa</span>
            <p>
              Thành viên phải <u>đăng ký và xác thực</u>. Hệ thống dùng thang điểm <u>A, B, C, D</u> với quyền lợi và hạn chế riêng. Thành viên được <u>bổ sung hành vi tích cực kèm minh chứng</u> để cộng điểm. <u>Hệ thống giám sát vi phạm</u> sẽ trừ điểm.
            </p>
            <p>
              Khi bị trừ điểm, thành viên được <u>khiếu nại trong 30 ngày</u>. <u>Bộ phận xử lí khiếu nại</u> xử lí hồ sơ qua 4 trạng thái: <u>Chờ xử lí, Đã tiếp nhận, Đang xác minh, Hoàn tất</u>.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Giả định toàn đề: Bộ phận xử lí kiêm duyệt minh chứng hành vi tích cực để tránh thành viên tự cộng điểm.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-mo">
            <SoSanh
              cot={['Phần I · Lý thuyết', 'Ôn ở bài nào?']}
              hang={[
                ['I.1 · 4 nguyên tắc XP', 'Bài 10 · Phương pháp linh hoạt'],
                ['I.2 · Đặc trưng, mạnh, yếu TDD', 'Bài 9 & Bài 10'],
                ['I.3 · Sơ đồ & đặc điểm V-Model', 'Bài 9 · Kiểm thử'],
                ['I.4 · Performance vs Stress testing', 'Bài 9 · Kiểm thử'],
                ['Phần III · AI Agent & Junior Dev', 'Phần Tự đánh giá cuối bài này'],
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
    buoc: 2,
    noiDung: (
      <BaiMau>
        <SoDo
          ten="Sơ đồ Use Case gợi ý cho phần mềm chấm điểm hành vi"
          w={1040}
          h={464}
          vung={[{ x: 184, y: 12, w: 628, h: 440, ten: 'Phần mềm chấm điểm hành vi' }]}
          nut={{
            tv: { x: 16, y: 76, w: 128, h: 120, loai: 'nguoi', ten: 'Thành viên' },
            bp: { x: 844, y: 232, w: 180, h: 124, loai: 'nguoi', ten: 'Bộ phận xử lí' },
            dk: { x: 212, y: 48, w: 268, h: 68, loai: 'usecase', ten: 'Đăng ký & xác thực' },
            xem: { x: 212, y: 132, w: 268, h: 68, loai: 'usecase', ten: 'Xem điểm & hạng A-D' },
            tc: { x: 212, y: 216, w: 268, h: 72, loai: 'usecase', ten: 'Bổ sung hành vi\ntích cực', b: 2 },
            kn: { x: 212, y: 304, w: 268, h: 68, loai: 'usecase', ten: 'Gửi khiếu nại', b: 2 },
            xl: { x: 512, y: 344, w: 276, h: 80, loai: 'usecase', ten: 'Xử lí khiếu nại', b: 2 },
            vp: { x: 512, y: 84, w: 276, h: 80, loai: 'usecase', ten: 'Ghi nhận vi phạm\n& trừ điểm', b: 2 },
            gs: { x: 844, y: 80, w: 180, h: 88, loai: 'ngoai', ten: 'Hệ thống giám sát\nvi phạm', b: 2 },
          }}
          noi={[
            { tu: 'tv', den: 'dk', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tv', den: 'xem', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tv', den: 'tc', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'tv', den: 'kn', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'bp', den: 'tc', kieu: 'lienKet', tuCanh: 'trai', denCanh: 'phai', b: 2 },
            { tu: 'bp', den: 'xl', kieu: 'lienKet', tuCanh: 'trai', denCanh: 'phai', b: 2 },
            { tu: 'gs', den: 'vp', kieu: 'lienKet', tuCanh: 'trai', denCanh: 'phai', b: 2 },
          ]}
        />
      </BaiMau>
    ),
  },
  {
    id: 'de-26h1-use-case-luu-y',
    ten: 'Đề 26h1 · II.1: Cách nghĩ và lỗi hay gặp khi vẽ sơ đồ Use Case',
    nguon: 'Đề thi 26h1, câu II.1 · Bài 5 Mô hình hoá',
    thi: ['26h1/II.1'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <div className="ld-hop">
          <h3>Cách lọc tác nhân và chức năng từ đề</h3>
          <p>
            <Thi>Thành viên</Thi> gửi minh chứng. Giả sử <Thi>Bộ phận xử lí</Thi> duyệt minh chứng, ta nối cả hai tác nhân với chức năng Bổ sung hành vi tích cực.
          </p>
          <p>
            Bộ phận này còn xử lí khiếu nại. Hệ thống giám sát cung cấp dữ liệu để ghi nhận vi phạm và trừ điểm.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên khung biên hệ thống, vẽ "Hệ thống giám sát" như một use case thay vì tác nhân ngoài, hoặc vẽ mũi tên có hướng tùy tiện giữa tác nhân và use case.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> SCB đặt ba vai trò người dùng bên trái (Khách hàng, Chủ sân, Admin) và đặt dịch vụ ngoài (Brevo, OpenStreetMap) sang bên phải.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-26h1-dac-ta',
    ten: 'Đề 26h1 · II.2: Đặc tả Use Case "Bổ sung hành vi tích cực" (luồng chính)',
    nguon: 'Đề thi 26h1, câu II.2 · Mẫu đặc tả bài 4 & 5',
    thi: ['26h1/II.2'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Giả định: tệp minh chứng là ảnh hoặc PDF tối đa 5 MB, cần bộ phận xử lí duyệt trước khi cộng điểm.
        </p>

        <BaiMau>
          <SoSanh
            cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
            hang={[
              ['Tên UC & Tác nhân', 'Bổ sung hành vi tích cực · Tác nhân chính: Thành viên · Tác nhân phụ: Bộ phận xử lí.'],
              ['Điều kiện trước', <span key="pre">Thành viên đã <Thi>đăng nhập và xác thực tài khoản</Thi>.</span>],
              [
                'Luồng chính',
                <div className="ld-dong-buoc" key="main">
                  <p>1. Thành viên mở mục "Hành vi tích cực" và chọn "Thêm mới".</p>
                  <p>2. Thành viên nhập loại hành vi, ngày thực hiện, mô tả và tải tệp minh chứng.</p>
                  <p>3. Hệ thống kiểm tra đủ trường và định dạng tệp, rồi lưu hồ sơ ở trạng thái "Chờ duyệt".</p>
                  <p>4. Theo giả định, bộ phận xử lí kiểm tra minh chứng và nhấn "Duyệt".</p>
                  <p>5. Hệ thống <Thi>cộng điểm, cập nhật hạng A–D</Thi> nếu đổi mốc và gửi thông báo.</p>
                </div>,
              ],
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-26h1-dac-ta-ngoai-le',
    ten: 'Đề 26h1 · II.2: Luồng ngoại lệ, điều kiện sau và lỗi hay gặp',
    nguon: 'Đề thi 26h1, câu II.2 · Mẫu đặc tả bài 4 & 5',
    thi: ['26h1/II.2'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <BaiMau>
          <SoSanh
            cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
            hang={[
              [
                'Luồng ngoại lệ',
                <div className="ld-dong-buoc" key="alt">
                  <p>3a. Thiếu thông tin hoặc tệp sai định dạng / vượt 5 MB: hệ thống báo lỗi, yêu cầu chọn lại.</p>
                  <p>4a. Minh chứng không hợp lệ: Bộ phận xử lí chọn "Từ chối" kèm lý do, không cộng điểm.</p>
                </div>,
              ],
              [
                'Điều kiện sau',
                'Hồ sơ lưu trong lịch sử kiểm toán; điểm và quyền lợi theo thang A–D được cập nhật nếu duyệt thành công.',
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Cho thành viên tự bấm là cộng điểm ngay không qua duyệt, hoặc bỏ trống luồng ngoại lệ.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Nạp tiền vào ví SCB (U005/U020) phải qua Admin xác nhận và ghi lịch sử giao dịch để tránh tự sửa số dư.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-26h1-component',
    ten: 'Đề 26h1 · II.3: Component Diagram cho phần mềm chấm điểm hành vi',
    nguon: 'Đề thi 26h1, câu II.3 · Bài 6 Thiết kế kiến trúc',
    thi: ['26h1/II.3'],
    buoc: 1,
    noiDung: (
      <BaiMau>
        <SoDo
          ten="Component Diagram gợi ý cho phần mềm chấm điểm hành vi"
          w={1040}
          h={340}
          nut={{
            ui: { x: 16, y: 120, w: 196, h: 100, loai: 'c4-container', ten: 'Web / Mobile', phu: 'Giao diện' },
            auth: { x: 276, y: 16, w: 220, h: 80, loai: 'c4-component', ten: 'Xác thực &\nTài khoản' },
            diem: { x: 276, y: 130, w: 220, h: 80, loai: 'c4-component', ten: 'Chấm điểm &\nHạng A-D' },
            kn: { x: 276, y: 244, w: 220, h: 80, loai: 'c4-component', ten: 'Quản lí\nkhiếu nại' },
            db: { x: 580, y: 192, w: 192, h: 96, loai: 'kho', ten: 'CSDL Hành vi\n& Điểm' },
            gs: { x: 824, y: 16, w: 200, h: 88, loai: 'ngoai', ten: 'Hệ thống giám sát\nvi phạm' },
          }}
          noi={[
            { tu: 'ui', den: 'auth', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'ui', den: 'diem', tuCanh: 'phai', denCanh: 'trai', chay: true },
            { tu: 'ui', den: 'kn', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'gs', den: 'diem', nhan: 'Sự kiện vi phạm', tuCanh: 'trai', denCanh: 'phai' },
            { tu: 'diem', den: 'db', tuCanh: 'phai', denCanh: 'tren' },
            { tu: 'kn', den: 'db', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'kn', den: 'diem', nhan: 'Hoàn điểm', tuCanh: 'tren', denCanh: 'duoi' },
          ]}
        />
      </BaiMau>
    ),
  },
  {
    id: 'de-26h1-component-mo-ta',
    ten: 'Đề 26h1 · II.3: Mô tả nhiệm vụ các thành phần và lỗi hay gặp',
    nguon: 'Đề thi 26h1, câu II.3 · Bài 6 Thiết kế kiến trúc',
    thi: ['26h1/II.3'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <BaiMau>
          <ol>
            <li><strong>Giao diện (Web/Mobile)</strong>Hiển thị điểm, hạng A–D và biểu mẫu gửi minh chứng, khiếu nại.</li>
            <li><strong>Xác thực &amp; Tài khoản</strong>Quản lí đăng ký, xác thực danh tính và phân quyền.</li>
            <li><strong>Chấm điểm &amp; Hạng</strong>Cộng/trừ điểm từ hành vi tích cực và vi phạm, cập nhật hạng A–D.</li>
            <li><strong>Quản lí khiếu nại</strong>Kiểm tra hạn 30 ngày, chuyển 4 trạng thái và gọi Hoàn điểm khi xác minh đúng.</li>
          </ol>
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Vẽ nhầm thành Class Diagram (ghi thuộc tính, hàm) hoặc quên luồng từ <Thi>Hệ thống giám sát</Thi> và giữa Khiếu nại với Chấm điểm.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> API của SCB tách thành phần Xác thực, Sân, Đặt sân, Ví và Hủy/Kết toán theo cùng cách phân rã này.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-26h1-test-case',
    ten: 'Đề 26h1 · II.4a: Hai test case ăn điểm cho chức năng "Khiếu nại"',
    nguon: 'Đề thi 26h1, câu II.4a · Bài 9 Kiểm thử',
    thi: ['26h1/II.4a'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-tc">
        <BaiMau>
          <SoSanh
            cot={['Mã', 'Mục tiêu & đầu vào', 'Các bước thực hiện', 'Kết quả mong đợi']}
            hang={[
              [
                'TC01',
                <span key="t1">
                  <strong>Biên hợp lệ 30 ngày.</strong> Đã đăng nhập; vi phạm ngày thứ 30; lý do 40 ký tự; ảnh 2 MB.
                </span>,
                <div className="ld-dong-buoc" key="s1">
                  <p>1. Mở lịch sử vi phạm, chọn bản ghi.</p>
                  <p>2. Nhấn "Khiếu nại", nhập lý do, đính ảnh.</p>
                  <p>3. Nhấn "Gửi khiếu nại".</p>
                </div>,
                <span key="e1">
                  Tạo hồ sơ trạng thái <Thi>Chờ xử lí</Thi>, hiện mã hồ sơ cho bộ phận xử lí.
                </span>,
              ],
              {
                b: 2,
                o: [
                  'TC02',
                  <span key="t2">
                    <strong>Quá hạn (ngày 31).</strong> Đã đăng nhập; bản ghi trừ điểm cách đây 31 ngày.
                  </span>,
                  <div className="ld-dong-buoc" key="s2">
                    <p>1. Mở lịch sử vi phạm, chọn bản ghi ngày 31.</p>
                    <p>2. Nhấn "Khiếu nại" hoặc gửi yêu cầu.</p>
                  </div>,
                  <span key="e2">
                    <Thi>Từ chối tạo hồ sơ</Thi>, báo "Quá hạn khiếu nại 30 ngày", giữ nguyên điểm.
                  </span>,
                ],
              },
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-loi">
            <strong>Hay mất điểm:</strong> Không ghi dữ liệu đầu vào cụ thể hoặc ghi kết quả chung chung "báo lỗi" mà quên tên trạng thái.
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
        <BaiMau>
          <div className="ld-khung-web" aria-label="Bản phác giao diện khiếu nại">
            <div className="ld-thanh-tren">
              <span>Khiếu nại quyết định trừ điểm</span>
              <span>Hạng hiện tại: B (72đ)</span>
            </div>
            <div className="ld-than-web">
              <div className="ld-o-nhap">
                <strong>Vi phạm:</strong> Đi trễ 02/12 (-5đ) · Còn hạn: 12 ngày
              </div>
              <div className="ld-o-nhap">
                <strong>Lý do khiếu nại (*):</strong> Mô tả chi tiết sự việc...
              </div>
              <div className="ld-o-nhap">
                <strong>Minh chứng:</strong> [Chọn ảnh / PDF · Tối đa 5 MB]
              </div>
              <div className="ld-hang-nut">
                <span className="ld-nut-gia chinh">Gửi khiếu nại</span>
                <span className="ld-nut-gia">Hủy bỏ</span>
              </div>
              <div>
                <div className="ld-ghi-chu" style={{ marginBottom: 6 }}>
                  Tiến trình hồ sơ #KN-104:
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
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Điểm cần giải thích kèm hình vẽ</h3>
              <p>
                Hiện sẵn thông tin vi phạm và số ngày còn hạn giúp người dùng không phải tự tính mốc 30 ngày. Thanh <Thi>4 trạng thái xử lí</Thi> đặt ngay bên dưới để theo dõi tiến trình.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Chỉ vẽ ô nhập và nút Gửi, thiếu thông tin bản ghi vi phạm, vùng đính kèm minh chứng hoặc thiếu 4 trạng thái.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Màn hủy đơn P08 của SCB hiện rõ hạn mức hoàn cọc và số tiền nhận lại ngay trên nút xác nhận.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
]
