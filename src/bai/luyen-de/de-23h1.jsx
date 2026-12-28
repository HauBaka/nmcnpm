import { Buoc, Thi, BaiMau, SoSanh, SoDo } from '../../khung'

export const de23h1Slides = [
  {
    id: 'de-23h1-mo',
    ten: 'Đề 23h1 · Ứng dụng hội họp trực tuyến: đề mở, tự chốt vai trò',
    nguon: 'Đề thi HK1 2022-2023 (23h1 · Thi ngày 05/01/2023)',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống &amp; từ khóa</span>
            <p>
              Chính phủ xây dựng <u>ứng dụng hội họp trực tuyến</u> phục vụ người lao động cả nước. Đóng vai <u>người tổ chức và người tham gia</u> để liệt kê yêu cầu, vẽ <u>Use Case</u>, viết <u>đặc tả 1 chức năng</u>, vẽ <u>Class Diagram / ERD</u> và viết <u>≥ 5 test case cho 2 chức năng khác</u>.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Giả định toàn đề: phòng tối đa 100 người, mã phòng kèm mật khẩu tùy chọn; 3 vai trò: Người tham gia, Người tổ chức (kế thừa) và Quản trị viên.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-mo">
            <SoSanh
              cot={['Phần I · Lý thuyết', 'Ôn ở bài nào?']}
              hang={[
                ['I.1a, I.1b · Tác vụ & thành phẩm Dev, Tester', 'Bài 1 · Tổng quan CNPM'],
                ['I.2a · Verification vs Validation', 'Bài 9 · Kiểm thử'],
                ['I.2b · Waterfall so với Scrum', 'Bài 2 & Bài 10'],
                ['Phần III · Vai trò & áp dụng môn học', 'Phần Tự đánh giá cuối bài này'],
              ]}
            />
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h1-yeu-cau',
    ten: 'Đề 23h1 · II.1a: Bảy yêu cầu chức năng của ứng dụng hội họp',
    nguon: 'Đề thi 23h1, câu II.1a · Bài 4 Kỹ thuật yêu cầu',
    thi: ['23h1/II.1a'],
    buoc: 1,
    noiDung: (
      <BaiMau>
        <ol>
          <li>Đăng ký, đăng nhập tài khoản để quản lý lịch họp cá nhân.</li>
          <li><Thi>Tạo, lên lịch phòng họp mới</Thi> kèm mã phòng, mật khẩu và phòng chờ.</li>
          <li><Thi>Tham gia cuộc họp</Thi> bằng đường dẫn hoặc mã phòng.</li>
          <li>Là người tham gia, tôi muốn bật/tắt micro, camera và <Thi>giơ tay xin phát biểu</Thi>.</li>
          <li>Nhắn tin trò chuyện (chat) và gửi tệp đính kèm trong phòng họp.</li>
          <li>Người tổ chức duyệt người vào, tắt micro hoặc mời người vi phạm ra khỏi phòng.</li>
          <li>Ghi hình cuộc họp (có thông báo cho mọi người) và lưu để xem lại.</li>
        </ol>
      </BaiMau>
    ),
  },
  {
    id: 'de-23h1-nfr',
    ten: 'Đề 23h1 · II.1a: Ba yêu cầu phi chức năng có ngưỡng đo',
    nguon: 'Đề thi 23h1, câu II.1a · Bài 4 Kỹ thuật yêu cầu',
    thi: ['23h1/II.1a'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <BaiMau>
          <ol>
            <li>
              <strong>Hiệu năng</strong>
              Độ trễ âm thanh và hình ảnh <Thi>không quá 300 ms</Thi> trên mạng băng rộng tiêu chuẩn.
            </li>
            <li>
              <strong>Khả năng chịu tải</strong>
              Mỗi phòng hỗ trợ đồng thời <Thi>ít nhất 100 người</Thi> ổn định trong 2 giờ liên tục.
            </li>
            <li>
              <strong>Bảo mật</strong>
              Mã hóa đường truyền âm thanh/video (TLS/SRTP) và bắt buộc mật khẩu hoặc duyệt phòng chờ.
            </li>
          </ol>
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-loi">
            <strong>Hay mất điểm:</strong> Liệt kê thiếu số lượng đề yêu cầu (dưới 7 chức năng hoặc dưới 3 phi chức năng), hoặc quên góc nhìn của một trong hai vai trò.
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h1-use-case',
    ten: 'Đề 23h1 · II.1b: Sơ đồ Use Case cho ứng dụng hội họp trực tuyến',
    nguon: 'Đề thi 23h1, câu II.1b · Bài 5 Mô hình hoá',
    thi: ['23h1/II.1b'],
    buoc: 2,
    noiDung: (
      <BaiMau>
        <SoDo
          ten="Sơ đồ Use Case gợi ý cho ứng dụng hội họp trực tuyến"
          w={760}
          h={480}
          vung={[{ x: 220, y: 12, w: 516, h: 456, ten: 'Ứng dụng hội họp trực tuyến' }]}
          nut={{
            tg: { x: 20, y: 20, w: 136, h: 112, loai: 'nguoi', ten: 'Người tham gia' },
            tc: { x: 20, y: 184, w: 136, h: 116, loai: 'nguoi', ten: 'Người tổ chức' },
            ad: { x: 20, y: 356, w: 136, h: 116, loai: 'nguoi', ten: 'Quản trị viên' },
            vao: { x: 292, y: 44, w: 368, h: 56, loai: 'usecase', ten: 'Tham gia cuộc họp' },
            hop: { x: 292, y: 112, w: 368, h: 56, loai: 'usecase', ten: 'Bật mic/cam, chat & chia sẻ' },
            tao: { x: 292, y: 184, w: 368, h: 56, loai: 'usecase', ten: 'Tạo & mở phòng họp', b: 2 },
            dp: { x: 292, y: 252, w: 368, h: 56, loai: 'usecase', ten: 'Điều phối người tham gia', b: 2 },
            ghi: { x: 292, y: 320, w: 368, h: 56, loai: 'usecase', ten: 'Ghi hình cuộc họp', b: 2 },
            qt: { x: 292, y: 396, w: 368, h: 56, loai: 'usecase', ten: 'Quản lý tài khoản & giám sát', b: 2 },
          }}
          noi={[
            { tu: 'tc', den: 'tg', kieu: 'keThua', tuCanh: 'tren', denCanh: 'duoi' },
            { tu: 'tg', den: 'vao', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tg', den: 'hop', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tc', den: 'tao', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'tc', den: 'dp', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'tc', den: 'ghi', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'ad', den: 'qt', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
          ]}
        />
      </BaiMau>
    ),
  },
  {
    id: 'de-23h1-use-case-luu-y',
    ten: 'Đề 23h1 · II.1b: Cách nghĩ và lỗi hay gặp ở sơ đồ Use Case',
    nguon: 'Đề thi 23h1, câu II.1b · Bài 5 Mô hình hoá',
    thi: ['23h1/II.1b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <div className="ld-hop">
          <h3>Cách xếp một cột để không cắt đường</h3>
          <p>
            <Thi>Người tổ chức</Thi> kế thừa mọi quyền của <Thi>Người tham gia</Thi>, thêm 3 chức năng tạo phòng, điều phối và ghi hình.
          </p>
          <p>
            Xếp toàn bộ 6 use case theo đúng thứ tự từ trên xuống khớp với 3 tác nhân bên trái giúp đường nối đi thẳng, không đường nào cắt nhau.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Tên use case không khớp với II.1a và đặc tả II.1c, hoặc vẽ trùng lặp mũi tên của Người tham gia sang Người tổ chức thay vì dùng kế thừa.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Tài liệu phân tích SCB giữ tên use case thống nhất từ sơ đồ (AR 4.1) xuống bảng đặc tả (AR 4.2).
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h1-dac-ta',
    ten: 'Đề 23h1 · II.1c: Đặc tả "Tạo và mở phòng họp" (luồng chính)',
    nguon: 'Đề thi 23h1, câu II.1c · Mẫu đặc tả bài 4 & 5',
    thi: ['23h1/II.1c'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Chọn "Tạo và mở phòng họp" ở đây để dành "Tham gia cuộc họp" và "Điều phối người tham gia" cho câu II.2b.
        </p>

        <BaiMau>
          <SoSanh
            cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
            hang={[
              ['Tên UC & Tác nhân', 'Tạo và mở phòng họp · Tác nhân chính: Người tổ chức.'],
              ['Điều kiện trước', 'Người tổ chức đã đăng nhập tài khoản hợp lệ trên ứng dụng.'],
              [
                'Luồng chính',
                <div className="ld-dong-buoc" key="main">
                  <p>1. Người tổ chức chọn "Tạo phòng họp mới".</p>
                  <p>2. Nhập <Thi>tiêu đề, thời gian bắt đầu, mật khẩu (tùy chọn)</Thi> và bật/tắt phòng chờ, rồi nhấn "Tạo phòng".</p>
                  <p>3. Hệ thống kiểm tra hợp lệ, <Thi>sinh mã phòng duy nhất và đường dẫn mời</Thi>, rồi lưu thông tin phòng.</p>
                  <p>4. Người tổ chức nhấn "Bắt đầu ngay" và chia sẻ đường dẫn.</p>
                  <p>5. Hệ thống mở phòng ở trạng thái "Đang diễn ra" với quyền chủ phòng.</p>
                </div>,
              ],
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-23h1-dac-ta-ngoai-le',
    ten: 'Đề 23h1 · II.1c: Luồng ngoại lệ và điều kiện sau của "Tạo và mở phòng họp"',
    nguon: 'Đề thi 23h1, câu II.1c · Mẫu đặc tả bài 4 & 5',
    thi: ['23h1/II.1c'],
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
                  <p>2a. Tiêu đề để trống hoặc thời gian lên lịch nằm trong quá khứ: báo lỗi tại ô nhập, yêu cầu sửa lại.</p>
                  <p>3a. Mất kết nối máy chủ: báo không thể tạo phòng, cho phép thử lại mà không mất thông tin đã điền.</p>
                </div>,
              ],
              [
                'Điều kiện sau',
                'Phòng họp được lưu trong CSDL với mã phòng duy nhất; người tham gia có thể dùng mã/đường dẫn để vào họp.',
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-loi">
            <strong>Hay mất điểm:</strong> Chọn chức năng quá đơn giản (như "Đăng nhập") thay vì chức năng nghiệp vụ chính của ứng dụng hội họp.
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h1-lop-erd',
    ten: 'Đề 23h1 · II.2a: Class Diagram tách quan hệ nhiều–nhiều qua lớp ThamGia',
    nguon: 'Đề thi 23h1, câu II.2a · Bài 5 Mô hình hoá & Bài 7 Thiết kế hướng đối tượng',
    thi: ['23h1/II.2a'],
    buoc: 2,
    noiDung: (
      <BaiMau>
        <SoDo
          ten="Class Diagram gợi ý cho ứng dụng hội họp trực tuyến"
          w={1040}
          h={436}
          nut={{
            nd: {
              x: 16, y: 16, w: 260, h: 168, loai: 'lop', ten: 'NguoiDung',
              thuocTinh: ['- maND: String', '- hoTen: String', '- email: String'],
              phuongThuc: ['+ dangNhap()'],
            },
            tg: {
              x: 388, y: 16, w: 264, h: 168, loai: 'lop', ten: 'ThamGia',
              thuocTinh: ['- vaiTro: String', '- gioVao: DateTime', '- gioRa: DateTime'],
              phuongThuc: ['+ batTatMic()'],
            },
            tn: {
              x: 16, y: 260, w: 260, h: 160, loai: 'lop', ten: 'TinNhan', b: 2,
              thuocTinh: ['- noiDung: String', '- thoiGian: DateTime'],
              phuongThuc: ['+ guiTin()'],
            },
            ch: {
              x: 388, y: 260, w: 264, h: 160, loai: 'lop', ten: 'CuocHop',
              thuocTinh: ['- maPhong: String', '- tieuDe: String', '- trangThai: String'],
              phuongThuc: ['+ moPhong()'],
            },
            gh: {
              x: 764, y: 260, w: 260, h: 160, loai: 'lop', ten: 'BanGhiHinh', b: 2,
              thuocTinh: ['- duongDan: String', '- thoiLuong: Int'],
              phuongThuc: ['+ luuVideo()'],
            },
          }}
          noi={[
            { tu: 'nd', den: 'tg', kieu: 'lienKet', soTu: '1', soDen: '0..*', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'ch', den: 'tg', kieu: 'lienKet', soTu: '1', soDen: '1..*', tuCanh: 'tren', denCanh: 'duoi' },
            { tu: 'nd', den: 'tn', kieu: 'lienKet', soTu: '1', soDen: '0..*', tuCanh: 'duoi', denCanh: 'tren', b: 2 },
            { tu: 'ch', den: 'tn', kieu: 'hopThanh', soTu: '1', soDen: '0..*', tuCanh: 'trai', denCanh: 'phai', b: 2 },
            { tu: 'ch', den: 'gh', kieu: 'hopThanh', soTu: '1', soDen: '0..*', tuCanh: 'phai', denCanh: 'trai', b: 2 },
          ]}
        />
      </BaiMau>
    ),
  },
  {
    id: 'de-23h1-lop-erd-luu-y',
    ten: 'Đề 23h1 · II.2a: Cách tách lớp trung gian và lỗi hay gặp',
    nguon: 'Đề thi 23h1, câu II.2a · Bài 5 Mô hình hoá & Bài 7 Thiết kế hướng đối tượng',
    thi: ['23h1/II.2a'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <div className="ld-hop">
          <h3>Vì sao đặt CuocHop ở giữa hàng dưới?</h3>
          <p>
            Một <Thi>NguoiDung</Thi> dự nhiều <Thi>CuocHop</Thi> và ngược lại, nên tách thành lớp trung gian <Thi>ThamGia</Thi> để lưu vai trò (chủ phòng / khách) và giờ vào–ra.
          </p>
          <p>
            <Thi>TinNhan</Thi> và <Thi>BanGhiHinh</Thi> gắn quan hệ hợp thành (hình thoi đen) về hai cạnh trái–phải của <Thi>CuocHop</Thi> nên không đường nào cắt nhau.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên ghi bội số (1, 0..*) trên đường nối hoặc nối thẳng n–n mà không có chỗ lưu vai trò chủ phòng và giờ vào họp.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> ERD của SCB (DR 2) tách quan hệ giữa Đơn đặt sân và Khung giờ thành bảng trung gian để lưu giá chốt tại thời điểm đặt.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h1-test-case',
    ten: 'Đề 23h1 · II.2b: Test case cho "Tham gia cuộc họp" (TC01–TC03)',
    nguon: 'Đề thi 23h1, câu II.2b · Bài 9 Kiểm thử',
    thi: ['23h1/II.2b'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot ld-bang-tc">
        <p className="ld-ghi-chu">
          Chọn 2 chức năng khác II.1c: "Tham gia cuộc họp" (TC01–TC03) và "Điều phối người tham gia" (TC04–TC05).
        </p>

        <BaiMau>
          <SoSanh
            cot={['Mã', 'Chức năng & đầu vào', 'Các bước thực hiện', 'Kết quả mong đợi']}
            hang={[
              [
                'TC01',
                'Hợp lệ. Mã "HOP-2023" mở, đúng mật khẩu, có 12/100 người.',
                <div className="ld-dong-buoc" key="s1">
                  <p>1. Chọn Tham gia, nhập mã &amp; mật khẩu.</p>
                  <p>2. Nhấn Vào phòng.</p>
                </div>,
                'Vào phòng thành công, thấy âm thanh/video và danh sách thành viên.',
              ],
              [
                'TC02',
                'Sai mã / phòng đóng. Nhập mã "HOP-9999" không tồn tại.',
                <div className="ld-dong-buoc" key="s2">
                  <p>1. Chọn Tham gia, nhập mã sai.</p>
                  <p>2. Nhấn Vào phòng.</p>
                </div>,
                'Từ chối, báo "Mã phòng không tồn tại hoặc đã kết thúc".',
              ],
              [
                'TC03',
                'Biên đầy phòng. Phòng đạt 100/100 người, người thứ 101 xin vào.',
                <div className="ld-dong-buoc" key="s3">
                  <p>1. Nhập mã phòng đang có 100 người.</p>
                  <p>2. Nhấn Vào phòng.</p>
                </div>,
                <span key="e3">Báo <Thi>"Phòng đã đủ 100 người"</Thi>, không cho vào.</span>,
              ],
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-23h1-test-case-tiep',
    ten: 'Đề 23h1 · II.2b: Test case cho "Điều phối người tham gia" (TC04–TC05)',
    nguon: 'Đề thi 23h1, câu II.2b · Bài 9 Kiểm thử',
    thi: ['23h1/II.2b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-tc">
        <BaiMau>
          <SoSanh
            cot={['Mã', 'Chức năng & đầu vào', 'Các bước thực hiện', 'Kết quả mong đợi']}
            hang={[
              [
                'TC04',
                'Quyền chủ phòng. Người tổ chức tắt mic thành viên B đang bật mic.',
                <div className="ld-dong-buoc" key="s4">
                  <p>1. Mở danh sách thành viên.</p>
                  <p>2. Chọn thành viên B → nhấn "Tắt mic".</p>
                </div>,
                'Mic của B tắt ngay, B nhận thông báo "Chủ phòng đã tắt micro của bạn".',
              ],
              [
                'TC05',
                'Phân quyền. Người tham gia thường thử tắt mic hoặc mời người khác ra.',
                <div className="ld-dong-buoc" key="s5">
                  <p>1. Mở danh sách thành viên bằng tài khoản thường.</p>
                  <p>2. Kiểm tra nút điều phối hoặc gọi API.</p>
                </div>,
                <span key="e5">Không hiện nút điều phối; gọi API trực tiếp <Thi>trả lỗi 403</Thi>.</span>,
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> Bộ test phân quyền của SCB (TR 3.3) kiểm tra cả giao diện lẫn việc chặn API khi người dùng thường gọi chức năng của chủ sân.
          </div>
        </Buoc>
      </div>
    ),
  },
]
