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
      <text x="186" y="178" textAnchor="middle" fill="currentColor" fontSize="13">Một ngôn ngữ cho cả 5 thành viên</text>
    </g>}
    {b >= 3 && <g className="mh-buoc">
      <text x="186" y="222" textAnchor="middle" fontWeight="700">Use Case: khách làm gì</text>
      <text x="186" y="244" textAnchor="middle" fill="var(--mo)">Class/ERD: lưu gì · Sequence/State: chạy ra sao</text>
    </g>}
  </svg>
}

export function DungUseCaseSCB() {
  const b = useBuoc()
  const buocTen = ['1. Actor (danh từ)', '2. Use Case (động từ)', '3. Ranh giới và nối', '4. Include / Extend / Kế thừa']
  return <>
    <div className="mh-buoc-chu">
      {buocTen.map((t, i) => <span key={t} className={b === i + 1 ? 'mh-dang' : ''}>{t}</span>)}
    </div>
    <div className="so-do" tabIndex={0} role="region" aria-label="Dựng dần biểu đồ Use Case cho SCB theo 4 bước">
      <svg width="920" height="232" viewBox="0 0 920 232" fill="currentColor" fontSize="14" role="img" aria-label="Quy trình 4 bước vẽ Use Case Diagram cho SCB">
        <defs>
          <marker id="mh-open" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
            <path d="M1 1L11 6 1 11" fill="none" stroke="currentColor" strokeWidth="2"/>
          </marker>
          <marker id="mh-inh" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="13" refY="7" orient="auto">
            <path d="M1 1L13 7 1 13Z" fill="var(--giay)" stroke="currentColor" strokeWidth="2"/>
          </marker>
        </defs>

        {b >= 3 && <g className="mh-buoc">
          <rect x="204" y="4" width="512" height="224" rx="6" fill="none" stroke="var(--xanh)" strokeWidth="2" strokeDasharray="7 5"/>
          <text x="220" y="24" fontWeight="700" fill="var(--xanh)">Hệ thống đặt sân SCB</text>
        </g>}

        <g className="mh-buoc">
          <g transform="translate(56 16)">
            <circle cx="24" cy="9" r="8" fill="none" stroke="currentColor" strokeWidth="2.5"/>
            <path d="M24 17V34M8 25H40M24 34L10 48M24 34L38 48" fill="none" stroke="currentColor" strokeWidth="2.5"/>
            <text x="24" y="64" textAnchor="middle" fontWeight="700">Khách hàng</text>
          </g>
          <g transform="translate(56 144)">
            <circle cx="24" cy="9" r="8" fill="none" stroke="currentColor" strokeWidth="2.5"/>
            <path d="M24 17V34M8 25H40M24 34L10 48M24 34L38 48" fill="none" stroke="currentColor" strokeWidth="2.5"/>
            <text x="24" y="64" textAnchor="middle" fontWeight="700">Chủ sân</text>
          </g>
          <rect x="756" y="88" width="152" height="56" rx="6" fill="var(--nhat)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4"/>
          <text x="832" y="110" textAnchor="middle" fontSize="12" fill="var(--mo)">&lt;&lt;system&gt;&gt;</text>
          <text x="832" y="132" textAnchor="middle" fontWeight="700">Email Brevo</text>
        </g>

        {b >= 2 && <g className="mh-buoc">
          <ellipse cx="340" cy="58" rx="108" ry="22" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2"/>
          <text x="340" y="63" textAnchor="middle" fontWeight="600">Đặt sân và giữ chỗ</text>

          <ellipse cx="596" cy="58" rx="92" ry="22" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2"/>
          <text x="596" y="63" textAnchor="middle" fontWeight="600">Xem trước tiền</text>

          <ellipse cx="340" cy="120" rx="92" ry="22" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2"/>
          <text x="340" y="125" textAnchor="middle" fontWeight="600">Đặt cọc 30%</text>

          <ellipse cx="596" cy="120" rx="92" ry="22" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2"/>
          <text x="596" y="125" textAnchor="middle" fontWeight="600">Mở bài ghép đội</text>

          <ellipse cx="340" cy="188" rx="100" ry="22" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2"/>
          <text x="340" y="193" textAnchor="middle" fontWeight="600">Quản lý sân và giá</text>
        </g>}

        {b >= 3 && <g className="mh-buoc" stroke="currentColor" strokeWidth="2" fill="none">
          <line x1="112" y1="54" x2="232" y2="58"/>
          <line x1="112" y1="64" x2="248" y2="116"/>
          <line x1="112" y1="180" x2="240" y2="188"/>
          <path d="M432 136 Q596 176 756 120" stroke="var(--mo)"/>
        </g>}

        {b >= 4 && <g className="mh-buoc">
          <line x1="448" y1="58" x2="504" y2="58" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#mh-open)"/>
          <rect x="444" y="34" width="66" height="18" fill="var(--giay)"/>
          <text x="477" y="47" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--xanh)">&lt;&lt;include&gt;&gt;</text>

          <line x1="504" y1="120" x2="432" y2="120" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#mh-open)"/>
          <rect x="438" y="96" width="66" height="18" fill="var(--giay)"/>
          <text x="471" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--xanh)">&lt;&lt;extend&gt;&gt;</text>

          <line x1="80" y1="140" x2="80" y2="88" stroke="currentColor" strokeWidth="2" markerEnd="url(#mh-inh)"/>
          <text x="128" y="118" textAnchor="middle" fontSize="12" fill="var(--mo)">Kế thừa</text>
        </g>}
      </svg>
    </div>
  </>
}

