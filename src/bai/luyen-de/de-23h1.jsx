import { Buoc, Thi, SoSanh, SoDo } from '../../khung'

export const de23h1Slides = [
  {
    id: 'de-23h1-mo',
    ten: 'Đề 23h1 · Ứng dụng hội họp trực tuyến: đề mở, tự chốt vai trò và giới hạn',
    nguon: 'Đề thi HK1 2022-2023 (23h1 · Thi ngày 05/01/2023)',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống & từ khóa</span>
            <p>
              Chính phủ xây dựng <u>ứng dụng hội họp trực tuyến</u> phục vụ người lao động cả nước. Đề yêu cầu đóng vai <u>người tổ chức và người tham gia</u> để liệt kê yêu cầu, vẽ <u>Use Case</u>, viết <u>đặc tả 1 chức năng</u>, vẽ <u>Class Diagram / ERD</u> và viết <u>≥ 5 test case cho 2 chức năng khác</u>.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Giả định thống nhất toàn đề: phòng họp hỗ trợ tối đa 100 người, xác thực bằng mã phòng và mật khẩu tùy chọn; chia 3 vai trò: Người tham gia, Người tổ chức (kế thừa Người tham gia) và Quản trị viên.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-gon ld-bang-mo">
            <SoSanh
              cot={['Phần I · Lý thuyết', 'Ôn ở bài nào?']}
              hang={[
                ['I.1a, I.1b · Tác vụ & thành phẩm Dev, Tester', 'Bài 1 · Tổng quan CNPM'],
                ['I.2a · Verification vs Validation', 'Bài 9 · Kiểm thử'],
                ['I.2b · Waterfall so với Scrum', 'Bài 2 · Quy trình & Bài 10 · Agile'],
                ['Phần III · Vai trò yêu thích & áp dụng môn học', 'Xem phần Tự đánh giá cuối bài này'],
              ]}
            />
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h1-yeu-cau',
    ten: 'Đề 23h1 · II.1a: Ít nhất 7 yêu cầu chức năng và 3 yêu cầu phi chức năng',
    nguon: 'Đề thi 23h1, câu II.1a · Bài 4 Kỹ thuật yêu cầu',
    thi: ['23h1/II.1a'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-hop">
          <h3>7 yêu cầu chức năng (Người tổ chức &amp; Người tham gia)</h3>
          <ol className="ld-buoc-nghi">
            <li>Đăng ký, đăng nhập tài khoản để quản lý lịch họp cá nhân.</li>
            <li><Thi>Tạo, lên lịch phòng họp mới</Thi> kèm mã phòng, mật khẩu và phòng chờ.</li>
            <li><Thi>Tham gia cuộc họp</Thi> bằng đường dẫn hoặc mã phòng.</li>
            <li>Bật/tắt micro, camera và <Thi>chia sẻ màn hình</Thi> trong lúc họp.</li>
            <li>Nhắn tin trò chuyện (chat) và gửi tệp đính kèm trong phòng họp.</li>
            <li>Người tổ chức duyệt người vào, tắt micro hoặc mời người vi phạm ra khỏi phòng.</li>
            <li>Ghi hình cuộc họp (có thông báo cho mọi người) và lưu để xem lại.</li>
          </ol>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>3 yêu cầu phi chức năng (có ngưỡng đo)</h3>
              <p>
                <strong>1. Hiệu năng:</strong> độ trễ truyền âm thanh và hình ảnh <Thi>không quá 300 ms</Thi> trên mạng băng rộng tiêu chuẩn.
              </p>
              <p>
                <strong>2. Khả năng chịu tải:</strong> mỗi phòng hỗ trợ đồng thời <Thi>ít nhất 100 người</Thi> ổn định trong 2 giờ liên tục.
              </p>
              <p>
                <strong>3. Bảo mật:</strong> mã hóa đường truyền âm thanh/video (TLS/SRTP) và bắt buộc mật khẩu hoặc duyệt phòng chờ.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Liệt kê thiếu số lượng đề yêu cầu (dưới 7 chức năng hoặc dưới 3 phi chức năng), hoặc quên góc nhìn của một trong hai vai trò.
            </div>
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
    buoc: 3,
    noiDung: (
      <>
        <p className="ld-ghi-chu">
          Cách nghĩ: <Thi>Người tổ chức</Thi> kế thừa mọi quyền của <Thi>Người tham gia</Thi>, thêm quyền tạo phòng, điều phối và ghi hình. <Thi>Quản trị viên</Thi> quản lý tài khoản và giám sát hệ thống.
        </p>

        <SoDo
          ten="Sơ đồ Use Case gợi ý cho ứng dụng hội họp trực tuyến"
          w={960}
          h={384}
          vung={[{ x: 204, y: 8, w: 728, h: 368, ten: 'Ứng dụng hội họp trực tuyến' }]}
          nut={{
            tg: { x: 20, y: 12, w: 120, h: 108, loai: 'nguoi', ten: 'Người tham gia' },
            tc: { x: 20, y: 140, w: 120, h: 112, loai: 'nguoi', ten: 'Người tổ chức' },
            ad: { x: 20, y: 268, w: 120, h: 112, loai: 'nguoi', ten: 'Quản trị viên' },
            vao: { x: 244, y: 40, w: 232, h: 52, loai: 'usecase', ten: 'Tham gia cuộc họp' },
            hop: { x: 244, y: 116, w: 232, h: 56, loai: 'usecase', ten: 'Bật mic/cam, chat & chia sẻ' },
            tao: { x: 544, y: 40, w: 232, h: 56, loai: 'usecase', ten: 'Tạo & mở phòng họp', b: 2 },
            dp: { x: 544, y: 132, w: 232, h: 56, loai: 'usecase', ten: 'Điều phối người tham gia', b: 2 },
            ghi: { x: 544, y: 224, w: 232, h: 52, loai: 'usecase', ten: 'Ghi hình cuộc họp', b: 2 },
            qt: { x: 244, y: 296, w: 256, h: 56, loai: 'usecase', ten: 'Quản lý tài khoản & giám sát', b: 2 },
          }}
          noi={[
            { tu: 'tc', den: 'tg', kieu: 'keThua', tuCanh: 'tren', denCanh: 'duoi' },
            { tu: 'tg', den: 'vao', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tg', den: 'hop', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tc', den: 'tao', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', qua: [[176, 196], [512, 196], [512, 68]], b: 2 },
            { tu: 'tc', den: 'dp', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', qua: [[176, 204], [512, 204], [512, 160]], b: 2 },
            { tu: 'tc', den: 'ghi', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', qua: [[176, 212], [512, 212], [512, 250]], b: 2 },
            { tu: 'ad', den: 'qt', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
          ]}
        />

        <Buoc n={3}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Tên use case trên sơ đồ không khớp với câu II.1a và đặc tả II.1c, hoặc vẽ trùng lặp mọi mũi tên của Người tham gia sang Người tổ chức thay vì dùng kế thừa.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Tài liệu phân tích SCB phải giữ tên use case thống nhất từ sơ đồ (AR 4.1) xuống bảng đặc tả (AR 4.2).
            </div>
          </div>
        </Buoc>
      </>
    ),
  },
  {
    id: 'de-23h1-dac-ta',
    ten: 'Đề 23h1 · II.1c: Đặc tả Use Case "Tạo và mở phòng họp"',
    nguon: 'Đề thi 23h1, câu II.1c · Mẫu đặc tả bài 4 & 5',
    thi: ['23h1/II.1c'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon">
        <p className="ld-ghi-chu">
          Chọn đặc tả "Tạo và mở phòng họp" ở đây để dành hai chức năng khác ("Tham gia cuộc họp" và "Điều phối người tham gia") cho câu II.2b đúng yêu cầu đề.
        </p>

        <SoSanh
          cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
          hang={[
            ['Tên UC & Tác nhân', 'Tạo và mở phòng họp · Tác nhân chính: Người tổ chức.'],
            ['Điều kiện trước', 'Người tổ chức đã đăng nhập tài khoản hợp lệ trên ứng dụng.'],
            [
              'Luồng chính',
              <span key="main">
                1. Người tổ chức chọn "Tạo phòng họp mới". 2. Nhập <Thi>tiêu đề, thời gian bắt đầu, mật khẩu (tùy chọn)</Thi> và bật/tắt phòng chờ. 3. Nhấn "Tạo phòng". 4. Hệ thống kiểm tra hợp lệ, <Thi>sinh mã phòng duy nhất và đường dẫn mời</Thi>, rồi lưu thông tin phòng. 5. Người tổ chức nhấn "Bắt đầu ngay" (nếu họp tức thì) và chia sẻ đường dẫn. 6. Hệ thống mở phòng ở trạng thái "Đang diễn ra" với quyền chủ phòng.
              </span>,
            ],
            {
              b: 2,
              o: [
                'Luồng ngoại lệ',
                <span key="alt">
                  2a. Tiêu đề để trống hoặc thời gian lên lịch nằm trong quá khứ: báo lỗi tại ô nhập, yêu cầu sửa lại. 4a. Mất kết nối máy chủ: báo không thể tạo phòng, cho phép thử lại mà không mất thông tin đã điền.
                </span>,
              ],
            },
            {
              b: 2,
              o: [
                'Điều kiện sau',
                'Phòng họp được lưu trong CSDL với mã phòng duy nhất; người tham gia có thể dùng mã/đường dẫn để vào họp.',
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-loi">
            <strong>Hay mất điểm:</strong> Chọn chức năng quá đơn giản (như "Đăng nhập") thay vì một chức năng nghiệp vụ chính của ứng dụng hội họp.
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
    buoc: 3,
    noiDung: (
      <>
        <p className="ld-ghi-chu">
          Cách nghĩ: một <Thi>NguoiDung</Thi> dự nhiều <Thi>CuocHop</Thi> và ngược lại, nên tách thành lớp trung gian <Thi>ThamGia</Thi> để lưu vai trò (chủ phòng / khách) và giờ vào–ra.
        </p>

        <SoDo
          ten="Class Diagram gợi ý cho ứng dụng hội họp trực tuyến"
          w={960}
          h={384}
          nut={{
            nd: {
              x: 16, y: 16, w: 224, h: 168, loai: 'lop', ten: 'NguoiDung',
              thuocTinh: ['- maND: String', '- hoTen: String', '- email: String'],
              phuongThuc: ['+ dangNhap()'],
            },
            tg: {
              x: 368, y: 16, w: 224, h: 168, loai: 'lop', ten: 'ThamGia',
              thuocTinh: ['- vaiTro: String', '- gioVao: DateTime', '- gioRa: DateTime'],
              phuongThuc: ['+ batTatMic()'],
            },
            ch: {
              x: 720, y: 16, w: 224, h: 168, loai: 'lop', ten: 'CuocHop',
              thuocTinh: ['- maPhong: String', '- tieuDe: String', '- trangThai: String'],
              phuongThuc: ['+ moPhong()'],
            },
            tn: {
              x: 180, y: 228, w: 240, h: 144, loai: 'lop', ten: 'TinNhan', b: 2,
              thuocTinh: ['- noiDung: String', '- thoiGian: DateTime'],
              phuongThuc: ['+ guiTin()'],
            },
            gh: {
              x: 560, y: 228, w: 240, h: 144, loai: 'lop', ten: 'BanGhiHinh', b: 2,
              thuocTinh: ['- duongDan: String', '- thoiLuong: Int'],
              phuongThuc: ['+ luuVideo()'],
            },
          }}
          noi={[
            { tu: 'nd', den: 'tg', kieu: 'lienKet', soTu: '1', soDen: '0..*', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'ch', den: 'tg', kieu: 'lienKet', soTu: '1', soDen: '1..*', tuCanh: 'trai', denCanh: 'phai' },
            { tu: 'nd', den: 'tn', kieu: 'lienKet', soTu: '1', soDen: '0..*', tuCanh: 'duoi', denCanh: 'trai', b: 2 },
            { tu: 'ch', den: 'tn', kieu: 'hopThanh', soTu: '1', soDen: '0..*', tuCanh: 'duoi', denCanh: 'phai', qua: [[760, 208], [460, 208], [460, 300]], b: 2 },
            { tu: 'ch', den: 'gh', kieu: 'hopThanh', soTu: '1', soDen: '0..*', tuCanh: 'duoi', denCanh: 'tren', b: 2 },
          ]}
        />

        <Buoc n={3}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên ghi bội số (1, 0..*) trên đường nối hoặc nối thẳng n–n mà không có chỗ lưu vai trò chủ phòng hay giờ vào họp.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> ERD của SCB (DR 2) tách quan hệ giữa Đơn đặt sân và Khung giờ thành bảng trung gian để lưu giá chốt tại thời điểm đặt.
            </div>
          </div>
        </Buoc>
      </>
    ),
  },
  {
    id: 'de-23h1-test-case',
    ten: 'Đề 23h1 · II.2b: Năm test case cho 2 chức năng khác câu II.1c',
    nguon: 'Đề thi 23h1, câu II.2b · Bài 9 Kiểm thử',
    thi: ['23h1/II.2b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon ld-bang-tc">
        <p className="ld-ghi-chu">
          Đề yêu cầu <strong>≥ 5 test case cho 2 chức năng quan trọng khác II.1c</strong>. Chọn "Tham gia cuộc họp" (TC01–TC03) và "Điều phối người tham gia" (TC04–TC05).
        </p>

        <SoSanh
          cot={['Mã', 'Chức năng & đầu vào', 'Các bước thực hiện', 'Kết quả mong đợi']}
          hang={[
            [
              'TC01',
              'Tham gia họp · Hợp lệ. Mã phòng "HOP-2023" đang mở, mật khẩu đúng, hiện có 12/100 người.',
              '1. Chọn Tham gia. 2. Nhập mã phòng và mật khẩu. 3. Nhấn Vào phòng.',
              <span key="e1">Vào phòng thành công, thấy âm thanh/video và danh sách thành viên.</span>,
            ],
            [
              'TC02',
              'Tham gia họp · Sai mã / phòng đóng. Nhập mã "HOP-9999" không tồn tại.',
              '1. Chọn Tham gia, nhập mã sai. 2. Nhấn Vào phòng.',
              'Từ chối vào phòng, báo "Mã phòng không tồn tại hoặc cuộc họp đã kết thúc".',
            ],
            [
              'TC03',
              'Tham gia họp · Biên đầy phòng. Phòng đã đạt 100/100 người, người thứ 101 xin vào.',
              '1. Nhập mã phòng hợp lệ đang có 100 người. 2. Nhấn Vào phòng.',
              <span key="e3">Báo <Thi>"Phòng họp đã đủ số lượng tối đa (100 người)"</Thi>, không cho vào.</span>,
            ],
            {
              b: 2,
              o: [
                'TC04',
                'Điều phối · Quyền chủ phòng. Người tổ chức tắt mic thành viên B đang bật mic.',
                '1. Mở danh sách thành viên. 2. Chọn thành viên B → nhấn "Tắt mic".',
                <span key="e4">Mic của B tắt ngay, B nhận thông báo "Chủ phòng đã tắt micro của bạn".</span>,
              ],
            },
            {
              b: 2,
              o: [
                'TC05',
                'Điều phối · Phân quyền. Người tham gia thường thử tắt mic hoặc mời người khác ra.',
                '1. Mở danh sách thành viên bằng tài khoản thường. 2. Kiểm tra nút điều phối.',
                <span key="e5">Không hiển thị nút tắt mic / mời ra; nếu gọi API trực tiếp thì <Thi>trả lỗi 403</Thi>.</span>,
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> Bộ test phân quyền của SCB (TR 3.3) luôn kiểm tra cả giao diện lẫn việc chặn API khi người dùng thường gọi chức năng của chủ sân.
          </div>
        </Buoc>
      </div>
    ),
  },
]
