import { Buoc, Thi, SoSanh, SoDo, DienThoai } from '../../khung'

export const de22h3aSlides = [
  {
    id: 'de-22h3a-mo',
    ten: 'Đề 22h3-a · Crypto Trading System (CTS): giao dịch token và atomic swap',
    nguon: 'Đề thi HK3 2021-2022, CLC tiếng Anh (22h3-a · 10/08/2022)',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống & từ khóa</span>
            <p>
              CTS cho phép xem thông tin tiền mã hoá và <u>mua, bán, swap NFT/token</u> trên Web hoặc Mobile. <u>Khách</u> xem thị trường, tìm token theo ký hiệu. <u>Người dùng</u> đăng nhập, <u>kết nối ví (MetaMask, WalletConnect)</u> trước khi giao dịch, xem phân tích và thống kê. <u>Quản trị viên</u> xác minh <u>KYC</u>, quản lý người dùng và xem thống kê.
            </p>
            <p>
              Luồng Swap: chọn <u>From + số lượng</u>, chọn <u>To</u> → kiểm tra <u>số dư ≥ lượng swap + phí</u> → hiện <u>Minimum received, Price impact, LP Fee (0,30%)</u> → chuyển sang <u>ví đã kết nối để ký</u>.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Đề gốc bằng tiếng Anh; bài mẫu bên dưới trình bày bằng tiếng Việt kèm đúng thuật ngữ tiếng Anh trong đề để bạn dùng được cho cả lớp thường và lớp CLC.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-gon ld-bang-mo">
            <SoSanh
              cot={['Phần I · Lý thuyết (3 điểm)', 'Ôn ở bài nào?']}
              hang={[
                ['I.1 · 5 nguyên tắc Agile & khi nào áp dụng', 'Bài 10 · Phương pháp linh hoạt'],
                ['I.2 · Hỗ trợ Scrum làm việc từ xa & trở ngại', 'Bài 10 · Phương pháp linh hoạt'],
                ['Phần III · Đóng góp, effort, khó khăn (>100 từ)', 'Xem phần Tự đánh giá cuối bài này'],
              ]}
            />
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-22h3a-use-case',
    ten: 'Đề 22h3-a · II.1: Sơ đồ Use Case có tác nhân phụ Ví tiền mã hóa',
    nguon: 'Đề thi 22h3-a, câu II.1 (2 điểm) · Bài 5 Mô hình hoá',
    thi: ['22h3-a/II.1'],
    buoc: 3,
    noiDung: (
      <>
        <p className="ld-ghi-chu">
          Cách nghĩ: <Thi>Người dùng</Thi> kế thừa <Thi>Khách</Thi>; mọi giao dịch Mua/Bán/Swap đều phải <Thi>«include» Kết nối ví</Thi> và tương tác với tác nhân phụ <Thi>Ví tiền mã hóa</Thi> (MetaMask, WalletConnect) ở bên phải.
        </p>

        <SoDo
          ten="Sơ đồ Use Case gợi ý cho Crypto Trading System (CTS)"
          w={960}
          h={384}
          vung={[{ x: 196, y: 8, w: 540, h: 368, ten: 'Crypto Trading System (CTS)' }]}
          nut={{
            kh: { x: 16, y: 12, w: 112, h: 108, loai: 'nguoi', ten: 'Khách' },
            nd: { x: 16, y: 140, w: 112, h: 112, loai: 'nguoi', ten: 'Người dùng' },
            ad: { x: 16, y: 268, w: 112, h: 112, loai: 'nguoi', ten: 'Quản trị viên' },
            tt: { x: 224, y: 36, w: 220, h: 56, loai: 'usecase', ten: 'Xem thị trường & tìm token' },
            dn: { x: 492, y: 36, w: 216, h: 52, loai: 'usecase', ten: 'Đăng nhập / Đăng ký' },
            gd: { x: 224, y: 132, w: 220, h: 56, loai: 'usecase', ten: 'Mua, Bán & Swap token', b: 2 },
            vi: { x: 492, y: 132, w: 216, h: 56, loai: 'usecase', ten: 'Kết nối ví', b: 2 },
            tk: { x: 224, y: 216, w: 220, h: 56, loai: 'usecase', ten: 'Xem phân tích & thống kê', b: 2 },
            kyc: { x: 224, y: 296, w: 248, h: 56, loai: 'usecase', ten: 'Xác minh KYC & quản lý user', b: 2 },
            mm: { x: 772, y: 124, w: 172, h: 80, loai: 'ngoai', ten: 'Ví tiền mã hóa', phu: 'MetaMask / WC', b: 2 },
          }}
          noi={[
            { tu: 'nd', den: 'kh', kieu: 'keThua', tuCanh: 'tren', denCanh: 'duoi' },
            { tu: 'kh', den: 'tt', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'kh', den: 'dn', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'duoi', qua: [[172, 108], [600, 108]], b: 1 },
            { tu: 'nd', den: 'gd', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'nd', den: 'tk', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'gd', den: 'vi', kieu: 'phuThuoc', nhan: '«include»', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'vi', den: 'mm', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'ad', den: 'kyc', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
          ]}
        />

        <Buoc n={3}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên tác nhân phụ Ví tiền mã hóa (MetaMask/WalletConnect) hoặc vẽ ngược mũi tên «include» từ Kết nối ví về Swap.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Sơ đồ SCB tách tác nhân ngoài (Brevo, OpenStreetMap) sang bên phải để rõ ranh giới hệ thống.
            </div>
          </div>
        </Buoc>
      </>
    ),
  },
  {
    id: 'de-22h3a-dac-ta',
    ten: 'Đề 22h3-a · II.2: Đặc tả Use Case "Swap hai loại token (Atomic Swap)"',
    nguon: 'Đề thi 22h3-a, câu II.2 (2 điểm) · Mẫu đặc tả bài 4 & 5',
    thi: ['22h3-a/II.2'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon">
        <p className="ld-ghi-chu">
          Từ khóa quan trọng của đề là <strong>atomic transaction</strong> (giao dịch nguyên tử): hoặc đổi cả hai token thành công, hoặc hoàn tác toàn bộ, không bao giờ trừ From mà mất To.
        </p>

        <SoSanh
          cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
          hang={[
            ['Tên UC & Tác nhân', 'Swap token nguyên tử · Tác nhân chính: Người dùng · Tác nhân phụ: Ví tiền mã hóa (MetaMask/WalletConnect).'],
            ['Điều kiện trước', 'Người dùng đã đăng nhập CTS và đã kết nối ví tiền mã hóa hợp lệ.'],
            [
              'Luồng chính',
              <span key="main">
                1. Người dùng nhấn "Swap", chọn token <strong>From</strong>, nhập số lượng và chọn token <strong>To</strong>. 2. Hệ thống kiểm tra <Thi>số dư ví ≥ số lượng swap + phí ước tính</Thi>. 3. Hệ thống tính và hiển thị số <strong>To</strong> ước tính, <Thi>Minimum received, Price impact và Liquidity Provider Fee (0,30%)</Thi>. 4. Người dùng kiểm tra và nhấn "Swap". 5. Hệ thống chuyển sang ví đã kết nối để người dùng ký giao dịch. 6. Ký và khớp lệnh thành công, hệ thống hiển thị thông báo giao dịch cùng <Thi>số dư From và To mới</Thi>.
              </span>,
            ],
            {
              b: 2,
              o: [
                'Luồng ngoại lệ',
                <span key="alt">
                  1a. Chưa kết nối ví: nhắc người dùng chạy UC "Kết nối ví" trước. 2a. Số dư không đủ trả lượng swap + phí: vô hiệu hóa nút Swap và báo thiếu số dư. 5a. Người dùng từ chối ký trên ví: hủy lệnh, số dư giữ nguyên. 6a. Giá trượt thấp hơn Minimum received hoặc lỗi mạng: <Thi>giao dịch hoàn tác nguyên tử</Thi>, không trừ token From.
                </span>,
              ],
            },
            {
              b: 2,
              o: [
                'Điều kiện sau',
                'Token From giảm và token To tăng trong cùng một giao dịch nguyên tử; lịch sử swap được lưu lại.',
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> U016 Đặt cọc của SCB khóa ví và trừ tiền trong một giao dịch nguyên tử để không xảy ra cảnh trừ ví mà đơn vẫn chưa cọc.
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-22h3a-giao-dien',
    ten: 'Đề 22h3-a · II.3: Giao diện di động CTS cho chức năng Swap token',
    nguon: 'Đề thi 22h3-a, câu II.3 (2 điểm) · Bài 8 Giao diện người dùng',
    thi: ['22h3-a/II.3'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-dt-wrap" aria-label="Bản phác màn hình di động CTS Swap token">
          <DienThoai>
            <div className="ld-dt-dau">
              <span>← Swap Token</span>
              <span>0x7a...4F2</span>
            </div>
            <div style={{ display: 'grid', gap: 7, marginTop: 8 }}>
              <div className="ld-o-nhap">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <strong>From: ETH [▼]</strong>
                  <span>Số dư: 1,50</span>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>0,50</div>
              </div>
              <div style={{ textAlign: 'center', fontSize: 13, color: 'var(--ink-2)' }}>↓ Đổi sang ↓</div>
              <div className="ld-o-nhap">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <strong>To: USDT [▼]</strong>
                  <span>Số dư: 240,00</span>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>≈ 1.495,50</div>
              </div>
              <div className="ld-dt-so-du" style={{ margin: 0, fontSize: 13 }}>
                <div>Tỉ giá: 1 ETH = 3.000 USDT</div>
                <div>Minimum received: 1.488,00 USDT</div>
                <div>Price impact: 0,12% · LP Fee: 0,30%</div>
              </div>
              <div className="ld-hang-nut" style={{ justifyContent: 'center' }}>
                <span className="ld-nut-gia chinh">Swap (Ký qua ví)</span>
              </div>
            </div>
          </DienThoai>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Chi tiết bắt buộc phải có trên hình vẽ</h3>
              <p>
                <strong>1. Trạng thái ví:</strong> hiện địa chỉ ví rút gọn (hoặc nút Kết nối ví) trên góc phải cùng số dư hiện có của từng token.
              </p>
              <p>
                <strong>2. Hai khối From / To:</strong> chọn loại token, nhập số lượng From, tự động hiện số lượng To ước tính theo tỉ giá.
              </p>
              <p>
                <strong>3. Khung minh bạch phí:</strong> hiển thị đủ <Thi>Minimum received, Price impact và Liquidity Provider Fee (0,30%)</Thi> ngay phía trên nút Swap.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên hiển thị số dư hiện tại của ví hoặc thiếu 3 thông số Minimum received, Price impact, LP Fee (0,30%) mà đề đã nhắc đích danh.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Màn hình xác nhận đặt sân P05 của SCB cũng liệt kê rõ đơn giá, hệ số giờ cao điểm và tiền cọc 30% ngay trên nút xác nhận.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
]