export function DuongRayU014() {
  const b = useBuoc()
  const buocChinh = [
    { x: 24, so: '1', ten: 'Bấm đặt sân' },
    { x: 172, so: '2', ten: 'Dọn đơn cũ' },
    { x: 320, so: '3', ten: 'Kiểm khung giờ' },
    { x: 468, so: '4', ten: 'Tính tiền, giữ 10p' },
    { x: 616, so: '5', ten: 'Lưu đơn mới' },
    { x: 764, so: '6', ten: 'Trả mã và cọc' },
  ]
  return <div className="so-do" tabIndex={0} role="region" aria-label="Đường ray luồng chính 6 bước và 3 nhánh rẽ 3a 3b 3c của U014">
    <svg width="920" height="184" viewBox="0 0 920 184" fill="currentColor" fontSize="14" role="img" aria-label="Đường ray luồng chính và luồng thay thế U014">
      <line x1="84" y1="38" x2="824" y2="38" stroke="var(--xanh)" strokeWidth="4"/>
      {buocChinh.map((m, i) => (
        <g key={m.so}>
          <rect x={m.x} y="10" width="132" height="54" rx="8" fill={i === 2 ? 'var(--nhat)' : 'var(--giay)'} stroke="var(--xanh)" strokeWidth={i === 2 ? 3 : 2}/>
          <text x={m.x + 66} y="30" textAnchor="middle" fontWeight="700" fill="var(--xanh)">Bước {m.so}</text>
          <text x={m.x + 66} y="52" textAnchor="middle" fill="currentColor">{m.ten}</text>
        </g>
      ))}
      {b >= 2 && <g className="mh-buoc">
        <path d="M386 64 V94 H160 V114 M386 94 V114 M386 94 H648 V114" fill="none" stroke="var(--mo)" strokeWidth="2.5" strokeDasharray="6 4"/>
        <rect x="44" y="114" width="232" height="60" rx="6" fill="var(--nhat)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4"/>
        <text x="160" y="138" textAnchor="middle" fontWeight="700" fill="currentColor">3a. Khung giờ đã có đơn</text>
        <text x="160" y="160" textAnchor="middle" fill="var(--mo)">Từ chối, báo chọn giờ khác</text>

        <rect x="296" y="114" width="208" height="60" rx="6" fill="var(--nhat)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4"/>
        <text x="400" y="138" textAnchor="middle" fontWeight="700" fill="currentColor">3b. Đã qua giờ bắt đầu</text>
        <text x="400" y="160" textAnchor="middle" fill="var(--mo)">Từ chối, không tạo đơn</text>

        <rect x="524" y="114" width="248" height="60" rx="6" fill="var(--nhat)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4"/>
        <text x="648" y="138" textAnchor="middle" fontWeight="700" fill="currentColor">3c. Ngoài giờ mở cửa / sân ngưng</text>
        <text x="648" y="160" textAnchor="middle" fill="var(--mo)">Từ chối, giữ nguyên ví</text>
      </g>}
    </svg>
  </div>
}

