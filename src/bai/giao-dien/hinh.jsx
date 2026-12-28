import { Buoc, DienThoai, useBuoc } from '../../khung'
import './hinh.css'

/* Slide 1: Minh họa tình huống mở bài SCB — khách bị bất ngờ vì giá nhảy từ 100K lên 130.000đ */
export function MoBaiSCB() {
  const buoc = useBuoc()
  return (
    <div className="gd-scb" aria-label="Tình huống đặt sân SCB: giá hiện khác nhau giữa hai bước">
      <div className="gd-scb-card">
        <div className="gd-scb-head">
          <span>1. Màn hình chọn khung giờ</span>
          <span className="gd-scb-chip">Sân Cầu Lông 1</span>
        </div>
        <div className="gd-scb-slots">
          <div className="gd-scb-slot"><strong>17:00</strong><span className="gd-scb-sub">100K</span></div>
          <div className="gd-scb-slot gd-scb-slot-on"><strong>18:00</strong><span className="gd-scb-sub">Đã chọn</span></div>
          <div className="gd-scb-slot gd-scb-slot-on"><strong>19:00</strong><span className="gd-scb-sub">Đã chọn</span></div>
        </div>
        <div className="gd-scb-sub">Khách thấy mỗi ô ghi 100K nên nhẩm trong đầu là 200.000đ.</div>
      </div>

      {buoc >= 2 && (
        <div className="gd-scb-card" style={{ marginTop: 10 }}>
          <div className="gd-scb-head">
            <span>2. Sang màn hình xác nhận</span>
            <span className="gd-scb-chip gd-scb-chip-loi">Tăng 60.000đ</span>
          </div>
          <div className="gd-scb-row"><span>18:00 – 19:00 (Cao điểm ×1,30)</span><strong>130.000 đ</strong></div>
          <div className="gd-scb-row"><span>19:00 – 20:00 (Cao điểm ×1,30)</span><strong>130.000 đ</strong></div>
          <div className="gd-scb-row"><strong>Tổng cộng</strong><strong>260.000 đ</strong></div>
        </div>
      )}
    </div>
  )
}

/* Cặp màn hình 1: Thân thiện với người dùng & Nhất quán (dựa trên SCB d15) */
export function CapThanThienNhatQuan() {
  return (
    <div className="gd-cap">
      <div className="gd-cot-dt">
        <span className="gd-nhan gd-nhan-do">Nên cải thiện (SCB thực tế)</span>
        <DienThoai>
          <div className="gd-scb">
            <div className="gd-scb-head">
              <span>Quản trị · Minh</span>
              <span className="gd-scb-sub">Admin</span>
            </div>
            <div className="gd-scb-menu">
              <div className="on"><span>Cấp tiền vào ví</span><span>→</span></div>
              <div><span>Danh mục ngày lễ</span><span>→</span></div>
              <div className="loi"><span>Health check</span><span className="gd-scb-chip gd-scb-chip-loi">Tiếng Anh</span></div>
            </div>
            <div className="gd-scb-card" style={{ marginTop: 8 }}>
              <div className="gd-scb-row"><span>Khách An · Ví</span><strong>386.000 đ</strong></div>
              <span className="gd-scb-btn">Submit 100.000 đ</span>
            </div>
          </div>
        </DienThoai>
        <p className="gd-giai-thich">Trộn chữ tiếng Anh kỹ thuật ("Health check", "Submit") giữa giao diện tiếng Việt.</p>
      </div>

      <Buoc n={2}>
        <div className="gd-cot-dt">
          <span className="gd-nhan gd-nhan-tot">Thiết kế tốt hơn</span>
          <DienThoai>
            <div className="gd-scb">
              <div className="gd-scb-head">
                <span>Quản trị · Minh</span>
                <span className="gd-scb-sub">Quản trị viên</span>
              </div>
              <div className="gd-scb-menu">
                <div className="on"><span>Cấp tiền vào ví</span><span>→</span></div>
                <div><span>Danh mục ngày lễ</span><span>→</span></div>
                <div><span>Tình trạng hệ thống</span><span className="gd-scb-chip">Tiếng Việt</span></div>
              </div>
              <div className="gd-scb-card" style={{ marginTop: 8 }}>
                <div className="gd-scb-row"><span>Khách An · Ví</span><strong>386.000 đ</strong></div>
                <span className="gd-scb-btn">Cấp 100.000 đ cho An</span>
              </div>
            </div>
          </DienThoai>
          <p className="gd-giai-thich">Đồng bộ tiếng Việt gần gũi với công việc của quản trị viên; nút hành động nêu rõ kết quả.</p>
        </div>
      </Buoc>
    </div>
  )
}

