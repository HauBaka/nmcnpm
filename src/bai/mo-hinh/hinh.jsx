import { useBuoc } from '../../khung'
import './hinh.css'

export function MoBaiMoHinh() {
  const b = useBuoc()
  return <svg width="372" height="260" viewBox="0 0 372 260" fill="currentColor" fontSize="14" role="img" aria-label="Từ mô tả rời rạc sang bản vẽ chung">
    <rect x="4" y="8" width="168" height="64" rx="6" fill="var(--nhat)" stroke="var(--ke)" strokeWidth="2"/>
    <text x="88" y="32" textAnchor="middle" fontWeight="700" fill="var(--xanh)">Đăng (FE)</text>
    <text x="88" y="54" textAnchor="middle">Vẽ thiếu bước giữ chỗ</text>

    <rect x="200" y="8" width="168" height="64" rx="6" fill="var(--nhat)" stroke="var(--ke)" strokeWidth="2"/>
    <text x="284" y="32" textAnchor="middle" fontWeight="700" fill="var(--xanh)">Bảo (DB)</text>
    <text x="284" y="54" textAnchor="middle">Tạo bảng thiếu khung giờ</text>

    {b >= 2 && <g className="mh-buoc">
      <path d="M88 72 V104 H284 V72 M186 104 V132" fill="none" stroke="currentColor" strokeWidth="2"/>
      <rect x="44" y="132" width="284" height="58" rx="8" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2"/>
      <text x="186" y="158" textAnchor="middle" fill="var(--xanh)" fontWeight="700" fontSize="16">Bản vẽ UML và C4 chung</text>
      <text x="186" y="178" textAnchor="middle" fill="currentColor" fontSize="13.5">Một ngôn ngữ cho cả 5 thành viên</text>
    </g>}
    {b >= 3 && <g className="mh-buoc">
      <text x="186" y="222" textAnchor="middle" fontWeight="700">Use Case: khách làm gì</text>
      <text x="186" y="244" textAnchor="middle" fill="var(--mo)">Class/ERD: lưu gì · Sequence/State: chạy ra sao</text>
    </g>}
  </svg>
}

