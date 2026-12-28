import { Buoc, Thi, BaiMau, SoSanh, SoDo, DienThoai } from '../../khung'

export const de22h3aSlides = [
  {
    id: 'de-22h3a-mo',
    ten: 'Đề 22h3-a · Crypto Trading System (CTS): đề tiếng Anh về atomic swap',
    nguon: 'Đề thi HK3 2021-2022, CLC tiếng Anh (22h3-a · 10/08/2022)',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống &amp; từ khóa</span>
            <p>
              CTS cho phép xem thông tin tiền mã hoá và <u>buy, sell, swap NFT/token</u> trên Web hoặc Mobile. <u>Guest</u> xem thị trường, tìm token theo ký hiệu. <u>User</u> đăng nhập, <u>connect wallet (MetaMask, WalletConnect)</u> trước khi giao dịch, xem phân tích và thống kê. <u>Admin</u> xác minh <u>KYC</u>, quản lý user và xem thống kê.
            </p>
            <p>
              Luồng Swap: chọn <u>From + amount</u>, chọn <u>To</u> → kiểm tra <u>balance ≥ amount + fee</u> → hiện <u>Minimum received, Price impact, LP Fee (0.30%)</u> → chuyển sang ví để ký.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Đề thi tiếng Anh nên sơ đồ, đặc tả và giao diện mẫu dưới đây viết bằng tiếng Anh kèm 1 dòng tiếng Việt giải thích.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-mo">
            <SoSanh
              cot={['Phần I · Lý thuyết (3 điểm)', 'Ôn ở bài nào?']}
              hang={[
                ['I.1 · 5 nguyên tắc Agile & khi nào áp dụng', 'Bài 10 · Phương pháp linh hoạt'],
                ['I.2 · Scrum làm việc từ xa & trở ngại', 'Bài 10 · Phương pháp linh hoạt'],
                ['Phần III · Đóng góp, effort, khó khăn (>100 từ)', 'Phần Tự đánh giá cuối bài này'],
              ]}
            />
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-22h3a-use-case',
    ten: 'Đề 22h3-a · II.1: Khi nào cần kết nối ví?',
    nguon: 'Đề thi 22h3-a, câu II.1 (2 điểm) · Bài 5 Mô hình hoá',
    thi: ['22h3-a/II.1'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Swap Tokens «include» Check wallet connection. Nếu ví chưa kết nối, người dùng chọn Connect wallet rồi mới tiếp tục.
        </p>

        <BaiMau>
          <SoDo
            ten="Use Case Diagram for Crypto Trading System (CTS)"
            w={1040}
            h={464}
            vung={[{ x: 172, y: 12, w: 636, h: 440, ten: 'Crypto Trading System (CTS)' }]}
            nut={{
              kh: { x: 16, y: 20, w: 120, h: 112, loai: 'nguoi', ten: 'Guest' },
              nd: { x: 16, y: 180, w: 120, h: 112, loai: 'nguoi', ten: 'User' },
              ad: { x: 16, y: 340, w: 120, h: 112, loai: 'nguoi', ten: 'Admin' },
              tt: { x: 204, y: 44, w: 268, h: 64, loai: 'usecase', ten: 'View market &\nsearch token' },
              dn: { x: 204, y: 112, w: 268, h: 60, loai: 'usecase', ten: 'Log in / Register' },
              gd: { x: 204, y: 192, w: 268, h: 68, loai: 'usecase', ten: 'Buy, Sell &\nSwap Tokens', b: 2 },
              tk: { x: 204, y: 276, w: 268, h: 64, loai: 'usecase', ten: 'View analytics\n& statistics', b: 2 },
              kyc: { x: 204, y: 344, w: 576, h: 96, loai: 'usecase', ten: 'Verify KYC and manage users\nView user and token ownership statistics', b: 2 },
              vi: { x: 592, y: 188, w: 204, h: 76, loai: 'usecase', ten: 'Check wallet\nconnection', b: 2 },
              mm: { x: 844, y: 184, w: 180, h: 80, loai: 'ngoai', ten: 'Crypto Wallet', phu: 'MetaMask / WC', b: 2 },
            }}
            noi={[
              { tu: 'nd', den: 'kh', kieu: 'keThua', tuCanh: 'tren', denCanh: 'duoi' },
              { tu: 'kh', den: 'tt', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
              { tu: 'kh', den: 'dn', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
              { tu: 'nd', den: 'gd', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
              { tu: 'nd', den: 'tk', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
              { tu: 'gd', den: 'vi', kieu: 'phuThuoc', nhan: '«include»', tuCanh: 'phai', denCanh: 'trai', b: 2 },
              { tu: 'vi', den: 'mm', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
              { tu: 'ad', den: 'kyc', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-22h3a-use-case-luu-y',
    ten: 'Đề 22h3-a · II.1: Lỗi hay mất điểm khi vẽ Use Case CTS',
    nguon: 'Đề thi 22h3-a, câu II.1 (2 điểm) · Bài 5 Mô hình hoá',
    thi: ['22h3-a/II.1'],
    buoc: 1,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-loi">
          Mũi tên <Thi>«include»</Thi> đi từ Buy, Sell &amp; Swap Tokens đến Check wallet connection. Nối bước kiểm tra với Crypto Wallet ở ngoài hệ thống.
        </div>
        <div className="ld-scb">
          <strong>SCB cũng gặp chuyện này:</strong> Sơ đồ SCB đặt các dịch vụ ngoài (Brevo, OpenStreetMap) sang bên phải để rõ ranh giới hệ thống.
        </div>
      </div>
    ),
  },
  {
    id: 'de-22h3a-dac-ta',
    ten: 'Đề 22h3-a · II.2: Use Case Specification "Swap Tokens" (Main Flow)',
    nguon: 'Đề thi 22h3-a, câu II.2 (2 điểm) · Mẫu đặc tả bài 4 & 5',
    thi: ['22h3-a/II.2'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Từ khóa trọng tâm là atomic transaction: đổi cả hai token thành công hoặc hoàn tác toàn bộ, không trừ From mà mất To.
        </p>

        <BaiMau>
          <SoSanh
            cot={['Field', 'Specification']}
            hang={[
              ['Use Case & Actors', 'Swap Tokens (atomic) · Primary actor: User · Secondary actor: Crypto Wallet.'],
              ['Preconditions', 'The user is logged into CTS.'],
              [
                'Main Flow',
                <div className="ld-dong-buoc" key="main">
                  <p>1. CTS checks the wallet connection. The user selects both tokens and enters the amount.</p>
                  <p>2. System verifies <Thi>wallet balance ≥ swap amount + estimated fee</Thi>.</p>
                  <p>3. CTS shows the estimated output, <Thi>Minimum received, Price impact and LP Fee (0.30%)</Thi>.</p>
                  <p>4. The user reviews the quote and taps Swap.</p>
                  <p>5. System redirects to the connected wallet for transaction signing.</p>
                  <p>6. Once confirmed, system notifies the user and shows updated From and To balances.</p>
                </div>,
              ],
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-22h3a-dac-ta-ngoai-le',
    ten: 'Đề 22h3-a · II.2: Alternative Flows & Postconditions of "Swap Tokens"',
    nguon: 'Đề thi 22h3-a, câu II.2 (2 điểm) · Mẫu đặc tả bài 4 & 5',
    thi: ['22h3-a/II.2'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <BaiMau>
          <SoSanh
            cot={['Field', 'Specification']}
            hang={[
              [
                'Alternative / Exception Flows',
                <div className="ld-dong-buoc" key="alt">
                  <p>1a. If no wallet is connected, CTS prompts the user to select Connect wallet before continuing.</p>
                  <p>2a. Insufficient balance: disable "Swap" button and show insufficient balance error.</p>
                  <p>5a. User rejects signature in wallet: cancel swap; balances remain unchanged.</p>
                  <p>6a. If the output falls below Minimum received, the swap <Thi>reverts</Thi>. Neither token changes hands.</p>
                  <p>6b. If the connection is lost, show <Thi>Pending</Thi> and check the transaction status before retrying.</p>
                </div>,
              ],
              [
                'Postconditions',
                'On success, From token decreases and To token increases atomically; swap record is saved in history.',
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-scb">
            <strong>SCB cũng gặp chuyện này:</strong> U016 Đặt cọc của SCB khóa ví và trừ tiền trong một giao dịch nguyên tử để không xảy ra cảnh trừ ví mà đơn chưa cọc.
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-22h3a-giao-dien',
    ten: 'Đề 22h3-a · II.3: Mobile UI Screen for CTS Token Swap',
    nguon: 'Đề thi 22h3-a, câu II.3 (2 điểm) · Bài 8 Giao diện người dùng',
    thi: ['22h3-a/II.3'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <BaiMau>
          <div className="ld-dt-wrap" aria-label="CTS Mobile UI wireframe for swapping tokens">
            <DienThoai>
              <div className="ld-dt-dau">
                <span>← Swap Token</span>
                <span>0x7a...4F2</span>
              </div>
              <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
                <div className="ld-o-nhap">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                    <strong>From: ETH [▼]</strong>
                    <span>Balance: 1.50</span>
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 700, marginTop: 2 }}>0.50</div>
                </div>
                <div style={{ textAlign: 'center', fontSize: 14, color: 'var(--ink-2)' }}>↓ Swap to ↓</div>
                <div className="ld-o-nhap">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                    <strong>To: USDT [▼]</strong>
                    <span>Balance: 240.00</span>
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 700, marginTop: 2 }}>≈ 1,495.50</div>
                </div>
                <div className="ld-dt-so-du" style={{ margin: 0, fontSize: 14 }}>
                  <div>Rate: 1 ETH = 3,000 USDT</div>
                  <div>Minimum received: 1,488.00 USDT</div>
                  <div>Price impact: 0.12% · LP Fee: 0.30%</div>
                </div>
                <div className="ld-hang-nut" style={{ justifyContent: 'center' }}>
                  <span className="ld-nut-gia chinh">Swap (Sign in Wallet)</span>
                </div>
              </div>
            </DienThoai>
          </div>
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Giải thích ngắn (những chỗ bắt buộc có trên hình)</h3>
              <p>
                Hiện địa chỉ ví và số dư từng token, hai khối From/To và khung 3 thông số <Thi>Minimum received, Price impact, LP Fee (0.30%)</Thi> ngay phía trên nút Swap.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên hiển thị số dư ví hiện tại hoặc thiếu 3 thông số phí mà đề đã nêu đích danh.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Màn xác nhận đặt sân P05 của SCB cũng liệt kê rõ đơn giá, hệ số giờ cao điểm và tiền cọc 30% ngay trên nút xác nhận.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
]