/* Cặp màn hình 2: Ít bất ngờ (dựa trên SCB d09 -> d10) */
export function CapItBatNgo() {
  return (
    <div className="gd-cap">
      <div className="gd-cot-dt">
        <span className="gd-nhan gd-nhan-do">Nên cải thiện (SCB d09 → d10)</span>
        <DienThoai>
          <div className="gd-scb">
            <div className="gd-scb-head">
              <span>Sân Cầu Lông 1 · T4, 9/12</span>
            </div>
            <div className="gd-scb-slots">
              <div className="gd-scb-slot"><strong>17:00</strong><span className="gd-scb-sub">100K</span></div>
              <div className="gd-scb-slot gd-scb-slot-on"><strong>18:00</strong><span className="gd-scb-sub">100K</span></div>
              <div className="gd-scb-slot gd-scb-slot-on"><strong>19:00</strong><span className="gd-scb-sub">100K</span></div>
            </div>
            <div className="gd-scb-card">
              <div className="gd-scb-row"><span>Tạm tính khi bấm Tiếp tục</span><strong style={{ color: '#b83b32' }}>260.000 đ?</strong></div>
              <div className="gd-scb-sub">Ô giờ chỉ ghi 100K nhưng tổng lại nhân hệ số 1,30 ở trang sau.</div>
            </div>
          </div>
        </DienThoai>
        <p className="gd-giai-thich">Giá hiển thị ở ô giờ không khớp tổng tiền, làm khách hụt hẫng khi sang bước xác nhận.</p>
      </div>

      <Buoc n={2}>
        <div className="gd-cot-dt">
          <span className="gd-nhan gd-nhan-tot">Thiết kế tốt hơn</span>
          <DienThoai>
            <div className="gd-scb">
              <div className="gd-scb-head">
                <span>Sân Cầu Lông 1 · T4, 9/12</span>
                <span className="gd-scb-chip">Cao điểm ×1,3</span>
              </div>
              <div className="gd-scb-slots">
                <div className="gd-scb-slot"><strong>17:00</strong><span className="gd-scb-sub">130K</span></div>
                <div className="gd-scb-slot gd-scb-slot-on"><strong>18:00</strong><span className="gd-scb-sub">130K</span></div>
                <div className="gd-scb-slot gd-scb-slot-on"><strong>19:00</strong><span className="gd-scb-sub">130K</span></div>
              </div>
              <div className="gd-scb-card">
                <div className="gd-scb-row"><span>18:00 – 20:00 (2 khung giờ)</span><strong>260.000 đ</strong></div>
                <div className="gd-scb-sub">Giá trên ô đã nhân sẵn hệ số cao điểm, khớp 100% trang sau.</div>
              </div>
            </div>
          </DienThoai>
          <p className="gd-giai-thich">Khách tính nhẩm được ngay 130K × 2 = 260.000đ, không bị bất ngờ ở bước cuối.</p>
        </div>
      </Buoc>
    </div>
  )
}