export function DungUseCaseSCB() {
  const b = useBuoc()
  const buocTen = [
    '1. Chốt ranh giới & tác nhân',
    '2. Xác định & đặc tả Use Case',
    '3. Dựng kịch bản & nối tác nhân',
    '4. Nối include / extend / kế thừa',
  ]
  return <>
    <div className="mh-buoc-chu">
      {buocTen.map((t, i) => <span key={t} className={b === i + 1 ? 'mh-dang' : ''}>{t}</span>)}
    </div>
    <div className="so-do" tabIndex={0} role="region" aria-label="Dựng dần biểu đồ Use Case cho SCB theo 4 bước">
      <svg width="920" height="264" viewBox="0 0 920 264" style={{'--rong-lon': '1140px'}} fill="currentColor" fontSize="15" role="img" aria-label="Quy trình 4 bước vẽ Use Case Diagram cho SCB">
        <defs>
          <marker id="mh-open" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
            <path d="M1 1L11 6 1 11" fill="none" stroke="currentColor" strokeWidth="2"/>
          </marker>
          <marker id="mh-inh" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="13" refY="7" orient="auto">
            <path d="M1 1L13 7 1 13Z" fill="var(--giay)" stroke="currentColor" strokeWidth="2"/>
          </marker>
        </defs>

        <g className="mh-buoc">
          <rect x="228" y="4" width="504" height="256" rx="6" fill="none" stroke="var(--xanh)" strokeWidth="2" strokeDasharray="7 5"/>
          <text x="244" y="26" fontWeight="700" fill="var(--xanh)">Hệ thống đặt sân SCB</text>

          <g transform="translate(24 90)">
            <circle cx="24" cy="9" r="8" fill="none" stroke="currentColor" strokeWidth="2.5"/>
            <path d="M24 17V34M8 25H40M24 34L10 48M24 34L38 48" fill="none" stroke="currentColor" strokeWidth="2.5"/>
            <text x="24" y="66" textAnchor="middle" fontWeight="700" fontSize="14">Người dùng</text>
            <text x="24" y="84" textAnchor="middle" fontSize="13.5" fill="var(--mo)">đã đăng nhập</text>
          </g>

          <g transform="translate(132 16)">
            <circle cx="24" cy="9" r="8" fill="none" stroke="currentColor" strokeWidth="2.5"/>
            <path d="M24 17V34M8 25H40M24 34L10 48M24 34L38 48" fill="none" stroke="currentColor" strokeWidth="2.5"/>
            <text x="24" y="66" textAnchor="middle" fontWeight="700" fontSize="14">Khách hàng</text>
          </g>

          <g transform="translate(132 168)">
            <circle cx="24" cy="9" r="8" fill="none" stroke="currentColor" strokeWidth="2.5"/>
            <path d="M24 17V34M8 25H40M24 34L10 48M24 34L38 48" fill="none" stroke="currentColor" strokeWidth="2.5"/>
            <text x="24" y="66" textAnchor="middle" fontWeight="700" fontSize="14">Chủ sân</text>
          </g>

          <rect x="756" y="108" width="156" height="60" rx="6" fill="var(--nhat)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4"/>
          <text x="834" y="132" textAnchor="middle" fontSize="14" fill="var(--mo)">&lt;&lt;system&gt;&gt;</text>
          <text x="834" y="154" textAnchor="middle" fontWeight="700">Email Brevo</text>
        </g>

        {b >= 2 && <g className="mh-buoc">
          <ellipse cx="348" cy="68" rx="100" ry="24" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2"/>
          <text x="348" y="73" textAnchor="middle" fontWeight="600">Đặt sân và giữ chỗ</text>

          <ellipse cx="628" cy="68" rx="88" ry="24" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2"/>
          <text x="628" y="73" textAnchor="middle" fontWeight="600">Xem trước tiền</text>

          <ellipse cx="348" cy="144" rx="92" ry="24" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2"/>
          <text x="348" y="149" textAnchor="middle" fontWeight="600">Đặt cọc 30%</text>

          <ellipse cx="628" cy="144" rx="92" ry="24" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2"/>
          <text x="628" y="149" textAnchor="middle" fontWeight="600">Mở bài ghép đội</text>

          <ellipse cx="348" cy="220" rx="104" ry="24" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2"/>
          <text x="348" y="225" textAnchor="middle" fontWeight="600">Quản lý sân và giá</text>
        </g>}

        {b >= 3 && <g className="mh-buoc" stroke="currentColor" strokeWidth="2" fill="none">
          <line x1="184" y1="52" x2="248" y2="68"/>
          <line x1="184" y1="64" x2="256" y2="140"/>
          <line x1="184" y1="204" x2="244" y2="220"/>
          <path d="M432 160 Q596 204 756 144" stroke="var(--mo)"/>
        </g>}

        {b >= 4 && <g className="mh-buoc">
          <line x1="448" y1="68" x2="540" y2="68" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#mh-open)"/>
          <text x="494" y="58" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--xanh)">&lt;&lt;include&gt;&gt;</text>

          <line x1="536" y1="144" x2="440" y2="144" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#mh-open)"/>
          <text x="488" y="134" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--xanh)">&lt;&lt;extend&gt;&gt;</text>

          <line x1="128" y1="56" x2="74" y2="108" stroke="currentColor" strokeWidth="2" markerEnd="url(#mh-inh)"/>
          <line x1="128" y1="192" x2="76" y2="132" stroke="currentColor" strokeWidth="2" markerEnd="url(#mh-inh)"/>
        </g>}
      </svg>
    </div>
  </>
}

export function DuongRayU014() {
  const b = useBuoc()
  const buocChinh = [
    { x: 8, so: '1', ten: 'Bấm đặt sân' },
    { x: 160, so: '2', ten: 'Dọn đơn cũ' },
    { x: 312, so: '3', ten: 'Kiểm khung giờ' },
    { x: 464, so: '4', ten: 'Tính tiền, hạn' },
    { x: 616, so: '5', ten: 'Lưu đơn mới' },
    { x: 768, so: '6', ten: 'Trả mã và cọc' },
  ]
  return <div className="so-do" tabIndex={0} role="region" aria-label="Đường ray luồng chính 6 bước và 3 nhánh rẽ 3a 3b 3c của U014">
    <svg width="920" height="204" viewBox="0 0 920 204" style={{'--rong-lon': '1140px'}} fill="currentColor" fontSize="15" role="img" aria-label="Đường ray luồng chính và luồng thay thế U014">
      <line x1="76" y1="42" x2="836" y2="42" stroke="var(--xanh)" strokeWidth="4"/>
      {buocChinh.map((m, i) => (
        <g key={m.so}>
          <rect x={m.x} y="12" width="140" height="60" rx="8" fill={i === 2 ? 'var(--nhat)' : 'var(--giay)'} stroke="var(--xanh)" strokeWidth={i === 2 ? 3 : 2}/>
          <text x={m.x + 70} y="34" textAnchor="middle" fontWeight="700" fill="var(--xanh)">Bước {m.so}</text>
          <text x={m.x + 70} y="58" textAnchor="middle" fill="currentColor">{m.ten}</text>
        </g>
      ))}
      {b >= 2 && <g className="mh-buoc">
        <path d="M382 72 V104 H144 V128 M382 104 V128 M382 104 H768 V128" fill="none" stroke="var(--mo)" strokeWidth="2.5" strokeDasharray="6 4"/>
        <rect x="12" y="128" width="264" height="66" rx="6" fill="var(--nhat)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4"/>
        <text x="144" y="154" textAnchor="middle" fontWeight="700" fill="currentColor">3a. Khung giờ đã có đơn</text>
        <text x="144" y="178" textAnchor="middle" fill="var(--mo)">Từ chối, báo chọn giờ khác</text>

        <rect x="296" y="128" width="284" height="66" rx="6" fill="var(--nhat)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4"/>
        <text x="438" y="154" textAnchor="middle" fontWeight="700" fill="currentColor">3b. Đã qua giờ bắt đầu</text>
        <text x="438" y="178" textAnchor="middle" fill="var(--mo)">Từ chối, không tạo đơn</text>

        <rect x="600" y="128" width="308" height="66" rx="6" fill="var(--nhat)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4"/>
        <text x="754" y="154" textAnchor="middle" fontWeight="700" fill="currentColor">3c. Ngoài giờ mở cửa / sân ngưng</text>
        <text x="754" y="178" textAnchor="middle" fill="var(--mo)">Từ chối, giữ nguyên ví</text>
      </g>}
    </svg>
  </div>
}

