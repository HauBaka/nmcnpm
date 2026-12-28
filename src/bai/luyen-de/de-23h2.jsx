import { Buoc, Thi, BaiMau, SoSanh, SoDo, DienThoai } from '../../khung'

export const de23h2Slides = [
  {
    id: 'de-23h2-mo',
    ten: 'Đề 23h2 · Hệ thống thanh toán UPI: 3 vai trò và yêu cầu nhận tiền',
    nguon: 'Đề thi HK2 2022-2023 (23h2)',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống &amp; từ khóa</span>
            <p>
              UPI liên kết nhiều tài khoản ngân hàng vào một ứng dụng để chuyển hoặc yêu cầu nhận tiền <u>theo thời gian thực</u> qua số tài khoản, số điện thoại hoặc <u>mã QR</u>.
            </p>
            <p>
              <u>Khách</u> xem dịch vụ và đăng nhập. <u>Người dùng</u> quản lý hồ sơ, tài khoản, giao dịch, danh sách người nhận, PIN; gởi tiền, <u>yêu cầu nhận tiền</u>, <u>Scan&amp;Pay</u>, chia sẻ QR. <u>Quản trị viên</u> quản lý người dùng, xem và lọc mọi giao dịch.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Giả định toàn đề: đơn vị VND, tối thiểu 1.000đ và mã QR có hiệu lực 15 phút.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-mo">
            <SoSanh
              cot={['Phần I · Lý thuyết', 'Ôn ở bài nào?']}
              hang={[
                ['I.1a · Plan-driven và agile', 'Bài 2 & Bài 10'],
                ['I.1b · Quy trình hoạch định sẵn', 'Bài 2 · Quy trình phần mềm'],
                ['I.2 · Mục đích & các pha kiểm thử', 'Bài 9 · Kiểm thử'],
                ['Phần III · Việc & giao tiếp nhóm', 'Phần Tự đánh giá cuối bài này'],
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
      <div className="ld-cot">
        <BaiMau>
          <SoSanh
            cot={['Nhóm NFR', 'Nội dung viết vào bài thi (có ngưỡng đo)']}
            hang={[
              [
                '1. Hiệu năng',
                <span key="n1">
                  Chuyển tiền, Scan&amp;Pay và tạo mã QR yêu cầu nhận tiền phản hồi trong <Thi>tối đa 3 giây</Thi> ở 95% lượt gọi giờ cao điểm.
                </span>,
              ],
              [
                '2. Bảo mật',
                <span key="n2">
                  Truyền tải qua HTTPS/TLS; mỗi giao dịch chuyển tiền bắt buộc <Thi>xác thực số PIN</Thi>; sai PIN 5 lần liên tiếp khóa tạm tài khoản.
                </span>,
              ],
              [
                '3. Độ sẵn sàng',
                <span key="n3">
                  Vận hành 24/7 với độ sẵn sàng tối thiểu <Thi>99,9% mỗi tháng</Thi>, thời gian khôi phục sự cố không quá 15 phút.
                </span>,
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Viết chung chung "nhanh, an toàn, dễ dùng" mà không gắn con số để kiểm chứng.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> NFR của SCB gắn ngưỡng rõ như tải trang trong 3 giây ở 95% lượt và băm mật khẩu bằng Bcrypt.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h2-use-case',
    ten: 'Đề 23h2 · II.1b: Biểu đồ Use Case cho hệ thống thanh toán UPI',
    nguon: 'Đề thi 23h2, câu II.1b · Bài 5 Mô hình hoá',
    thi: ['23h2/II.1b'],
    buoc: 2,
    noiDung: (
      <BaiMau>
        <SoDo
          ten="Biểu đồ Use Case gợi ý cho hệ thống thanh toán hợp nhất UPI"
          w={1040}
          h={464}
          vung={[{ x: 184, y: 12, w: 624, h: 440, ten: 'Hệ thống thanh toán hợp nhất UPI' }]}
          nut={{
            kh: { x: 16, y: 16, w: 120, h: 112, loai: 'nguoi', ten: 'Khách' },
            nd: { x: 16, y: 160, w: 120, h: 116, loai: 'nguoi', ten: 'Người dùng' },
            ad: { x: 16, y: 320, w: 120, h: 120, loai: 'nguoi', ten: 'Quản trị viên' },
            dv: { x: 212, y: 36, w: 296, h: 68, loai: 'usecase', ten: 'Xem dịch vụ &\nđăng nhập' },
            ql: { x: 212, y: 116, w: 296, h: 68, loai: 'usecase', ten: 'Quản lý hồ sơ,\nTK & PIN' },
            gd: { x: 212, y: 196, w: 296, h: 68, loai: 'usecase', ten: 'Gởi tiền & Scan&Pay', b: 2 },
            yc: { x: 212, y: 276, w: 296, h: 68, loai: 'usecase', ten: 'Tạo yêu cầu nhận tiền', b: 2 },
            qt: { x: 212, y: 360, w: 296, h: 72, loai: 'usecase', ten: 'Quản lý user &\nlọc giao dịch', b: 2 },
            qr: { x: 564, y: 348, w: 220, h: 64, loai: 'usecase', ten: 'Chia sẻ mã QR', b: 2 },
            nh: { x: 844, y: 200, w: 180, h: 88, loai: 'ngoai', ten: 'Hệ thống\nNgân hàng', b: 2 },
          }}
          noi={[
            { tu: 'nd', den: 'kh', kieu: 'keThua', tuCanh: 'tren', denCanh: 'duoi' },
            { tu: 'kh', den: 'dv', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'nd', den: 'ql', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'nd', den: 'gd', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'nd', den: 'yc', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'qr', den: 'yc', kieu: 'phuThuoc', nhan: '«extend»', tuCanh: 'tren', denCanh: 'phai', b: 2 },
            { tu: 'ad', den: 'qt', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'gd', den: 'nh', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'yc', den: 'nh', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
          ]}
        />
      </BaiMau>
    ),
  },
  {
    id: 'de-23h2-use-case-luu-y',
    ten: 'Đề 23h2 · II.1b: Cách nghĩ và lỗi hay gặp ở sơ đồ Use Case UPI',
    nguon: 'Đề thi 23h2, câu II.1b · Bài 5 Mô hình hoá',
    thi: ['23h2/II.1b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <div className="ld-hop">
          <h3>Cách bố trí không cắt đường</h3>
          <p>
            <Thi>Người dùng</Thi> kế thừa <Thi>Khách</Thi>, <Thi>Quản trị viên</Thi> đứng riêng bên trái; các use case xếp thành một cột thẳng hàng với tác nhân của nó.
          </p>
          <p>
            <Thi>Chia sẻ mã QR</Thi> là nhánh mở rộng (mũi tên nét đứt <code>«extend»</code> trỏ về Tạo yêu cầu nhận tiền), còn <Thi>Hệ thống Ngân hàng</Thi> đặt bên phải.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Bỏ sót vai trò Khách, vẽ ngược chiều mũi tên «extend», hoặc thiếu chức năng lọc giao dịch của Quản trị viên.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> SCB cũng đặt 3 nhóm vai trò bên trái (Khách hàng, Chủ sân, Admin) và tách dịch vụ ngoài sang bên phải.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h2-dac-ta',
    ten: 'Đề 23h2 · II.1c: Đặc tả "Tạo một yêu cầu nhận tiền" (luồng chính)',
    nguon: 'Đề thi 23h2, câu II.1c · Mẫu đặc tả bài 4 & 5',
    thi: ['23h2/II.1c'],
    buoc: 1,
    noiDung: (
      <BaiMau>
        <SoSanh
          cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
          hang={[
            ['Tên UC & Tác nhân', 'Tạo một yêu cầu nhận tiền · Tác nhân chính: Người dùng (người nhận tiền).'],
            ['Điều kiện trước', 'Đã đăng nhập ứng dụng UPI và liên kết ít nhất một tài khoản ngân hàng hoạt động.'],
            [
              'Luồng chính',
              <div className="ld-dong-buoc" key="main">
                <p>1. Người dùng chọn chức năng "Yêu cầu nhận tiền".</p>
                <p>2. Hệ thống hiển thị danh sách tài khoản ngân hàng đã liên kết.</p>
                <p>3. Người dùng <Thi>chọn tài khoản nhận, nhập số tiền và nội dung</Thi>, rồi nhấn "Tạo yêu cầu".</p>
                <p>4. Hệ thống kiểm tra hợp lệ và <Thi>hiển thị lại toàn bộ thông tin để xác nhận hoặc hủy bỏ</Thi>.</p>
                <p>5. Người dùng nhấn "Xác nhận".</p>
                <p>6. Hệ thống lưu yêu cầu chờ thanh toán và <Thi>sinh mã QR</Thi> để người gửi quét bằng Scan&amp;Pay.</p>
              </div>,
            ],
          ]}
        />
      </BaiMau>
    ),
  },
  {
    id: 'de-23h2-dac-ta-ngoai-le',
    ten: 'Đề 23h2 · II.1c: Luồng ngoại lệ và điều kiện sau của yêu cầu nhận tiền',
    nguon: 'Đề thi 23h2, câu II.1c · Mẫu đặc tả bài 4 & 5',
    thi: ['23h2/II.1c'],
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
                  <p>2a. Chưa liên kết tài khoản ngân hàng nào: báo lỗi và điều hướng sang mục liên kết.</p>
                  <p>4a. Số tiền ≤ 0, không phải số hoặc vượt hạn mức: báo lỗi tại ô nhập.</p>
                  <p>5a. Người dùng nhấn "Hủy bỏ": không tạo mã QR, quay về màn hình nhập.</p>
                </div>,
              ],
              [
                'Điều kiện sau',
                'Yêu cầu nhận tiền được lưu và mã QR hợp lệ (hiệu lực 15 phút) sẵn sàng để chia sẻ hoặc quét.',
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> Luồng đặt sân U014 của SCB tách bước kiểm tra dữ liệu và bước xác nhận tóm tắt đơn trước khi khóa khung giờ.
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h2-giao-dien',
    ten: 'Đề 23h2 · II.2: Giao diện di động "Tạo một yêu cầu nhận tiền"',
    nguon: 'Đề thi 23h2, câu II.2 · Bài 8 Giao diện người dùng',
    thi: ['23h2/II.2'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <BaiMau>
          <div className="ld-dt-wrap" aria-label="Bản phác màn hình di động Tạo yêu cầu nhận tiền">
            <DienThoai>
              <div className="ld-dt-dau">
                <span>← Yêu cầu nhận tiền</span>
                <span>UPI</span>
              </div>
              <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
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
                <div className="ld-dt-so-du" style={{ margin: 0, textAlign: 'center' }}>
                  <strong>Bước 2 · Xác nhận &amp; Mã QR</strong>
                  <div>Hiện lại TK, số tiền → Xác nhận → Hiện QR + Chia sẻ</div>
                </div>
              </div>
            </DienThoai>
          </div>
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Các thành phần cần vẽ đủ trên giấy thi</h3>
              <p>
                <strong>Màn nhập:</strong> chọn tài khoản liên kết, ô nhập số tiền kèm đơn vị VND, ô nội dung và cặp nút <Thi>Tạo yêu cầu / Hủy bỏ</Thi>.
              </p>
              <p>
                <strong>Màn xác nhận &amp; kết quả:</strong> hiện lại đủ thông tin trước khi sinh <Thi>mã QR</Thi>, kèm nút Lưu ảnh hoặc Chia sẻ QR.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên bước hiện lại thông tin để xác nhận/hủy bỏ hoặc quên vùng hiển thị mã QR.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-23h2-test-case',
    ten: 'Đề 23h2 · II.3: Test case "Tạo một yêu cầu nhận tiền" (TC01–TC02)',
    nguon: 'Đề thi 23h2, câu II.3 · Bài 9 Kiểm thử',
    thi: ['23h2/II.3'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Đề yêu cầu đủ 5 trường: tên, mô tả, dữ liệu đầu vào, các bước kiểm thử và kết quả mong đợi.
        </p>

        <BaiMau>
          <SoSanh
            cot={['Tên & mô tả', 'Dữ liệu đầu vào', 'Các bước kiểm thử', 'Kết quả mong đợi']}
            hang={[
              [
                <span key="c1"><strong>TC01 · Tạo QR hợp lệ.</strong> Kiểm tra luồng chính sinh mã QR.</span>,
                'TK VCB ****8842; số tiền 250.000đ; nội dung "Ăn trưa".',
                <div className="ld-dong-buoc" key="s1">
                  <p>1. Chọn TK, nhập số tiền &amp; nội dung.</p>
                  <p>2. Nhấn Tạo yêu cầu.</p>
                  <p>3. Kiểm tra lại và nhấn Xác nhận.</p>
                </div>,
                <span key="e1">Lưu yêu cầu và <Thi>hiển thị mã QR hợp lệ</Thi> đúng 250.000đ.</span>,
              ],
              [
                <span key="c2"><strong>TC02 · Số tiền bằng 0.</strong> Kiểm tra biên không hợp lệ.</span>,
                'TK VCB ****8842; số tiền 0đ; nội dung trống.',
                <div className="ld-dong-buoc" key="s2">
                  <p>1. Chọn TK, nhập số tiền = 0.</p>
                  <p>2. Nhấn Tạo yêu cầu.</p>
                </div>,
                <span key="e2">Chặn chuyển bước, báo <Thi>"Số tiền phải lớn hơn 0"</Thi>, không tạo QR.</span>,
              ],
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-23h2-test-case-tiep',
    ten: 'Đề 23h2 · II.3: Test case "Tạo một yêu cầu nhận tiền" (TC03–TC04)',
    nguon: 'Đề thi 23h2, câu II.3 · Bài 9 Kiểm thử',
    thi: ['23h2/II.3'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <BaiMau>
          <SoSanh
            cot={['Tên & mô tả', 'Dữ liệu đầu vào', 'Các bước kiểm thử', 'Kết quả mong đợi']}
            hang={[
              [
                <span key="c3"><strong>TC03 · Hủy xác nhận.</strong> Kiểm tra nút Hủy bỏ.</span>,
                'TK VCB ****8842; số tiền 100.000đ; nội dung "Gửi bạn".',
                <div className="ld-dong-buoc" key="s3">
                  <p>1. Nhập đủ dữ liệu và nhấn Tạo yêu cầu.</p>
                  <p>2. Ở màn xác nhận, nhấn Hủy bỏ.</p>
                </div>,
                'Không lưu yêu cầu, không tạo mã QR, quay về màn hình nhập.',
              ],
              [
                <span key="c4"><strong>TC04 · Chưa liên kết TK.</strong> Kiểm tra điều kiện trước.</span>,
                'Tài khoản UPI mới chưa liên kết ngân hàng nào.',
                <div className="ld-dong-buoc" key="s4">
                  <p>1. Đăng nhập.</p>
                  <p>2. Chọn chức năng Yêu cầu nhận tiền.</p>
                </div>,
                'Báo "Vui lòng liên kết tài khoản ngân hàng trước" và gợi ý mở màn liên kết.',
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> Bộ test TC 4, 6, 7 của SCB tách rõ ca hợp lệ, ca biên giá trị không hợp lệ và ca hủy giữa chừng.
          </div>
        </Buoc>
      </div>
    ),
  },
]