/* Cặp màn hình 3: Có thể khôi phục & Phòng lỗi (dựa trên SCB d13 và d11) */
export function CapKhoiPhucPhongLoi() {
  return (
    <div className="gd-cap">
      <div className="gd-cot-dt">
        <span className="gd-nhan gd-nhan-do">Nên cải thiện (SCB d13: trùng quy tắc)</span>
        <DienThoai>
          <div className="gd-scb">
            <div className="gd-scb-head">
              <span>Bảng giá và hệ số</span>
              <span className="gd-scb-chip gd-scb-chip-loi">+ Thêm quy tắc</span>
            </div>
            <div className="gd-scb-card">
              <div className="gd-scb-row"><span>Giờ cao điểm (17:00–21:00)</span><strong>×1,30</strong></div>
              <div className="gd-scb-row"><span style={{ color: '#b83b32' }}>Cuối tuần (T7, CN)</span><strong>×1,40</strong></div>
              <div className="gd-scb-row"><span style={{ color: '#b83b32' }}>Cuối tuần (T7, CN)</span><strong>×1,40</strong></div>
            </div>
            <div className="gd-scb-sub" style={{ marginTop: 8 }}>Hệ thống cho phép thêm hai quy tắc Cuối tuần giống hệt nhau mà không nhắc.</div>
          </div>
        </DienThoai>
        <p className="gd-giai-thich">Thiếu kiểm tra trùng lặp khi nhập liệu; chủ sân dễ lưu nhầm cấu hình sai.</p>
      </div>

      <Buoc n={2}>
        <div className="gd-cot-dt">
          <span className="gd-nhan gd-nhan-tot">Làm tốt (SCB d11: hủy sân an toàn)</span>
          <DienThoai>
            <div className="gd-scb">
              <div className="gd-scb-head">
                <span>Hủy đặt sân?</span>
                <span className="gd-scb-chip">Hoàn 80%</span>
              </div>
              <div className="gd-scb-sub">Còn 71 giờ đến giờ chơi</div>
              <div className="gd-scb-bar"><div className="gd-scb-bar-ok" /></div>
              <div className="gd-scb-row"><span>0g · 0%</span><span>12g · 50%</span><span>24g+ · 80%</span></div>
              <div className="gd-scb-card" style={{ marginTop: 6 }}>
                <div className="gd-scb-row"><span>Hoàn vào ví bạn</span><strong>62.400 đ</strong></div>
                <div className="gd-scb-row"><span>Chuyển chủ sân</span><span>15.600 đ</span></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                <span className="gd-scb-btn gd-scb-btn-phu">Giữ đơn</span>
                <span className="gd-scb-btn gd-scb-btn-do">Xác nhận hủy</span>
              </div>
            </div>
          </DienThoai>
          <p className="gd-giai-thich">Báo trước số tiền hoàn theo mốc 0/12/24 giờ và luôn đặt nút Giữ đơn để quay lại.</p>
        </div>
      </Buoc>
    </div>
  )
}

