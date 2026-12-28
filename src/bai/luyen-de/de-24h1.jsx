import { Buoc, Thi, BaiMau, SoSanh, DienThoai } from '../../khung'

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
            <span className="ld-nhan">Tình huống &amp; từ khóa</span>
            <p>
              Ngân hàng X đặt hàng công ty ABC phát triển ứng dụng <u>ngân hàng số trên thiết bị di động</u> (e-mobile banking). Khách hàng cài ứng dụng để thực hiện các <u>chức năng cơ bản trên tài khoản</u>, trọng tâm là <u>thanh toán bằng QR code</u> và <u>màn hình chính sau khi đăng nhập</u>.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Giả sử ứng dụng dùng VND và xác thực trên thiết bị đã đăng ký. Người dùng có thể dùng OTP dự phòng nếu không dùng được PIN.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-mo">
            <SoSanh
              cot={['Phần I · Lý thuyết (4 điểm)', 'Ôn ở bài nào?']}
              hang={[
                ['I.1a · Truyền thống và Agile', 'Bài 2 & Bài 10'],
                ['I.1b · Đặc điểm, ưu nhược Scrum', 'Bài 10 · Phương pháp linh hoạt'],
                ['I.2a · Mô tả mô hình V-Model', 'Bài 9 · Kiểm thử'],
                ['I.2b · Các pha kiểm thử', 'Bài 9 · Kiểm thử'],
                ['Phần III · Thành viên & thành phẩm', 'Phần Tự đánh giá cuối bài này'],
              ]}
            />
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-24h1-yeu-cau',
    ten: 'Đề 24h1 · II.1a: Các nhóm tính năng chính của ngân hàng số',
    nguon: 'Đề thi 24h1, câu II.1a · Bài 4 Kỹ thuật yêu cầu',
    thi: ['24h1/II.1a'],
    buoc: 1,
    noiDung: (
      <BaiMau>
        <ol>
          <li>
            <strong>Tài khoản &amp; bảo mật</strong>
            Đăng nhập (mật khẩu, vân tay/FaceID), đổi mật khẩu, cài mã PIN / Smart OTP, xem số dư và sao kê.
          </li>
          <li>
            <strong>Chuyển tiền &amp; thanh toán</strong>
            Chuyển tiền nội bộ / liên ngân hàng 24/7, <Thi>thanh toán bằng QR code</Thi>, đóng hóa đơn điện nước, nạp tiền điện thoại.
          </li>
          <li>
            <strong>Tiết kiệm &amp; thẻ</strong>
            Mở hoặc tất toán sổ tiết kiệm trực tuyến, khóa/mở khóa thẻ, đổi hạn mức chi tiêu.
          </li>
          <li>
            <strong>Hỗ trợ &amp; thông báo</strong>
            Nhận thông báo biến động số dư, lưu danh bạ người nhận, tra cứu chi nhánh và ATM.
          </li>
        </ol>
      </BaiMau>
    ),
  },
  {
    id: 'de-24h1-nfr',
    ten: 'Đề 24h1 · II.1c: Bốn yêu cầu phi chức năng có ngưỡng đo',
    nguon: 'Đề thi 24h1, câu II.1c · Bài 4 Kỹ thuật yêu cầu',
    thi: ['24h1/II.1c'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <BaiMau>
          <ol>
            <li>
              <strong>Bảo mật</strong>
              Ứng dụng dùng HTTPS, yêu cầu <Thi>thiết bị đã đăng ký kết hợp với PIN hoặc sinh trắc học</Thi> khi chuyển tiền và tự đăng xuất sau 5 phút không thao tác.
            </li>
            <li>
              <strong>Hiệu năng</strong>
              Giao dịch QR phản hồi dưới <Thi>3 giây</Thi> ở 95% lượt gọi giờ cao điểm.
            </li>
            <li>
              <strong>Độ sẵn sàng</strong>
              Chạy 24/7 với độ sẵn sàng tối thiểu <Thi>99,9%</Thi> mỗi tháng.
            </li>
            <li>
              <strong>Khả dụng</strong>
              Khách mới thanh toán QR xong trong dưới 1 phút với tối đa 4 chạm.
            </li>
          </ol>
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Viết NFR chung chung ("nhanh, an toàn, thân thiện") mà không kèm con số đo được.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> SCB gắn ngưỡng cụ thể cho NFR: trang tìm sân tải trong 3 giây ở 95% lượt, mật khẩu băm Bcrypt, khôi phục lỗi trong 5 phút.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-24h1-dac-ta-qr',
    ten: 'Đề 24h1 · II.1b: Đặc tả "Thanh toán bằng QR code" (luồng chính)',
    nguon: 'Đề thi 24h1, câu II.1b · Mẫu đặc tả bài 4 & 5',
    thi: ['24h1/II.1b'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Giả sử QR tĩnh cần nhập số tiền, QR động có sẵn số tiền. OTP dự phòng thay cho PIN trên thiết bị đã đăng ký.
        </p>

        <BaiMau>
          <SoSanh
            cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
            hang={[
              ['Tên UC & Tác nhân', 'Thanh toán bằng QR code · Chính: Khách hàng · Phụ: Core Banking / Cổng QR.'],
              ['Điều kiện trước', 'Đã đăng nhập ứng dụng, tài khoản hoạt động và đã cấp quyền camera.'],
              [
                'Luồng chính',
                <div className="ld-dong-buoc" key="main">
                  <p>1. Khách hàng chọn nút "Quét QR" trên màn hình chính và đưa camera vào mã QR (hoặc chọn ảnh QR).</p>
                  <p>2. Hệ thống giải mã, hiện tên đơn vị nhận, số tiền (nếu QR động) và tài khoản nguồn.</p>
                  <p>3. Khách hàng nhập số tiền (nếu QR tĩnh), ghi chú và nhấn "Tiếp tục".</p>
                  <p>4. Hệ thống <Thi>kiểm tra số dư và hạn mức</Thi>. Khách dùng <Thi>PIN hoặc sinh trắc học trên thiết bị đã đăng ký</Thi>.</p>
                  <p>5. Xác thực đúng, hệ thống trừ tiền, cộng cho bên nhận, lưu lịch sử và hiện biên lai.</p>
                </div>,
              ],
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-24h1-dac-ta-qr-ngoai-le',
    ten: 'Đề 24h1 · II.1b: Luồng ngoại lệ và điều kiện sau của thanh toán QR',
    nguon: 'Đề thi 24h1, câu II.1b · Mẫu đặc tả bài 4 & 5',
    thi: ['24h1/II.1b'],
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
                  <p>2a. Mã QR mờ, sai chuẩn hoặc hết hạn: báo "Mã QR không hợp lệ", cho phép quét lại.</p>
                  <p>4a. Số dư nhỏ hơn số tiền cần trả hoặc vượt hạn mức ngày: chặn giao dịch, báo rõ lý do.</p>
                  <p>4b. Giả sử khách nhập sai PIN hoặc OTP <Thi>đủ 3 lần liên tiếp</Thi> thì hệ thống hủy giao dịch và khóa tạm xác thực.</p>
                  <p>5a. Mất mạng lúc trừ tiền: giữ giao dịch ở trạng thái đối soát, không trừ hai lần.</p>
                </div>,
              ],
              [
                'Điều kiện sau',
                'Nếu thành công, hệ thống trừ đúng số tiền, lưu giao dịch và thông báo số dư mới.',
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> U016 Đặt cọc của SCB cũng kiểm tra số dư ví, trừ tiền nguyên tử và ghi lịch sử giao dịch để tránh trừ tiền hai lần.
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
        <BaiMau>
          <div className="ld-dt-wrap" aria-label="Bản phác màn hình chính ứng dụng ngân hàng số">
            <DienThoai>
              <div className="ld-dt-dau">
                <span>Xin chào, Minh Anh</span>
                <span>[Tìm] [Chuông]</span>
              </div>
              <div className="ld-dt-so-du">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                  <span>TK · 1029...884</span>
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
              <div className="ld-o-nhap">
                <strong>Giao dịch gần nhất:</strong>
                <div>· Cà phê Phin · -45.000 đ</div>
                <div>· Chuyển khoản · +500.000 đ</div>
              </div>
              <div className="ld-dt-day">
                <b>Trang chủ</b>
                <span>Quét QR</span>
                <span>Thẻ</span>
                <span>Cài đặt</span>
              </div>
            </DienThoai>
          </div>
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Đặc tả thành phần &amp; lý giải tính hợp lý</h3>
              <p>
                <strong>1. Riêng tư:</strong> Thẻ số dư đặt trên cùng có <Thi>nút ẩn/hiện số dư</Thi> để tránh bị nhìn trộm.
              </p>
              <p>
                <strong>2. Tác vụ chính:</strong> Bốn nút lớn đặt giữa; <Thi>Quét QR nổi bật</Thi> và lặp ở thanh đáy cho thao tác một tay.
              </p>
              <p>
                <strong>3. Phản hồi nhanh:</strong> Hiện 2 giao dịch gần nhất để kiểm tra tiền vào/ra ngay.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Chỉ vẽ khung mà quên đặc tả thành phần và lý giải vì sao bố trí như vậy.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-24h1-test-case',
    ten: 'Đề 24h1 · II.2b: Test case thanh toán QR code (TC01–TC02)',
    nguon: 'Đề thi 24h1, câu II.2b · Bài 9 Kiểm thử',
    thi: ['24h1/II.2b'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot ld-bang-tc">
        <p className="ld-ghi-chu">
          Phủ 4 rủi ro chính: luồng hợp lệ, biên thiếu tiền, mã QR lỗi và sai PIN/OTP.
        </p>

        <BaiMau>
          <SoSanh
            cot={['Mã', 'Mục tiêu & đầu vào', 'Các bước thực hiện', 'Kết quả mong đợi']}
            hang={[
              [
                'TC01',
                'Thanh toán hợp lệ. Số dư 500.000đ; mã QR 120.000đ; PIN đúng.',
                <div className="ld-dong-buoc" key="s1">
                  <p>1. Mở Quét QR, quét mã.</p>
                  <p>2. Kiểm tra tên &amp; số tiền, nhấn Tiếp tục.</p>
                  <p>3. Nhập đúng PIN.</p>
                </div>,
                <span key="e1">Trừ đúng 120.000đ, còn <Thi>380.000đ</Thi>, hiện biên lai và lưu lịch sử.</span>,
              ],
              [
                'TC02',
                'Thiếu tiền (biên thiếu 1đ). Số dư 119.999đ; mã QR 120.000đ.',
                <div className="ld-dong-buoc" key="s2">
                  <p>1. Quét mã QR 120.000đ.</p>
                  <p>2. Nhấn Tiếp tục để thanh toán.</p>
                </div>,
                <span key="e2">Chặn trước bước xác thực, báo <Thi>"Số dư không đủ"</Thi>, giữ nguyên 119.999đ.</span>,
              ],
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-24h1-test-case-tiep',
    ten: 'Đề 24h1 · II.2b: Test case thanh toán QR code (TC03–TC04)',
    nguon: 'Đề thi 24h1, câu II.2b · Bài 9 Kiểm thử',
    thi: ['24h1/II.2b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-tc">
        <BaiMau>
          <SoSanh
            cot={['Mã', 'Mục tiêu & đầu vào', 'Các bước thực hiện', 'Kết quả mong đợi']}
            hang={[
              [
                'TC03',
                'Mã QR sai chuẩn / hết hạn. Ảnh mã QR bị rách hoặc hết hiệu lực.',
                <div className="ld-dong-buoc" key="s3">
                  <p>1. Mở Quét QR.</p>
                  <p>2. Đưa camera vào mã QR lỗi.</p>
                </div>,
                'Báo "Mã QR không hợp lệ hoặc đã hết hạn", cho quét lại, không phát sinh giao dịch.',
              ],
              [
                'TC04',
                'Sai PIN trên thiết bị đã đăng ký. Số dư 500.000đ, mã QR 120.000đ.',
                <div className="ld-dong-buoc" key="s4">
                  <p>1. Quét mã, nhấn Tiếp tục.</p>
                  <p>2. Nhập sai PIN 3 lần liên tiếp.</p>
                </div>,
                <span key="e4">Ngay lần sai thứ ba, hệ thống hủy giao dịch, <Thi>giữ nguyên 500.000đ</Thi> và khóa tạm xác thực.</span>,
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> Kịch bản kiểm thử đặt cọc SCB (TC 6–7, COC) cũng thử biên thiếu đúng 1đ trong ví để chắc chắn số dư không âm (QĐ6).
          </div>
        </Buoc>
      </div>
    ),
  },
]