export function BieuDoTuanTuSCB() {
  const b = useBuoc()
  const cot = [
    { x: 96, ten: 'Khách hàng' },
    { x: 320, ten: ':Web React' },
    { x: 560, ten: ':API Đặt cọc' },
    { x: 800, ten: ':Ví & DB' },
  ]
  return <div className="so-do" tabIndex={0} role="region" aria-label="Biểu đồ tuần tự đặt cọc 30% trên SCB">
    <svg width="920" height="252" viewBox="0 0 920 252" fill="currentColor" fontSize="13" role="img" aria-label="Sequence Diagram đặt cọc SCB">
      <defs>
        <marker id="seq-m" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0 0L10 5 0 10Z" fill="currentColor"/>
        </marker>
      </defs>
      {cot.map(c => <g key={c.ten}>
        <rect x={c.x - 68} y="4" width="136" height="34" rx="4" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2"/>
        <text x={c.x} y="26" textAnchor="middle" fontWeight="700">{c.ten}</text>
        <line x1={c.x} y1="38" x2={c.x} y2="246" stroke="var(--ke)" strokeWidth="2" strokeDasharray="6 4"/>
      </g>)}

      <line x1="96" y1="68" x2="320" y2="68" stroke="currentColor" strokeWidth="2" markerEnd="url(#seq-m)"/>
      <text x="208" y="61" textAnchor="middle">1. Bấm đặt cọc (maDon)</text>

      <line x1="320" y1="92" x2="560" y2="92" stroke="currentColor" strokeWidth="2" markerEnd="url(#seq-m)"/>
      <text x="440" y="85" textAnchor="middle">2. POST /bookings/deposit</text>

      <line x1="560" y1="116" x2="800" y2="116" stroke="currentColor" strokeWidth="2" markerEnd="url(#seq-m)"/>
      <text x="680" y="109" textAnchor="middle">3. kiemTraHanVaSoDu()</text>

      {b >= 2 && <g className="mh-buoc">
        <rect x="64" y="130" width="788" height="112" fill="none" stroke="var(--xanh)" strokeWidth="2"/>
        <rect x="64" y="130" width="44" height="20" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="1.5"/>
        <text x="86" y="145" textAnchor="middle" fill="var(--xanh)" fontWeight="700">alt</text>

        <text x="120" y="147" fontWeight="700" fill="var(--xanh)">[Số dư đủ và còn hạn]</text>
        <line x1="560" y1="168" x2="800" y2="168" stroke="currentColor" strokeWidth="2" markerEnd="url(#seq-m)"/>
        <text x="680" y="161" textAnchor="middle">4. Trừ ví, khóa khung giờ</text>
        <line x1="560" y1="186" x2="96" y2="186" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#seq-m)"/>
        <text x="328" y="180" textAnchor="middle">5. Trả kết quả Đã đặt cọc</text>

        <line x1="64" y1="198" x2="852" y2="198" stroke="var(--ke)" strokeDasharray="6 4"/>
        <text x="120" y="214" fontWeight="700" fill="var(--mo)">[Số dư không đủ]</text>
        <line x1="560" y1="232" x2="96" y2="232" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#seq-m)"/>
        <text x="328" y="226" textAnchor="middle">Báo lỗi thiếu tiền, không trừ ví</text>
      </g>}
    </svg>
  </div>
}