/* Cặp màn hình 4: Hướng dẫn người dùng & Đa dạng người dùng (dựa trên SCB d10 và d09) */
export function CapHuongDanDaDang() {
  return (
    <div className="gd-cap">
      <div className="gd-cot-dt">
        <span className="gd-nhan gd-nhan-do">Thiếu dẫn đường</span>
        <DienThoai>
          <div className="gd-scb">
            <div className="gd-scb-head"><span>Đặt sân</span></div>
            <div className="gd-scb-card">
              <div className="gd-scb-row"><span>Sân 1 · 18:00–20:00</span><strong>260.000 đ</strong></div>
              <div className="gd-scb-row"><span>Thanh toán</span><strong>78.000 đ</strong></div>
            </div>
            <div className="gd-scb-sub" style={{ marginTop: 8 }}>Không rõ đang ở bước mấy, cọc xong ví còn bao nhiêu, ô xám nghĩa là đã cọc hay đã qua giờ.</div>
            <span className="gd-scb-btn">Tiếp</span>
          </div>
        </DienThoai>
        <p className="gd-giai-thich">Người mới phải tự đoán tiến trình và ý nghĩa các con số trên màn hình.</p>
      </div>

      <Buoc n={2}>
        <div className="gd-cot-dt">
          <span className="gd-nhan gd-nhan-tot">Làm tốt (SCB d10 & d09)</span>
          <DienThoai>
            <div className="gd-scb">
              <div className="gd-scb-steps">
                <span className="on">1. Xác nhận</span>
                <span>2. Đặt cọc</span>
                <span>3. Xong</span>
              </div>
              <div className="gd-scb-card">
                <div className="gd-scb-row"><span>Tổng tiền (2 khung giờ)</span><strong>260.000 đ</strong></div>
                <div className="gd-scb-row"><span>Cọc ngay qua ví (30%)</span><strong>78.000 đ</strong></div>
                <div className="gd-scb-row"><span>Ví 386.000 đ → Còn lại</span><strong>308.000 đ</strong></div>
              </div>
              <div className="gd-scb-legend">
                <span><i className="gd-dot gd-dot-trong" />Trống</span>
                <span><i className="gd-dot gd-dot-chon" />Đang chọn</span>
                <span><i className="gd-dot gd-dot-giu" />Đang giữ</span>
                <span><i className="gd-dot gd-dot-coc" />Đã cọc</span>
              </div>
              <span className="gd-scb-btn">Xác nhận đặt sân &amp; cọc</span>
            </div>
          </DienThoai>
          <p className="gd-giai-thich">Có thanh bước, tách rõ tổng–cọc–số dư còn lại, và chú thích đầy đủ trạng thái khung giờ.</p>
        </div>
      </Buoc>
    </div>
  )
}

/* Slide 10: Giao diện web kết hợp nhiều kiểu tương tác */
export function FormTimSanWeb() {
  return (
    <div className="gd-web-form" aria-label="Form tìm sân SCB kết hợp nhiều kiểu tương tác">
      <div className="gd-web-hang">
        <div>
          <span className="gd-nhan-nho">Ô nhập văn bản (Form fill-in)</span>
          <div className="gd-o-nhap">Kỳ Hòa, Quận 10</div>
        </div>
        <div>
          <span className="gd-nhan-nho">Chọn danh sách (Menu)</span>
          <div className="gd-o-nhap">Cầu lông ▾</div>
        </div>
        <div>
          <span className="gd-nhan-nho">Chọn ngày (Calendar)</span>
          <div className="gd-o-nhap">T4, 9/12 ▾</div>
        </div>
        <div className="gd-nut-gia gd-nut-gia-chinh" style={{ padding: '8px 18px' }}>Tìm sân</div>
      </div>
      <div className="gd-nut-hang" style={{ marginTop: 2 }}>
        <span className="gd-nut-gia">● Sân trống 18:00–20:00 (Radio)</span>
        <span className="gd-nut-gia">☑ Có bãi giữ xe (Checkbox)</span>
        <span className="gd-nut-gia">Kéo bản đồ OpenStreetMap (Thao tác trực tiếp)</span>
      </div>
    </div>
  )
}

