import { Buoc, Thi, SoSanh, DienThoai } from '../../khung'

export const de24h1Slides = [
  {
    id: 'de-24h1-mo',
    ten: 'Đề 24h1 · Ngân hàng số X: đề mở, cần tự chốt phạm vi và giả định',
    nguon: 'Đề thi HK1 2023-2024 (24h1 · 90 phút, trên đề in nhầm 2020-2021)',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống & từ khóa</span>
            <p>
              Ngân hàng X đặt hàng công ty ABC phát triển ứng dụng <u>ngân hàng số trên thiết bị di động</u> (e-mobile banking). Khách hàng cài ứng dụng để thực hiện các <u>chức năng cơ bản trên tài khoản</u>, trọng tâm là <u>thanh toán bằng QR code</u> và <u>màn hình chính sau khi đăng nhập</u>.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Khác với đề 25h1 cho mô tả dài, đề 24h1 rất ngắn. Khi gặp đề mở như vậy, bạn cần chia nhóm chức năng rõ ràng và ghi giả định (ví dụ: xác thực giao dịch bằng PIN/Smart OTP, tài khoản thanh toán VND) để đặc tả và test case khớp nhau.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-gon">
            <SoSanh
              cot={['Phần I · Lý thuyết (4 điểm)', 'Ôn ở bài nào?']}
              hang={[
                ['I.1a · So sánh truyền thống và Agile', 'Bài 2 · Quy trình & Bài 10 · Agile'],
                ['I.1b · Đặc điểm, ưu nhược điểm Scrum', 'Bài 10 · Phương pháp linh hoạt'],
                ['I.2a · Mô tả mô hình V-Model', 'Bài 9 · Kiểm thử'],
                ['I.2b · Các pha trong quy trình kiểm thử', 'Bài 9 · Kiểm thử'],
                ['Phần III · Thành viên & thành phẩm đồ án', 'Ôn ở Phần 2 của bài Luyện đề'],
              ]}
            />
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-24h1-yeu-cau',
    ten: 'Đề 24h1 · II.1a & II.1c: Gom tính năng người dùng và viết NFR đo được',
    nguon: 'Đề thi 24h1, câu II.1a và II.1c · Bài 4 Kỹ thuật yêu cầu',
    thi: ['24h1/II.1a', '24h1/II.1c'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-hop">
          <h3>II.1a · Các nhóm tính năng chính (vai trò người dùng)</h3>
          <ol className="ld-buoc-nghi">
            <li>
              <strong>Tài khoản & bảo mật:</strong> đăng nhập (mật khẩu, vân tay/FaceID), đổi mật khẩu, cài mã PIN / Smart OTP, xem số dư và sao kê.
            </li>
            <li>
              <strong>Chuyển tiền & thanh toán:</strong> chuyển tiền nội bộ / liên ngân hàng 24/7, <Thi>thanh toán bằng QR code</Thi>, đóng hóa đơn điện nước, nạp tiền điện thoại.
            </li>
            <li>
              <strong>Tiết kiệm & thẻ:</strong> mở hoặc tất toán sổ tiết kiệm trực tuyến, khóa/mở khóa thẻ, đổi hạn mức chi tiêu.
            </li>
            <li>
              <strong>Hỗ trợ & thông báo:</strong> nhận thông báo biến động số dư, lưu danh bạ người nhận, tra cứu chi nhánh/ATM.
            </li>
          </ol>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>II.1c · Bốn yêu cầu phi chức năng (có ngưỡng đo)</h3>
              <p>
                <strong>1. Bảo mật:</strong> mã hóa truyền tải TLS/HTTPS, <Thi>xác thực hai yếu tố (PIN/OTP)</Thi> cho mọi giao dịch chuyển tiền, tự đăng xuất sau 5 phút không thao tác.
              </p>
              <p>
                <strong>2. Hiệu năng:</strong> thời gian phản hồi giao dịch QR dưới <Thi>3 giây</Thi> trong 95% lượt gọi ở giờ cao điểm.
              </p>
              <p>
                <strong>3. Tính sẵn sàng:</strong> hệ thống hoạt động 24/7 với độ sẵn sàng tối thiểu <Thi>99,9%</Thi> mỗi tháng.
              </p>
              <p>
                <strong>4. Khả dụng:</strong> khách hàng mới hoàn tất thanh toán QR trong dưới 1 phút với tối đa 4 thao tác chạm.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Viết NFR chung chung ("nhanh, an toàn, thân thiện") mà không kèm con số đo được.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> SCB luôn gắn ngưỡng cụ thể cho NFR: trang tìm sân tải trong 3 giây ở 95% lượt, mật khẩu băm Bcrypt, khôi phục sau lỗi trong 5 phút.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-24h1-dac-ta-qr',
    ten: 'Đề 24h1 · II.1b: Đặc tả chức năng "Thanh toán bằng QR code"',
    nguon: 'Đề thi 24h1, câu II.1b · Mẫu đặc tả bài 4 & 5',
    thi: ['24h1/II.1b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon">
        <p className="ld-ghi-chu">
          Lời giải gợi ý. Giả định: ứng dụng hỗ trợ mã QR tĩnh (nhập số tiền) và QR động (có sẵn số tiền), xác thực bằng mã PIN giao dịch hoặc Smart OTP.
        </p>

        <SoSanh
          cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
          hang={[
            ['Tên UC & Tác nhân', 'Thanh toán bằng QR code · Tác nhân chính: Khách hàng · Tác nhân phụ: Hệ thống Core Banking / Cổng QR.'],
            ['Điều kiện trước', 'Khách hàng đã đăng nhập ứng dụng, tài khoản đang hoạt động và đã cấp quyền camera cho ứng dụng.'],
            [
              'Luồng chính',
              <span key="main">
                1. Khách hàng chọn nút "Quét QR" trên màn hình chính. 2. Đưa camera vào mã QR (hoặc chọn ảnh QR từ thư viện). 3. Hệ thống giải mã, hiển thị tên đơn vị nhận, số tiền (nếu là QR động) và tài khoản nguồn. 4. Khách hàng nhập số tiền (nếu QR tĩnh), ghi chú và nhấn "Tiếp tục". 5. Hệ thống <Thi>kiểm tra số dư và hạn mức</Thi>, rồi yêu cầu <Thi>xác thực PIN / sinh trắc học / Smart OTP</Thi>. 6. Xác thực đúng, hệ thống trừ tiền, cộng cho bên nhận, lưu lịch sử và hiện biên lai thành công.
              </span>,
            ],
            {
              b: 2,
              o: [
                'Luồng ngoại lệ',
                <span key="alt">
                  2a. Mã QR mờ, sai chuẩn hoặc hết hạn: báo "Mã QR không hợp lệ", cho phép quét lại. 5a. Số dư nhỏ hơn số tiền cần trả hoặc vượt hạn mức ngày: chặn giao dịch, báo rõ lý do. 5b. Nhập sai PIN/OTP quá 3 lần: hủy giao dịch, khóa tạm xác thực. 6a. Mất mạng lúc trừ tiền: giữ giao dịch ở trạng thái đối soát, không trừ hai lần.
                </span>,
              ],
            },
            {
              b: 2,
              o: [
                'Điều kiện sau',
                'Số dư tài khoản giảm đúng số tiền thanh toán; giao dịch được ghi vào lịch sử và gửi thông báo biến động số dư.',
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> Đặc tả U016 Đặt cọc của SCB cũng kiểm tra số dư ví, trừ tiền nguyên tử và ghi lịch sử giao dịch để tránh trừ tiền hai lần.
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-24h1-giao-dien',
    ten: 'Đề 24h1 · II.2a: Màn hình chính sau đăng nhập và lý giải thiết kế',
    nguon: 'Đề thi 24h1, câu II.2a · Bài 8 Giao diện người dùng',
    thi: ['24h1/II.2a'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-dt-wrap" aria-label="Bản phác màn hình chính ứng dụng ngân hàng số">
          <DienThoai>
            <div className="ld-dt-dau">
              <span>Xin chào, Minh Anh</span>
              <span>[Tìm] [Chuông]</span>
            </div>
            <div className="ld-dt-so-du">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span>TK thanh toán · 1029...884</span>
                <span>[Ẩn/Hiện]</span>
              </div>
              <strong style={{ fontSize: 20 }}>12.450.000 đ</strong>
            </div>
            <div className="ld-dt-luoi">
              <div className="ld-dt-o">Chuyển tiền</div>
              <div className="ld-dt-o noi-bat">Quét QR</div>
              <div className="ld-dt-o">Hóa đơn</div>
              <div className="ld-dt-o">Tiết kiệm</div>
            </div>
            <div className="ld-o-nhap" style={{ fontSize: 14 }}>
              <strong>Giao dịch gần nhất:</strong>
              <div>· Cà phê Phin · -45.000 đ · 08:15</div>
              <div>· Nhận chuyển khoản · +500.000 đ · Hôm qua</div>
            </div>
            <div className="ld-dt-day">
              <b>Trang chủ</b>
              <span>Quét QR</span>
              <span>Thẻ</span>
              <span>Cài đặt</span>
            </div>
          </DienThoai>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Đặc tả thành phần & lý giải tính hợp lý</h3>
              <p>
                <strong>1. Bảo vệ quyền riêng tư:</strong> Thẻ số dư đặt ngay trên cùng nhưng có <Thi>nút ẩn/hiện số dư</Thi> để người dùng mở app ở nơi đông người không bị nhìn trộm.
              </p>
              <p>
                <strong>2. Ưu tiên tác vụ dùng hằng ngày:</strong> Bốn nút lớn (Chuyển tiền, <Thi>Quét QR nổi bật</Thi>, Hóa đơn, Tiết kiệm) đặt giữa màn hình; nút Quét QR lặp lại ở thanh đáy để bấm bằng một tay.
              </p>
              <p>
                <strong>3. Phản hồi nhanh:</strong> Hiện 2 giao dịch gần nhất giúp kiểm tra ngay tiền vừa vào/ra mà không cần vào sâu mục sao kê.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Chỉ vẽ khung giao diện mà quên viết đặc tả các thành phần và lý giải vì sao bố trí như vậy.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Màn hình chính sau đăng nhập (P09 + P03/P07) của SCB cũng đặt số dư ví và thao tác đặt sân chính ở vùng nhìn đầu tiên.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-24h1-test-case',
    ten: 'Đề 24h1 · II.2b: Bốn test case quan trọng nhất cho thanh toán QR code',
    nguon: 'Đề thi 24h1, câu II.2b · Bài 9 Kiểm thử',
    thi: ['24h1/II.2b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon ld-bang-tc">
        <p className="ld-ghi-chu">
          Cách nghĩ: phủ 4 rủi ro lớn nhất của thanh toán tiền thật: luồng hợp lệ, thiếu tiền (biên số dư), mã QR lỗi và sai xác thực PIN/OTP. Tên và bước khớp với đặc tả II.1b.
        </p>

        <SoSanh
          cot={['Mã', 'Mục tiêu & đầu vào', 'Các bước thực hiện', 'Kết quả mong đợi']}
          hang={[
            [
              'TC01',
              'Thanh toán hợp lệ. Số dư 500.000đ; mã QR cửa hàng 120.000đ; PIN đúng.',
              '1. Mở Quét QR, quét mã. 2. Kiểm tra tên & số tiền, nhấn Tiếp tục. 3. Nhập đúng PIN.',
              <span key="e1">Trừ đúng 120.000đ, số dư còn <Thi>380.000đ</Thi>, hiện biên lai thành công và lưu lịch sử.</span>,
            ],
            [
              'TC02',
              'Số dư không đủ (biên thiếu 1đ). Số dư 119.999đ; mã QR 120.000đ.',
              '1. Quét mã QR 120.000đ. 2. Nhấn Tiếp tục để thanh toán.',
              <span key="e2">Chặn trước bước xác thực, báo <Thi>"Số dư không đủ"</Thi>, giữ nguyên 119.999đ.</span>,
            ],
            {
              b: 2,
              o: [
                'TC03',
                'Mã QR sai chuẩn hoặc hết hạn. Ảnh mã QR bị rách / hết hiệu lực.',
                '1. Mở Quét QR và đưa camera vào mã QR lỗi.',
                'Báo "Mã QR không hợp lệ hoặc đã hết hạn", cho phép quét lại, không phát sinh giao dịch.',
              ],
            },
            {
              b: 2,
              o: [
                'TC04',
                'Nhập sai PIN/OTP. Số dư 500.000đ; mã QR 120.000đ; nhập sai PIN 3 lần.',
                '1. Quét mã, nhấn Tiếp tục. 2. Nhập sai PIN 3 lần liên tiếp.',
                <span key="e4">Từ chối thanh toán, <Thi>giữ nguyên số dư 500.000đ</Thi>, khóa tạm xác thực theo quy định.</span>,
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> Kịch bản kiểm thử đặt cọc SCB (TC 6–7, COC) cũng thử biên thiếu đúng 1đ trong ví để chắc chắn hệ thống không cho số dư âm (QĐ6).
          </div>
        </Buoc>
      </div>
    ),
  },
]
