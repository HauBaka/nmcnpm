import { Buoc, Thi, SoSanh, SoDo, DienThoai } from '../../khung'

export const de23h2Slides = [
  {
    id: 'de-23h2-mo',
    ten: 'Đề 23h2 · Hệ thống thanh toán UPI: 3 vai trò và luồng yêu cầu nhận tiền',
    nguon: 'Đề thi HK2 2022-2023 (23h2)',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống & từ khóa</span>
            <p>
              UPI cho phép liên kết nhiều tài khoản ngân hàng vào một ứng dụng để chuyển hoặc yêu cầu nhận tiền <u>theo thời gian thực</u> qua số tài khoản, số điện thoại hoặc <u>mã QR</u>.
            </p>
            <p>
              <u>Khách</u> xem dịch vụ và đăng nhập. <u>Người dùng</u> quản lý hồ sơ, tài khoản ngân hàng, giao dịch, danh sách người nhận, số PIN; gởi tiền, <u>yêu cầu nhận tiền</u>, <u>Scan&amp;Pay</u>, chia sẻ QR. <u>Quản trị viên</u> quản lý người dùng, xem và lọc mọi giao dịch.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Giả định toàn đề: mỗi yêu cầu nhận tiền dùng đơn vị VND, tối thiểu 1.000đ và mã QR có hiệu lực 15 phút. Mọi bài mẫu sau đây là lời giải gợi ý.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-gon ld-bang-mo">
            <SoSanh
              cot={['Phần I · Lý thuyết', 'Ôn ở bài nào?']}
              hang={[
                ['I.1a · Phân biệt plan-driven và agile', 'Bài 2 · Quy trình & Bài 10 · Agile'],
                ['I.1b · Một quy trình hoạch định sẵn', 'Bài 2 · Quy trình phần mềm'],
                ['I.2 · Mục đích & các pha kiểm thử', 'Bài 9 · Kiểm thử'],
                ['Phần III · Công việc & giao tiếp nhóm', 'Xem phần Tự đánh giá cuối bài này'],
              ]}
            />
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h2-nfr',
    ten: 'Đề 23h2 · II.1a: Ba yêu cầu phi chức năng đo được cho hệ thống UPI',
    nguon: 'Đề thi 23h2, câu II.1a · Bài 4 Kỹ thuật yêu cầu',
    thi: ['23h2/II.1a'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon">
        <p className="ld-ghi-chu">
          Cách nghĩ: bám đúng bối cảnh thanh toán liên ngân hàng thời gian thực. Chọn 3 nhóm NFR quan trọng nhất (Hiệu năng, Bảo mật, Sẵn sàng) và gắn con số đo được cho từng dòng.
        </p>

        <SoSanh
          cot={['Nhóm NFR', 'Nội dung viết vào bài thi (có ngưỡng đo)']}
          hang={[
            [
              '1. Hiệu năng',
              <span key="n1">
                Giao dịch chuyển tiền, Scan&amp;Pay và tạo mã QR yêu cầu nhận tiền phải phản hồi trong <Thi>tối đa 3 giây</Thi> ở 95% lượt gọi vào giờ cao điểm.
              </span>,
            ],
            [
              '2. Bảo mật',
              <span key="n2">
                Mọi kết nối truyền tải qua HTTPS/TLS; mỗi giao dịch chuyển tiền bắt buộc <Thi>xác thực số PIN</Thi>; sai PIN 5 lần liên tiếp thì khóa tạm tài khoản.
              </span>,
            ],
            {
              b: 2,
              o: [
                '3. Độ sẵn sàng',
                <span key="n3">
                  Hệ thống vận hành 24/7 với độ sẵn sàng tối thiểu <Thi>99,9% mỗi tháng</Thi>, thời gian khôi phục sau sự cố không quá 15 phút.
                </span>,
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Viết chung chung "hệ thống phải nhanh, an toàn, dễ dùng" mà không có con số để kiểm chứng khi kiểm thử.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> NFR của SCB luôn gắn ngưỡng rõ như tải trang trong 3 giây ở 95% lượt và băm mật khẩu bằng Bcrypt.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h2-use-case',
    ten: 'Đề 23h2 · II.1b: Biểu đồ Use Case cho UPI với 3 vai trò và hệ thống ngân hàng',
    nguon: 'Đề thi 23h2, câu II.1b · Bài 5 Mô hình hoá',
    thi: ['23h2/II.1b'],
    buoc: 3,
    noiDung: (
      <>
        <p className="ld-ghi-chu">
          Cách nghĩ: <Thi>Người dùng</Thi> kế thừa <Thi>Khách</Thi>, <Thi>Quản trị viên</Thi> đứng riêng bên trái, còn <Thi>Hệ thống Ngân hàng</Thi> là tác nhân phụ bên phải để xử lý chuyển tiền liên ngân hàng.
        </p>

        <SoDo
          ten="Biểu đồ Use Case gợi ý cho hệ thống thanh toán hợp nhất UPI"
          w={960}
          h={384}
          vung={[{ x: 196, y: 8, w: 540, h: 368, ten: 'Hệ thống thanh toán hợp nhất UPI' }]}
          nut={{
            kh: { x: 16, y: 12, w: 112, h: 108, loai: 'nguoi', ten: 'Khách' },
            nd: { x: 16, y: 140, w: 112, h: 112, loai: 'nguoi', ten: 'Người dùng' },
            ad: { x: 16, y: 268, w: 112, h: 112, loai: 'nguoi', ten: 'Quản trị viên' },
            dv: { x: 224, y: 36, w: 220, h: 52, loai: 'usecase', ten: 'Xem dịch vụ & đăng nhập' },
            ql: { x: 224, y: 112, w: 220, h: 56, loai: 'usecase', ten: 'Quản lý hồ sơ, TK & PIN' },
            gd: { x: 224, y: 192, w: 220, h: 56, loai: 'usecase', ten: 'Gởi tiền & Scan&Pay', b: 2 },
            yc: { x: 488, y: 112, w: 224, h: 56, loai: 'usecase', ten: 'Tạo yêu cầu nhận tiền', b: 2 },
            qr: { x: 488, y: 192, w: 224, h: 52, loai: 'usecase', ten: 'Chia sẻ mã QR', b: 2 },
            qt: { x: 224, y: 292, w: 244, h: 60, loai: 'usecase', ten: 'Quản lý user & lọc giao dịch', b: 2 },
            nh: { x: 772, y: 112, w: 172, h: 80, loai: 'ngoai', ten: 'Hệ thống Ngân hàng', b: 2 },
          }}
          noi={[
            { tu: 'nd', den: 'kh', kieu: 'keThua', tuCanh: 'tren', denCanh: 'duoi' },
            { tu: 'kh', den: 'dv', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'nd', den: 'ql', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'nd', den: 'gd', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'nd', den: 'yc', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', qua: [[172, 180], [464, 180], [464, 140]], b: 2 },
            { tu: 'yc', den: 'qr', kieu: 'phuThuoc', nhan: '«extend»', tuCanh: 'duoi', denCanh: 'tren', b: 2 },
            { tu: 'ad', den: 'qt', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'gd', den: 'nh', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'duoi', qua: [[464, 260], [856, 260]], b: 2 },
            { tu: 'yc', den: 'nh', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
          ]}
        />

        <Buoc n={3}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Bỏ sót vai trò Khách (chỉ vẽ Người dùng và Admin) hoặc vẽ thiếu chức năng lọc giao dịch theo thời gian/tiêu chí của Quản trị viên.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Sơ đồ của SCB cũng có 3 nhóm vai trò bên trái (Khách hàng, Chủ sân, Admin) và tách dịch vụ ngoài sang bên phải.
            </div>
          </div>
        </Buoc>
      </>
    ),
  },
  {
    id: 'de-23h2-dac-ta',
    ten: 'Đề 23h2 · II.1c: Đặc tả Use Case "Tạo một yêu cầu nhận tiền"',
    nguon: 'Đề thi 23h2, câu II.1c · Mẫu đặc tả bài 4 & 5',
    thi: ['23h2/II.1c'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon">
        <p className="ld-ghi-chu">
          Lời giải gợi ý (khớp tên UC ở II.1b). Bám sát đoạn cuối tình huống: chọn tài khoản → nhập số tiền, nội dung → tạo yêu cầu → màn hình xác nhận hoặc hủy → sinh mã QR.
        </p>

        <SoSanh
          cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
          hang={[
            ['Tên UC & Tác nhân', 'Tạo một yêu cầu nhận tiền · Tác nhân chính: Người dùng (người nhận tiền).'],
            ['Điều kiện trước', 'Người dùng đã đăng nhập ứng dụng UPI và đã liên kết ít nhất một tài khoản ngân hàng hoạt động.'],
            [
              'Luồng chính',
              <span key="main">
                1. Người dùng chọn chức năng "Yêu cầu nhận tiền". 2. Hệ thống hiển thị danh sách tài khoản ngân hàng đã liên kết. 3. Người dùng <Thi>chọn tài khoản nhận tiền, nhập số tiền và nội dung giao dịch</Thi>, rồi nhấn "Tạo yêu cầu". 4. Hệ thống kiểm tra hợp lệ và <Thi>hiển thị lại toàn bộ thông tin để xác nhận hoặc hủy bỏ</Thi>. 5. Người dùng nhấn "Xác nhận". 6. Hệ thống lưu yêu cầu ở trạng thái chờ thanh toán, <Thi>sinh mã QR tương ứng</Thi> và hiển thị để người gửi quét bằng Scan&amp;Pay.
              </span>,
            ],
            {
              b: 2,
              o: [
                'Luồng ngoại lệ',
                <span key="alt">
                  2a. Chưa liên kết tài khoản ngân hàng nào: báo lỗi và điều hướng sang mục liên kết tài khoản. 4a. Số tiền ≤ 0, không phải số hoặc vượt hạn mức: báo lỗi tại ô nhập. 5a. Người dùng nhấn "Hủy bỏ": không tạo mã QR, quay về màn hình nhập.
                </span>,
              ],
            },
            {
              b: 2,
              o: [
                'Điều kiện sau',
                'Yêu cầu nhận tiền được lưu và mã QR hợp lệ (hiệu lực 15 phút) sẵn sàng để chia sẻ hoặc quét thanh toán.',
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> Luồng đặt sân U014 của SCB cũng tách bước kiểm tra dữ liệu và bước xác nhận tóm tắt đơn trước khi khóa khung giờ.
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h2-giao-dien',
    ten: 'Đề 23h2 · II.2: Giao diện di động cho chức năng "Tạo một yêu cầu nhận tiền"',
    nguon: 'Đề thi 23h2, câu II.2 · Bài 8 Giao diện người dùng',
    thi: ['23h2/II.2'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-dt-wrap" aria-label="Bản phác màn hình di động Tạo yêu cầu nhận tiền">
          <DienThoai>
            <div className="ld-dt-dau">
              <span>← Yêu cầu nhận tiền</span>
              <span>UPI</span>
            </div>
            <div style={{ display: 'grid', gap: 7, marginTop: 8 }}>
              <div className="ld-o-nhap">
                <strong>Tài khoản nhận (*):</strong>
                <div>Vietcombank · **** 8842 [▼]</div>
              </div>
              <div className="ld-o-nhap">
                <strong>Số tiền yêu cầu (*):</strong>
                <div>250.000 VND</div>
              </div>
              <div className="ld-o-nhap">
                <strong>Nội dung giao dịch:</strong>
                <div>Chia tiền ăn trưa nhóm</div>
              </div>
              <div className="ld-hang-nut" style={{ justifyContent: 'space-between' }}>
                <span className="ld-nut-gia">Hủy bỏ</span>
                <span className="ld-nut-gia chinh">Tạo yêu cầu</span>
              </div>
              <div className="ld-dt-so-du" style={{ margin: '2px 0 0', textAlign: 'center' }}>
                <strong>Bước 2 · Hộp xác nhận &amp; Mã QR</strong>
                <div className="ld-ghi-chu">Hiện lại TK, số tiền, nội dung → Xác nhận → Hiện mã QR + nút Chia sẻ QR</div>
              </div>
            </div>
          </DienThoai>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Các thành phần cần vẽ đủ trên giấy thi</h3>
              <p>
                <strong>Màn hình nhập:</strong> danh sách chọn tài khoản liên kết, ô nhập số tiền kèm đơn vị VND (mở bàn phím số), ô nội dung và cặp nút <Thi>Tạo yêu cầu / Hủy bỏ</Thi>.
              </p>
              <p>
                <strong>Màn hình xác nhận &amp; kết quả:</strong> hiển thị lại toàn bộ thông tin trước khi sinh <Thi>mã QR</Thi>, kèm nút Lưu ảnh hoặc Chia sẻ QR cho người gửi.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên bước hiển thị lại thông tin để xác nhận/hủy bỏ hoặc quên vùng hiển thị mã QR sau khi tạo.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Màn xác nhận đặt sân P05 của SCB cũng tóm tắt đủ sân, khung giờ và tiền cọc trước khi cho bấm xác nhận.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h2-test-case',
    ten: 'Đề 23h2 · II.3: Bốn test case đủ 5 trường cho "Tạo một yêu cầu nhận tiền"',
    nguon: 'Đề thi 23h2, câu II.3 · Bài 9 Kiểm thử',
    thi: ['23h2/II.3'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon">
        <p className="ld-ghi-chu">
          Đề yêu cầu rõ đủ 5 thông tin: <strong>tên, mô tả, dữ liệu đầu vào, kết quả mong đợi, các bước kiểm thử</strong>. Chọn 4 ca phủ luồng chính, biên số tiền, hủy xác nhận và thiếu tài khoản.
        </p>

        <SoSanh
          cot={['Tên & mô tả', 'Dữ liệu đầu vào', 'Các bước kiểm thử', 'Kết quả mong đợi']}
          hang={[
            [
              <span key="c1"><strong>TC01 · Tạo QR hợp lệ.</strong> Kiểm tra luồng chính sinh mã QR.</span>,
              'TK VCB ****8842; số tiền 250.000đ; nội dung "Ăn trưa".',
              '1. Chọn TK, nhập số tiền & nội dung. 2. Nhấn Tạo yêu cầu. 3. Kiểm tra lại và nhấn Xác nhận.',
              <span key="e1">Lưu yêu cầu và <Thi>hiển thị mã QR hợp lệ</Thi> đúng số tiền 250.000đ.</span>,
            ],
            [
              <span key="c2"><strong>TC02 · Số tiền bằng 0.</strong> Kiểm tra giá trị biên không hợp lệ.</span>,
              'TK VCB ****8842; số tiền 0đ; nội dung trống.',
              '1. Chọn TK, nhập số tiền = 0. 2. Nhấn Tạo yêu cầu.',
              <span key="e2">Chặn chuyển bước, báo <Thi>"Số tiền phải lớn hơn 0"</Thi>, không tạo QR.</span>,
            ],
            {
              b: 2,
              o: [
                <span key="c3"><strong>TC03 · Hủy ở bước xác nhận.</strong> Kiểm tra nút Hủy bỏ.</span>,
                'TK VCB ****8842; số tiền 100.000đ; nội dung "Gửi bạn".',
                '1. Nhập đủ dữ liệu và nhấn Tạo yêu cầu. 2. Ở màn xác nhận, nhấn Hủy bỏ.',
                'Không lưu yêu cầu, không tạo mã QR, quay về màn hình nhập.',
              ],
            },
            {
              b: 2,
              o: [
                <span key="c4"><strong>TC04 · Chưa liên kết TK.</strong> Kiểm tra điều kiện trước.</span>,
                'Tài khoản UPI mới chưa liên kết ngân hàng nào.',
                '1. Đăng nhập. 2. Chọn chức năng Yêu cầu nhận tiền.',
                'Báo "Vui lòng liên kết tài khoản ngân hàng trước" và gợi ý mở màn liên kết.',
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> Bộ test TC 4, 6, 7 của SCB cũng tách rõ ca hợp lệ, ca biên giá trị không hợp lệ và ca hủy giữa chừng.
          </div>
        </Buoc>
      </div>
    ),
  },
]