/* Slide 12: Biểu diễn số (Digital) và biểu diễn tương tự (Analog) */
export function BieuDienSoVaTuongTu() {
  const buoc = useBuoc()
  return (
    <svg className="gd-hinh-svg" viewBox="0 0 920 220" role="img" aria-label="So sánh biểu diễn số và biểu diễn tương tự">
      <g>
        <rect x="8" y="12" width="276" height="196" rx="14" fill="var(--card)" stroke="var(--edge)" strokeWidth="1.6" />
        <text x="28" y="46" fontSize="18" fontWeight="700" fill="currentColor">Biểu diễn số (Digital)</text>
        <rect x="28" y="68" width="236" height="58" rx="8" fill="var(--field)" stroke="var(--net)" />
        <text x="146" y="106" textAnchor="middle" fontSize="28" fontWeight="700" fill="var(--xanh)">62.400 đ</text>
        <text x="28" y="156" fontSize="15" fill="var(--ink-2)">Gọn, tốn ít diện tích.</text>
        <text x="28" y="180" fontSize="15" fill="var(--ink-2)">Đọc đúng giá trị tuyệt đối.</text>
      </g>

      {buoc >= 2 && (
        <g className="nut">
          <rect x="312" y="12" width="600" height="196" rx="14" fill="var(--card)" stroke="var(--xanh)" strokeWidth="1.8" />
          <text x="336" y="46" fontSize="18" fontWeight="700" fill="var(--xanh)">Biểu diễn tương tự (Analog): nhìn một giây là thấy mức độ</text>

          {/* Đồng hồ kim */}
          <circle cx="400" cy="124" r="44" fill="var(--field)" stroke="var(--net)" strokeWidth="2" />
          <line x1="400" y1="124" x2="426" y2="96" stroke="var(--xanh)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="400" cy="124" r="4" fill="var(--xanh)" />
          <text x="400" y="190" textAnchor="middle" fontSize="14" fill="var(--ink-2)">Đồng hồ kim</text>

          {/* Thanh ngang tỉ lệ */}
          <rect x="488" y="108" width="160" height="22" rx="6" fill="var(--field)" stroke="var(--net)" />
          <rect x="488" y="108" width="120" height="22" rx="6" fill="var(--xanh)" />
          <text x="568" y="96" textAnchor="middle" fontSize="14" fill="currentColor">Sức chứa: 75%</text>
          <text x="568" y="190" textAnchor="middle" fontSize="14" fill="var(--ink-2)">Thanh mức độ</text>

          {/* Thanh mốc hoàn cọc SCB */}
          <rect x="684" y="108" width="204" height="16" rx="8" fill="var(--field)" stroke="var(--net)" />
          <rect x="780" y="108" width="108" height="16" rx="8" fill="var(--xanh)" />
          <text x="688" y="146" fontSize="13" fill="var(--ink-2)">0g (0%)</text>
          <text x="760" y="146" fontSize="13" fill="var(--ink-2)">12g (50%)</text>
          <text x="836" y="146" fontSize="13" fontWeight="700" fill="var(--xanh)">24g+ (80%)</text>
          <text x="786" y="190" textAnchor="middle" fontSize="14" fill="var(--ink-2)">Mốc hoàn cọc SCB</text>
        </g>
      )}
    </svg>
  )
}

/* Slide 13: Chú thích màu sắc kèm chữ và hình dáng (SCB d09) */
export function ChuThichMauSCB() {
  return (
    <div className="gd-scb" aria-label="Chú thích trạng thái khung giờ kết hợp màu sắc, nét viền và chữ">
      <div className="gd-scb-head">
        <span>Khung giờ Sân Cầu Lông 1 · Kết hợp màu + nét viền + chữ</span>
        <span className="gd-scb-chip">Không chỉ dựa vào màu</span>
      </div>
      <div className="gd-scb-slots" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="gd-scb-slot"><strong>16:00</strong><span className="gd-scb-sub">Trống · 100K</span></div>
        <div className="gd-scb-slot gd-scb-slot-on"><strong>18:00</strong><span className="gd-scb-sub">✓ Đang chọn</span></div>
        <div className="gd-scb-slot" style={{ borderStyle: 'dashed' }}><strong>19:00</strong><span className="gd-scb-sub">⏳ Đang giữ</span></div>
        <div className="gd-scb-slot" style={{ background: '#e5e2d8', color: '#5d665f' }}><strong>20:00</strong><span className="gd-scb-sub">✕ Đã cọc</span></div>
      </div>
    </div>
  )
}