export function BieuDoTuanTuSCB() {
  const b = useBuoc()
  const cot = [
    { x: 80, ten: 'Khách hàng' },
    { x: 268, ten: ':Web React' },
    { x: 472, ten: ':API Đặt cọc' },
    { x: 700, ten: ':Ví & DB' },
    { x: 884, ten: ':Brevo' },
  ]
  return <div className="so-do" tabIndex={0} role="region" aria-label="Biểu đồ tuần tự đặt cọc 30% trên SCB">
    <svg width="960" height="278" viewBox="0 0 960 278" style={{'--rong-lon': '1040px'}} fill="currentColor" fontSize="14.5" role="img" aria-label="Sequence Diagram đặt cọc SCB">
      <defs>
        <marker id="seq-m" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0 0L10 5 0 10Z" fill="currentColor"/>
        </marker>
      </defs>
      {cot.map(c => <g key={c.ten}>
        <rect x={c.x - 68} y="4" width="136" height="34" rx="4" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2"/>
        <text x={c.x} y="26" textAnchor="middle" fontWeight="700">{c.ten}</text>
        <line x1={c.x} y1="38" x2={c.x} y2="274" stroke="var(--ke)" strokeWidth="2" strokeDasharray="6 4"/>
      </g>)}

      <line x1="80" y1="62" x2="268" y2="62" stroke="currentColor" strokeWidth="2" markerEnd="url(#seq-m)"/>
      <text x="174" y="55" textAnchor="middle">1. Bấm đặt cọc (maDon)</text>

      <line x1="268" y1="86" x2="472" y2="86" stroke="currentColor" strokeWidth="2" markerEnd="url(#seq-m)"/>
      <text x="370" y="79" textAnchor="middle">2. POST /bookings/deposit</text>

      <line x1="472" y1="110" x2="700" y2="110" stroke="currentColor" strokeWidth="2" markerEnd="url(#seq-m)"/>
      <text x="586" y="103" textAnchor="middle">3. Kiểm quyền, trạng thái, hạn, số dư</text>

      {b >= 2 && <g className="mh-buoc">
        <rect x="40" y="122" width="888" height="150" fill="none" stroke="var(--xanh)" strokeWidth="2"/>
        <rect x="40" y="122" width="46" height="20" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="1.5"/>
        <text x="63" y="137" textAnchor="middle" fill="var(--xanh)" fontWeight="700">alt</text>

        <text x="98" y="138" fontWeight="700" fill="var(--xanh)">[Hợp lệ, còn hạn và đủ số dư]</text>
        <line x1="472" y1="162" x2="700" y2="162" stroke="currentColor" strokeWidth="2" markerEnd="url(#seq-m)"/>
        <text x="586" y="155" textAnchor="middle">4. Trừ ví khách, cộng ví HT, ghi GD, đổi TT</text>

        <line x1="472" y1="186" x2="884" y2="186" stroke="currentColor" strokeWidth="2" markerEnd="url(#seq-m)"/>
        <text x="792" y="179" textAnchor="middle">5. Gửi email xác nhận</text>

        <line x1="472" y1="210" x2="80" y2="210" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#seq-m)"/>
        <text x="276" y="203" textAnchor="middle">6. Trả kết quả Đã đặt cọc</text>

        <line x1="40" y1="220" x2="928" y2="220" stroke="var(--ke)" strokeDasharray="6 4"/>
        <text x="98" y="236" fontWeight="700" fill="var(--mo)">[Hết hạn giữ chỗ hoặc không đủ số dư]</text>
        <line x1="472" y1="264" x2="80" y2="264" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#seq-m)"/>
        <text x="276" y="257" textAnchor="middle">Báo lỗi tương ứng, không trừ ví</text>
      </g>}
    </svg>
  </div>
}
