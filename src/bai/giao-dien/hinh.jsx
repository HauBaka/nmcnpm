import { Buoc, DienThoai, useBuoc } from '../../khung'
import './hinh.css'

export function MoBaiSCB() {
  const buoc = useBuoc()
  return (
    <div className="gd-scb" aria-label="SCB giải thích hệ số giá ở bước xác nhận">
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
        <div className="gd-scb-row"><span>18:00 – 20:00</span><strong>260.000 đ</strong></div>
        <span className="gd-scb-btn">Tiếp tục →</span>
      </div>

      {buoc >= 2 && (
        <div className="gd-scb-card" style={{ marginTop: 10 }}>
          <div className="gd-scb-head">
            <span>2. Sang màn hình xác nhận</span>
            <span className="gd-scb-chip">Cao điểm ×1,3</span>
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
              <div className="gd-scb-row"><span>Khách B · Ví</span><strong>200.000 đ</strong></div>
              <span className="gd-scb-btn">Cấp 100.000 đ cho B</span>
            </div>
          </div>
        </DienThoai>
        <p className="gd-giai-thich">“Health check” buộc người quản trị phải dịch tên mục.</p>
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
                <div><span>Kiểm tra tình trạng hệ thống</span><span>→</span></div>
              </div>
              <div className="gd-scb-card" style={{ marginTop: 8 }}>
                <div className="gd-scb-row"><span>Khách B · Ví</span><strong>200.000 đ</strong></div>
                <span className="gd-scb-btn">Cấp 100.000 đ cho B</span>
              </div>
            </div>
          </DienThoai>
          <p className="gd-giai-thich">Tên mới nói rõ việc cần làm. Nút cấp tiền vẫn giữ nguyên.</p>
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
              <div className="gd-scb-slot gd-scb-slot-on"><strong>18:00</strong><span className="gd-scb-sub">Đã chọn</span></div>
              <div className="gd-scb-slot gd-scb-slot-on"><strong>19:00</strong><span className="gd-scb-sub">Đã chọn</span></div>
            </div>
            <div className="gd-scb-card">
              <div className="gd-scb-row"><span>18:00 – 20:00</span><strong>260.000 đ</strong></div>
              <span className="gd-scb-btn">Tiếp tục →</span>
            </div>
          </div>
        </DienThoai>
        <p className="gd-giai-thich">Khách chưa biết vì sao tổng tiền cao hơn 60.000đ.</p>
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
                <span className="gd-scb-btn">Tiếp tục →</span>
              </div>
            </div>
          </DienThoai>
          <p className="gd-giai-thich">Mỗi giờ ghi 130K nên khách tự kiểm tra được tổng tiền.</p>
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
        <p className="gd-giai-thich">Để phòng lỗi, hãy cảnh báo khi chủ sân nhập trùng quy tắc.</p>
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
          <p className="gd-giai-thich">Nút Giữ đơn giúp khách dừng lại trước khi hủy.</p>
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
        <span className="gd-nhan gd-nhan-do">Ví dụ giả định thiếu hướng dẫn</span>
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
          <p className="gd-giai-thich">Khách biết mình đang ở đâu và sẽ còn bao nhiêu tiền.</p>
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
    <svg className="gd-hinh-svg" viewBox="0 0 1080 232" role="img" aria-label="So sánh số tiền hoàn với tỷ lệ hoàn cọc theo thời gian">
      <rect x="4" y="4" width="384" height="224" rx="12" fill="var(--card)" stroke="var(--edge)" />
      <g textAnchor="middle" fill="currentColor" fontSize="20">
        <text x="196" y="40" fontWeight="600">Biểu diễn số (Digital)</text>
        <text x="196" y="112" fontSize="40" fill="var(--xanh)">62.400đ</text>
        <text x="196" y="144" fill="var(--ink-2)">80% của 78.000đ</text>
        <text x="196" y="180">Con số chiếm ít chỗ và cho biết</text>
        <text x="196" y="208">chính xác số tiền được hoàn.</text>
      </g>
      {buoc >= 2 && (
        <g fill="currentColor" fontSize="20">
          <rect x="408" y="4" width="668" height="224" rx="12" fill="var(--card)" stroke="var(--xanh)" />
          <text x="436" y="40" fontWeight="600">Biểu diễn tương tự (Analog) theo thời gian trước giờ chơi</text>
          {[['Dưới 12 giờ', 0], ['Từ 12 đến dưới 24 giờ', 50], ['Từ 24 giờ trở lên', 80]].map(([moc, tiLe], i) => (
            <g key={moc} transform={`translate(436 ${60 + i * 32})`}>
              <text y="16">{moc}</text>
              <rect x="248" width="280" height="16" rx="4" fill="var(--field)" stroke="var(--net)" />
              <rect x="248" width={2.8 * tiLe} height="16" rx="4" fill="var(--xanh)" />
              <text x="544" y="16">{tiLe}%</text>
            </g>
          ))}
          <text x="436" y="180">Độ dài các thanh giúp ta nhìn nhanh mức hoàn cọc,</text>
          <text x="436" y="208">so sánh các mức và nhận ra giá trị bất thường.</text>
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
              Bạn cần cọc 78.000đ. Ví còn 50.000đ, thiếu 28.000đ. Bạn có thể chọn lại khung giờ hoặc liên hệ quản trị viên để được cấp thêm tiền.
            </p>
            <div className="gd-nut-hang">
              <span className="gd-nut-gia gd-nut-gia-chinh">Chọn lại khung giờ</span>
            </div>
          </div>
          <p style={{ fontSize: 17, color: 'var(--ink-2)' }}>
            Khách biết mình thiếu bao nhiêu và có thể chọn lại giờ ngay.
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
          <span>Bước 1/3</span>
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
        <span>1/3 · Xác nhận</span>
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

function SoDo({ ten, ma, cao, children }) {
  return (
    <svg className="gd-hinh-svg" viewBox={`0 0 1080 ${cao}`} role="img" aria-label={ten}
      style={{ '--gd-dau': `url(#gd-${ma})` }}>
      <defs>
        <marker id={`gd-${ma}`} markerWidth="12" markerHeight="12" refX="10" refY="6"
          orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0 0 L12 6 L0 12 Z" fill="var(--xanh)" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

function Hop({ x, y, w, ten, phu }) {
  return (
    <g transform={`translate(${x} ${y})`} textAnchor="middle" fill="currentColor">
      <rect width={w} height="76" rx="12" fill="var(--card)" stroke="var(--edge)" strokeWidth="2" />
      <text x={w / 2} y={phu ? 32 : 44} fontSize="21" fontWeight="600">{ten}</text>
      {phu && <text x={w / 2} y="60" fontSize="18" fill="var(--ink-2)">{phu}</text>}
    </g>
  )
}

function MuiTen({ d, x, y, children }) {
  return (
    <g fill="var(--xanh)">
      <path d={d} fill="none" stroke="var(--xanh)" strokeWidth="2.4" markerEnd="var(--gd-dau)" />
      {children && <text x={x} y={y} textAnchor="middle" fontSize="18">{children}</text>}
    </g>
  )
}

export function SoDoMVC() {
  const buoc = useBuoc()
  return (
    <SoDo ma="mvc" ten="Các thao tác đặt sân trong mô hình MVC" cao={252}>
      <Hop x={4} y={16} w={180} ten="Người dùng" phu="Bấm chọn giờ" />
      <MuiTen d="M184 56 H316" x={248} y={40}>Thao tác</MuiTen>
      <Hop x={320} y={16} w={248} ten="Controller" phu="Xử lý thao tác" />
      {buoc >= 2 && <>
        <MuiTen d="M568 56 H792" x={680} y={40}>Yêu cầu hiển thị</MuiTen>
        <Hop x={796} y={16} w={280} ten="View" phu="Lưới giờ hoặc danh sách" />
        <Hop x={532} y={172} w={296} ten="Model" phu="Lịch sân và đơn đặt" />
        <MuiTen d="M444 92 V196 Q444 212 460 212 H528" x={336} y={156}>Cập nhật dữ liệu</MuiTen>
      </>}
      {buoc >= 3 && <MuiTen d="M936 92 V196 Q936 212 920 212 H832" x={816} y={140}>Truy vấn trạng thái</MuiTen>}
    </SoDo>
  )
}

export function VongLapUI() {
  const buoc = useBuoc()
  return (
    <SoDo ma="lap" ten="Người dùng thử bản mẫu và nhóm điều chỉnh đến khi đạt yêu cầu" cao={220}>
      <Hop x={4} y={56} w={216} ten="1. Phân tích" phu="Nhu cầu người dùng" />
      <MuiTen d="M220 96 H284" />
      <Hop x={288} y={56} w={244} ten="2. Dựng bản mẫu" phu="Bản giấy rồi bản động" />
      {buoc >= 2 && <>
        <MuiTen d="M532 96 H596" />
        <Hop x={600} y={56} w={228} ten="3. Đánh giá" phu="Người dùng thử" />
      </>}
      {buoc >= 3 && <>
        <MuiTen d="M712 56 V44 Q712 36 704 36 H420 Q408 36 408 48 V52" x={560} y={24}>Sửa bản mẫu</MuiTen>
        <MuiTen d="M712 132 V168 Q712 180 700 180 H124 Q112 180 112 168 V136" x={412} y={208}>Phân tích lại nhu cầu</MuiTen>
        <MuiTen d="M828 96 H912" x={868} y={80}>Đạt</MuiTen>
        <Hop x={916} y={56} w={160} ten="Cài đặt UI" />
      </>}
    </SoDo>
  )
}

export function CayTacVu() {
  const buoc = useBuoc()
  const buocDat = [
    ['Tìm cơ sở', 'Lọc theo quận, môn'],
    ['Chọn giờ', 'Xem giờ trống và giá'],
    ['Xem tiền cọc', 'Đối chiếu số dư ví'],
    ['Xác nhận', 'Khóa lịch sân'],
  ]
  return (
    <SoDo ma="hta" ten="Bốn tác vụ khi đặt sân cầu lông" cao={212}>
      <Hop x={388} y={4} w={304} ten="Đặt sân cầu lông (SCB)" />
      {buoc >= 2 && <>
        <path d="M540 80 V104 M144 104 H936" fill="none" stroke="var(--xanh)" strokeWidth="2.4" />
        {buocDat.map(([ten, phu], i) => (
          <g key={ten} transform={`translate(${i * 272} 0)`}>
            <MuiTen d={['M144 104 Q132 104 132 116 V128', 'M132 104 V128', 'M132 104 V128', 'M120 104 Q132 104 132 116 V128'][i]} />
            <Hop x={4} y={132} w={256} ten={`${i + 1}. ${ten}`} phu={phu} />
          </g>
        ))}
      </>}
    </SoDo>
  )
}