/* Slide 14: Viết lại thông báo lỗi tệ thành tốt */
export function VietLaiThongBaoLoi() {
  return (
    <div className="gd-loi-cap">
      <div className="gd-hop-loi gd-hop-loi-do">
        <strong style={{ color: 'var(--bad)' }}>Câu lỗi tệ (hướng hệ thống)</strong>
        <div className="gd-dialog-gia">
          <strong>Error #402: Insufficient wallet balance</strong>
          <p style={{ fontSize: 16, color: 'var(--ink-2)' }}>Transaction aborted. Invalid amount.</p>
          <div className="gd-nut-hang">
            <span className="gd-nut-gia">OK</span>
          </div>
        </div>
        <p style={{ fontSize: 17, color: 'var(--ink-2)' }}>
          Dùng mã lỗi kỹ thuật và tiếng Anh, giọng khô khan, không nói thiếu bao nhiêu tiền và không chỉ lối đi tiếp.
        </p>
      </div>

      <Buoc n={2}>
        <div className="gd-hop-loi gd-hop-loi-tot">
          <strong style={{ color: 'var(--xanh)' }}>Câu lỗi tốt (hướng người dùng)</strong>
          <div className="gd-dialog-gia">
            <strong>Số dư ví chưa đủ để đặt cọc</strong>
            <p style={{ fontSize: 16, color: 'var(--ink-2)' }}>
              Đơn này cần cọc 78.000 đ, ví của bạn hiện có 50.000 đ (thiếu 28.000 đ). Bạn có thể nạp thêm vào ví hoặc đổi sang đặt 1 khung giờ.
            </p>
            <div className="gd-nut-hang">
              <span className="gd-nut-gia gd-nut-gia-chinh">Nạp thêm vào ví</span>
              <span className="gd-nut-gia">Chọn lại khung giờ</span>
            </div>
          </div>
          <p style={{ fontSize: 17, color: 'var(--ink-2)' }}>
            Lịch sự, đúng ngữ cảnh, nêu rõ số tiền thiếu và đặt sẵn hai nút giải quyết ngay tại chỗ.
          </p>
        </div>
      </Buoc>
    </div>
  )
}

/* Slide 22: Wireframe dựng dần từng bước (SCB Xác nhận đặt sân & cọc) */
export function WireframeTungBuoc() {
  const buoc = useBuoc()
  return (
    <div className="gd-wf-bo-cuc">
      <div className="gd-wf-khung" aria-label="Wireframe màn hình Xác nhận đặt cọc dựng dần từng bước">
        <div className="gd-wf-bar">
          <span>← Quay lại</span>
          <span>Xác nhận đặt cọc</span>
          <span>Bước 1/2</span>
        </div>

        <div className="gd-wf-box">
          <strong>Thông tin sân</strong>
          <div style={{ fontSize: 13.5, color: 'var(--ink-2)' }}>Sân Cầu Lông 1 · T4, 9/12 · 18:00–20:00</div>
        </div>

        {buoc >= 2 && (
          <div className="gd-wf-box">
            <strong>Chi tiết tiền &amp; ví</strong>
            <div style={{ fontSize: 13.5, color: 'var(--ink-2)' }}>
              2 khung × 130.000đ = 260.000đ<br />
              Cọc 30%: 78.000đ · Ví còn lại: 308.000đ
            </div>
          </div>
        )}

        {buoc >= 3 && (
          <>
            <div className="gd-wf-box">
              <div style={{ fontSize: 13.5, color: 'var(--ink-2)' }}>⏱ Giữ chỗ còn: 09:42</div>
            </div>
            <div className="gd-wf-box gd-wf-box-chinh">Xác nhận đặt sân &amp; cọc 78.000đ</div>
          </>
        )}
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        <div className="gd-the">
          <strong><span className="gd-the-so">1</span>Đọc luồng chính của đặc tả Use Case</strong>
          <p>Liệt kê thông tin người dùng cần xem và nhập ở mỗi bước để gom thành 1 hoặc 2 màn hình gọn gàng.</p>
        </div>
        <Buoc n={2}>
          <div className="gd-the">
            <strong><span className="gd-the-so">2</span>Vẽ khung và sắp bố cục theo thứ tự đọc</strong>
            <p>Thanh điều hướng trên cùng, thông tin chính ở giữa, tiền cọc và số dư ví nằm ngay trên nút xác nhận.</p>
          </div>
        </Buoc>
        <Buoc n={3}>
          <div className="gd-the">
            <strong><span className="gd-the-so">3</span>Thêm phản hồi trạng thái và nút hành động chính</strong>
            <p>Đồng hồ đếm ngược 10 phút giúp khách biết thời hạn giữ chỗ; nút chính nằm cuối cùng, dễ bấm bằng ngón cái.</p>
          </div>
        </Buoc>
      </div>
    </div>
  )
}

/* Slide 23: Wireframe đã đánh số thành phần để đối chiếu bảng đặc tả */
export function WireframeDanhSo() {
  return (
    <div className="gd-wf-khung" aria-label="Wireframe đã đánh số thành phần từ 1 đến 5">
      <div className="gd-wf-bar">
        <span className="gd-wf-dong"><i className="gd-so-tron">1</i>← Quay lại</span>
        <span>Xác nhận cọc</span>
      </div>
      <div className="gd-wf-box">
        <div className="gd-wf-dong"><i className="gd-so-tron">2</i><strong>Sân 1 · 18:00–20:00</strong></div>
      </div>
      <div className="gd-wf-box">
        <div className="gd-wf-dong"><i className="gd-so-tron">3</i><span>Tổng 260K · Cọc 78K</span></div>
      </div>
      <div className="gd-wf-box">
        <div className="gd-wf-dong"><i className="gd-so-tron">4</i><span>Ví 386K → Còn 308K</span></div>
      </div>
      <div className="gd-wf-box gd-wf-box-chinh">
        <div className="gd-wf-dong" style={{ justifyContent: 'center' }}><i className="gd-so-tron">5</i><span>Xác nhận &amp; cọc</span></div>
      </div>
    </div>
  )
}

/* Slide 25: Vẽ phác màn hình chính ứng dụng nghe nhạc (không logo thật) cho câu 25h1-tn/II.1 */
export function PhacThaoNgheNhac() {
  return (
    <div className="gd-wf-khung" aria-label="Phác thảo màn hình chính ứng dụng nghe nhạc trên điện thoại">
      <div className="gd-wf-bar">
        <span className="gd-wf-dong"><i className="gd-so-tron">1</i>Chào buổi tối</span>
        <span>⚙ Cài đặt</span>
      </div>
      <div className="gd-wf-box">
        <div className="gd-wf-dong"><i className="gd-so-tron">2</i><span>🔍 Tìm bài hát, ca sĩ...</span></div>
      </div>
      <div className="gd-wf-box">
        <div className="gd-wf-dong"><i className="gd-so-tron">3</i><strong>Nghe gần đây</strong></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 6, fontSize: 13 }}>
          <div style={{ border: '1px solid var(--edge)', borderRadius: 6, padding: '4px 6px' }}>♪ Nhạc học bài</div>
          <div style={{ border: '1px solid var(--edge)', borderRadius: 6, padding: '4px 6px' }}>♪ Acoustic tối</div>
        </div>
      </div>
      <div className="gd-wf-box gd-wf-box-chinh" style={{ textAlign: 'left' }}>
        <div className="gd-wf-dong"><i className="gd-so-tron">4</i><span>Đang phát: Mưa tháng sáu · ⏸</span></div>
      </div>
      <div className="gd-wf-box" style={{ display: 'flex', justifyContent: 'space-around', fontSize: 13 }}>
        <span className="gd-wf-dong"><i className="gd-so-tron">5</i>Trang chủ</span>
        <span>Tìm kiếm</span>
        <span>Thư viện</span>
      </div>
    </div>
  )
}
