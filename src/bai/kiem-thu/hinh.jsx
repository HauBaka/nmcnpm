import { useBuoc } from '../../khung'

const xanh = 'var(--xanh)', nen = 'var(--giay)', the = 'var(--card)', vien = 'var(--edge)', mo = 'var(--ink-2)', loi = 'var(--bad)'

export function Luong({ ds, thuTu = true }) {
  const b = useBuoc()
  return <div className="kt-luong">
    {ds.map(([ten, vd], i) => (
      <div key={i} className="kt-luong-muc" style={{ visibility: i < b ? 'visible' : 'hidden' }}>
        {thuTu && i > 0 && <span className="kt-luong-mui" aria-hidden="true">→</span>}
        <div className="kt-the">
          <strong>{ten}</strong>
          <div>{vd}</div>
        </div>
      </div>
    ))}
  </div>
}

function Ve({ ten, w = 1000, h, rong, cao = 360, children }) {
  return <div className="so-do" tabIndex={0} role="region" aria-label={ten}>
    <svg
      role="img"
      aria-label={ten}
      viewBox={`0 0 ${w} ${h}`}
      style={{ width: rong || '100%', maxHeight: cao, height: 'auto' }}
      fill="currentColor"
      fontSize="19"
      textAnchor="middle"
    >
      {children}
    </svg>
  </div>
}

export function MoHinhIO() {
  const b = useBuoc()
  return <Ve ten="Mô hình đầu vào và đầu ra khi kiểm thử đặt cọc SCB" w={1000} h={280} cao={220}>
    <defs>
      <marker id="kt-m-xanh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
      <marker id="kt-m-loi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={loi}/>
      </marker>
    </defs>

    <g transform="translate(24 72)">
      <rect width="224" height="136" rx="12" fill={the} stroke={xanh} strokeWidth="2.5"/>
      <text x="112" y="42" fontWeight="600">Đầu vào (Ie)</text>
      <text x="112" y="76" fontSize="17" fill={mo}>Ví có 500.000đ</text>
      <text x="112" y="108" fontSize="17" fill={mo}>Bấm cọc 2 lần</text>
    </g>

    {b >= 2 && <>
      <path d="M248 140H336" fill="none" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-m-xanh)"/>
      <g transform="translate(344 72)">
        <rect width="240" height="136" rx="12" fill="var(--nen-nut)" stroke={xanh} strokeWidth="2.5"/>
        <text x="120" y="48" fontWeight="600">Hệ thống SCB</text>
        <text x="120" y="84" fontSize="17" fill={mo}>Đơn 130.000đ</text>
        <text x="120" y="112" fontSize="17" fill={mo}>Cọc 30% = 39.000đ</text>
      </g>
    </>}

    {b >= 3 && <>
      <path d="M584 116H644Q656 116 656 104V76Q656 64 668 64H704" fill="none" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-m-xanh)"/>
      <g transform="translate(712 16)">
        <rect width="264" height="96" rx="12" fill={the} stroke={xanh} strokeWidth="2.5"/>
        <text x="132" y="38" fontWeight="600" fill={xanh}>Đạt yêu cầu (Validation)</text>
        <text x="132" y="72" fontSize="17" fill={mo}>Ví còn 461.000đ (trừ 1 lần)</text>
      </g>
    </>}

    {b >= 4 && <>
      <path d="M584 164H644Q656 164 656 176V204Q656 216 668 216H704" fill="none" stroke={loi} strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#kt-m-loi)"/>
      <g transform="translate(712 168)">
        <rect width="264" height="96" rx="12" fill={the} stroke={loi} strokeWidth="2.5" strokeDasharray="6 4"/>
        <text x="132" y="38" fontWeight="600" fill={loi}>Lộ lỗi (Defect · Oe)</text>
        <text x="132" y="72" fontSize="17" fill={mo}>Ví còn 422.000đ (trừ 2 lần)</text>
      </g>
    </>}
  </Ve>
}

export function ThanhTra() {
  const b = useBuoc()
  return <Ve ten="So sánh thanh tra tĩnh và kiểm thử động" w={1000} h={284}>
    <g transform="translate(16 12)">
      <rect width="464" height="260" rx="14" fill={the} stroke={xanh} strokeWidth="2.5"/>
      <text x="232" y="42" fontWeight="600" fill={xanh}>Thanh tra tĩnh (Inspection)</text>
      <text x="232" y="72" fontSize="17" fill={mo}>Không cần chạy chương trình</text>
      <rect x="28" y="96" width="408" height="84" rx="10" fill={nen} stroke={vien} strokeWidth="1.5"/>
      <text x="232" y="130" fontSize="18" fontFamily="monospace">if (soDu &gt; tienCoc) choCoc()</text>
      <text x="232" y="162" fontSize="16" fill={loi} fontWeight="600">Đọc mã thấy ngay lỗi thiếu dấu = dù đăng nhập đang hỏng</text>
      <text x="232" y="220" fontSize="17" fill={mo}>Rà yêu cầu, UML, kiến trúc, lược đồ dữ liệu, mã nguồn</text>
    </g>

    {b >= 2 && <g transform="translate(520 12)">
      <rect width="464" height="260" rx="14" fill={the} stroke={vien} strokeWidth="2.5"/>
      <text x="232" y="42" fontWeight="600">Kiểm thử động (Dynamic testing)</text>
      <text x="232" y="72" fontSize="17" fill={mo}>Chạy bản mẫu hoặc hệ thống với dữ liệu thử</text>
      <rect x="28" y="96" width="164" height="84" rx="10" fill={nen} stroke={vien} strokeWidth="1.5"/>
      <text x="110" y="132" fontSize="17" fontWeight="600">Đầu vào</text>
      <text x="110" y="162" fontSize="16" fill={mo}>Ví 39.000đ</text>
      <path d="M196 138H256" stroke={xanh} strokeWidth="2.5"/>
      <path d="M248 131L260 138L248 145Z" fill={xanh}/>
      <rect x="264" y="96" width="172" height="84" rx="10" fill={nen} stroke={vien} strokeWidth="1.5"/>
      <text x="350" y="132" fontSize="17" fontWeight="600">Quan sát</text>
      <text x="350" y="162" fontSize="16" fill={mo}>Số dư &amp; tốc độ</text>
      <text x="232" y="220" fontSize="17" fill={mo}>Kiểm chứng hành vi thật và thời gian phản hồi</text>
    </g>}
  </Ve>
}

export function TrangThaiTram() {
  const b = useBuoc()
  return <Ve ten="Sơ đồ trạng thái trạm thời tiết WeatherStation" w={1000} h={308} cao={216}>
    <defs>
      <marker id="kt-tt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
    </defs>

    <g transform="translate(28 112)">
      <rect width="192" height="72" rx="14" fill="var(--nen-nut)" stroke={xanh} strokeWidth="3"/>
      <text x="96" y="34" fontWeight="600">Đang chạy</text>
      <text x="96" y="58" fontSize="15" fill={mo}>Running</text>
    </g>

    {b >= 2 && <>
      <path d="M104 112V48Q104 36 116 36H340" fill="none" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-tt)"/>
      <rect x="148" y="16" width="112" height="28" rx="6" fill={nen}/>
      <text x="204" y="36" fontSize="16" fill={xanh}>clock</text>
      <g transform="translate(348 12)">
        <rect width="208" height="68" rx="14" fill={the} stroke={xanh} strokeWidth="2"/>
        <text x="104" y="32" fontWeight="600">Thu thập</text>
        <text x="104" y="56" fontSize="15" fill={mo}>Collecting</text>
      </g>
      <path d="M348 64H160Q148 64 148 76V104" fill="none" stroke={xanh} strokeWidth="2.5" strokeDasharray="5 4" markerEnd="url(#kt-tt)"/>
      <rect x="172" y="68" width="152" height="28" rx="6" fill={nen}/>
      <text x="248" y="88" fontSize="15" fill={mo}>collection done</text>
    </>}

    {b >= 3 && <>
      <path d="M220 148H380" fill="none" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-tt)"/>
      <rect x="232" y="116" width="144" height="26" rx="6" fill={nen}/>
      <text x="304" y="135" fontSize="16" fontWeight="600" fill={xanh}>reportWeather()</text>
      <g transform="translate(388 112)">
        <rect width="208" height="72" rx="14" fill={the} stroke={xanh} strokeWidth="2.5"/>
        <text x="104" y="34" fontWeight="600">Tổng hợp</text>
        <text x="104" y="58" fontSize="15" fill={mo}>Summarizing</text>
      </g>
    </>}

    {b >= 4 && <>
      <path d="M596 148H756" fill="none" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-tt)"/>
      <rect x="608" y="114" width="144" height="28" rx="6" fill={nen}/>
      <text x="680" y="134" fontSize="15" fill={mo}>summary done</text>
      <g transform="translate(764 112)">
        <rect width="208" height="72" rx="14" fill={the} stroke={xanh} strokeWidth="2.5"/>
        <text x="104" y="34" fontWeight="600">Truyền tin</text>
        <text x="104" y="58" fontSize="15" fill={mo}>Transmitting</text>
      </g>
      <path d="M868 184V256Q868 268 856 268H136Q124 268 124 256V192" fill="none" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-tt)"/>
      <rect x="404" y="252" width="192" height="30" rx="6" fill={nen}/>
      <text x="500" y="274" fontSize="16" fill={xanh}>transmission done</text>
    </>}
  </Ve>
}

export function PhanVungDiem() {
  const b = useBuoc()
  return <Ve ten="Phân vùng tương đương cho bài tập generate_grading" w={1000} h={288} cao={228}>
    <text x="128" y="48" fontWeight="600" textAnchor="start">Điểm thi (0–75)</text>
    <rect x="336" y="20" width="116" height="44" rx="8" fill={the} stroke={loi} strokeWidth="2" strokeDasharray="5 4"/>
    <text x="394" y="49" fontSize="17" fill={loi}>&lt; 0 → FM</text>
    <rect x="464" y="20" width="320" height="44" rx="8" fill="var(--nen-nut)" stroke={xanh} strokeWidth="2.5"/>
    <text x="624" y="49" fontSize="17" fontWeight="600">Hợp lệ: 0 đến 75</text>
    <rect x="796" y="20" width="144" height="44" rx="8" fill={the} stroke={loi} strokeWidth="2" strokeDasharray="5 4"/>
    <text x="868" y="49" fontSize="17" fill={loi}>&gt; 75 → FM</text>

    {b >= 2 && <>
      <text x="128" y="120" fontWeight="600" textAnchor="start">Bài tập (0–25)</text>
      <rect x="336" y="92" width="116" height="44" rx="8" fill={the} stroke={loi} strokeWidth="2" strokeDasharray="5 4"/>
      <text x="394" y="121" fontSize="17" fill={loi}>&lt; 0 → FM</text>
      <rect x="464" y="92" width="320" height="44" rx="8" fill="var(--nen-nut)" stroke={xanh} strokeWidth="2.5"/>
      <text x="624" y="121" fontSize="17" fontWeight="600">Hợp lệ: 0 đến 25</text>
      <rect x="796" y="92" width="144" height="44" rx="8" fill={the} stroke={loi} strokeWidth="2" strokeDasharray="5 4"/>
      <text x="868" y="121" fontSize="17" fill={loi}>&gt; 25 → FM</text>
    </>}

    {b >= 3 && <>
      <path d="M624 140V176" stroke={xanh} strokeWidth="2.5"/>
      <path d="M617 170L624 182L631 170Z" fill={xanh}/>
      <text x="128" y="220" fontWeight="600" textAnchor="start">Tổng hợp lệ</text>
      {[
        { x: 336, w: 148, nhan: 'D · 0–29', mau: vien },
        { x: 488, w: 148, nhan: 'C · 30–49', mau: vien },
        { x: 640, w: 148, nhan: 'B · 50–69', mau: vien },
        { x: 792, w: 148, nhan: 'A · 70–100', mau: xanh },
      ].map((o) => (
        <g key={o.nhan}>
          <rect x={o.x} y="188" width={o.w} height="52" rx="8" fill={o.mau === xanh ? 'var(--nen-nut)' : the} stroke={o.mau} strokeWidth="2.5"/>
          <text x={o.x + o.w / 2} y="221" fontSize="18" fontWeight="600">{o.nhan}</text>
        </g>
      ))}
      <text x="486" y="268" fontSize="15" fill={mo}>29 | 30</text>
      <text x="638" y="268" fontSize="15" fill={mo}>49 | 50</text>
      <text x="790" y="268" fontSize="15" fill={mo}>69 | 70</text>
    </>}
  </Ve>
}

export function HaiDongThoiGian() {
  const b = useBuoc()
  return <Ve ten="Hai lượt cọc cùng đọc số dư cũ trên hai dòng thời gian" w={1000} h={320} cao={248}>
    <text x="20" y="54" fontWeight="600" textAnchor="start" fill={xanh}>Lượt cọc 1</text>
    <path d="M152 48H952" stroke={xanh} strokeWidth="3"/>
    <path d="M944 41L956 48L944 55Z" fill={xanh}/>

    <text x="20" y="138" fontWeight="600" textAnchor="start" fill={loi}>Lượt cọc 2</text>
    <path d="M152 132H952" stroke={loi} strokeWidth="3"/>
    <path d="M944 125L956 132L944 139Z" fill={loi}/>

    <g transform="translate(200 20)">
      <rect width="208" height="56" rx="10" fill={the} stroke={xanh} strokeWidth="2"/>
      <text x="104" y="34" fontSize="17">Đọc ví: 500.000đ</text>
    </g>

    {b >= 2 && <g transform="translate(268 104)">
      <rect width="208" height="56" rx="10" fill={the} stroke={loi} strokeWidth="2"/>
      <text x="104" y="34" fontSize="17">Cũng đọc: 500.000đ</text>
    </g>}

    {b >= 3 && <>
      <g transform="translate(524 20)">
        <rect width="212" height="56" rx="10" fill="var(--nen-nut)" stroke={xanh} strokeWidth="2"/>
        <text x="106" y="34" fontSize="17">Ghi lại: 461.000đ</text>
      </g>
      <g transform="translate(656 104)">
        <rect width="240" height="56" rx="10" fill={the} stroke={loi} strokeWidth="2.5" strokeDasharray="6 4"/>
        <text x="120" y="34" fontSize="17" fill={loi} fontWeight="600">Ghi đè: 461.000đ (lỗi!)</text>
      </g>
    </>}

    <g transform="translate(24 196)">
      <rect width="296" height="108" rx="12" fill={the} stroke={vien} strokeWidth="2"/>
      <text x="148" y="34" fontSize="18" fontWeight="600" fill={xanh}>Dùng sai giao diện</text>
      <text x="148" y="66" fontSize="16" fill={mo}>Đơn đảo thứ tự mã ví</text>
      <text x="148" y="90" fontSize="16" fill={mo}>và số tiền cần trừ.</text>
    </g>
    <g transform="translate(352 196)">
      <rect width="296" height="108" rx="12" fill={the} stroke={vien} strokeWidth="2"/>
      <text x="148" y="34" fontSize="18" fontWeight="600" fill={xanh}>Hiểu sai giao diện</text>
      <text x="148" y="66" fontSize="16" fill={mo}>Đơn tưởng gửi yêu cầu là</text>
      <text x="148" y="90" fontSize="16" fill={mo}>ví đã trừ tiền xong.</text>
    </g>
    <g transform="translate(680 196)">
      <rect width="296" height="108" rx="12" fill={the} stroke={loi} strokeWidth="2"/>
      <text x="148" y="34" fontSize="18" fontWeight="600" fill={loi}>Sai thời điểm (ở trên)</text>
      <text x="148" y="66" fontSize="16" fill={mo}>Hai lượt chạy song song</text>
      <text x="148" y="90" fontSize="16" fill={mo}>cùng đọc số dư cũ.</text>
    </g>
  </Ve>
}

export function TuanTuDatCoc() {
  const b = useBuoc()
  const cot = [
    { x: 168, ten: 'Khách · Web' },
    { x: 500, ten: 'Đặt sân' },
    { x: 832, ten: 'Ví hệ thống' },
  ]
  return <Ve ten="Biểu đồ tuần tự kiểm thử hệ thống cho U016 Đặt cọc" w={1000} h={308} cao={240}>
    <defs>
      <marker id="kt-seq" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
    </defs>

    {cot.map((c) => (
      <g key={c.ten}>
        <rect x={c.x - 92} y="12" width="184" height="44" rx="10" fill={the} stroke={xanh} strokeWidth="2"/>
        <text x={c.x} y="41" fontWeight="600">{c.ten}</text>
        <path d={`M${c.x} 56V296`} stroke={vien} strokeWidth="2" strokeDasharray="6 5"/>
      </g>
    ))}

    <path d="M172 104H492" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-seq)"/>
    <rect x="236" y="76" width="196" height="24" fill={nen}/>
    <text x="334" y="94" fontSize="17">1. Xác nhận cọc (mã đơn)</text>

    {b >= 2 && <>
      <path d="M504 156H824" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-seq)"/>
      <rect x="548" y="128" width="236" height="24" fill={nen}/>
      <text x="666" y="146" fontSize="17">2. Còn hạn → trừ 39.000đ</text>
    </>}

    {b >= 3 && <>
      <path d="M828 212H508" stroke={xanh} strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#kt-seq)"/>
      <rect x="556" y="184" width="220" height="24" fill={nen}/>
      <text x="666" y="202" fontSize="17">3. Ghi giao dịch thành công</text>
    </>}

    {b >= 4 && <>
      <path d="M496 268H176" stroke={xanh} strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#kt-seq)"/>
      <rect x="224" y="240" width="220" height="24" fill={nen}/>
      <text x="334" y="258" fontSize="17" fill={xanh} fontWeight="600">4. Khóa giờ, báo đã cọc</text>
    </>}
  </Ve>
}

export function QuyTrinhChapNhan() {
  const b = useBuoc()
  const hang1 = [
    ['1. Đặt tiêu chí', 'Người mới đặt trong 5 phút'],
    ['2. Lập kế hoạch', 'Chọn người thử và lịch'],
    ['3. Soạn ca thử', 'Kịch bản đặt, cọc, hủy'],
  ]
  const hang2 = [
    ['4. Chạy thử', 'Đo thời gian thực tế'],
    ['5. Thương lượng', 'Xem báo cáo lỗi còn lại'],
    ['6. Quyết định', 'Chấp nhận hoặc từ chối'],
  ]
  return <Ve ten="Quy trình kiểm thử chấp nhận gồm sáu bước" w={1000} h={232} cao={216}>
    <defs>
      <marker id="kt-cn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
    </defs>

    {hang1.map(([t, p], i) => (
      <g key={t} transform={`translate(${24 + i * 332} 12)`}>
        <rect width="284" height="76" rx="12" fill={the} stroke={xanh} strokeWidth="2"/>
        <text x="142" y="32" fontWeight="600">{t}</text>
        <text x="142" y="60" fontSize="16" fill={mo}>{p}</text>
        {i < 2 && <path d="M284 38H324" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-cn)"/>}
      </g>
    ))}

    {b >= 2 && <>
      <path d="M830 88V108Q830 116 822 116H174Q166 116 166 124V136" fill="none" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-cn)"/>
      {hang2.map(([t, p], i) => (
        <g key={t} transform={`translate(${24 + i * 332} 144)`}>
          <rect width="284" height="76" rx="12" fill={i === 2 ? 'var(--nen-nut)' : the} stroke={xanh} strokeWidth={i === 2 ? 3 : 2}/>
          <text x="142" y="32" fontWeight="600">{t}</text>
          <text x="142" y="60" fontSize="16" fill={mo}>{p}</text>
          {i < 2 && <path d="M284 38H324" stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-cn)"/>}
        </g>
      ))}
    </>}
  </Ve>
}

export function ChuV({ gon = false }) {
  const b = useBuoc()
  const h = gon ? 276 : 368
  const dy = gon ? 48 : 64
  const y0 = gon ? 32 : 44
  const yBot = gon ? 240 : 324

  const trai = [
    { ten: 'Đặc tả yêu cầu', x: 112, y: y0 },
    { ten: 'Đặc tả hệ thống', x: 168, y: y0 + dy },
    { ten: 'Thiết kế hệ thống', x: 224, y: y0 + dy * 2 },
    { ten: 'Thiết kế chi tiết', x: 280, y: y0 + dy * 3 },
  ]
  const phai = [
    { ten: 'Kiểm thử chấp nhận', kh: 'KH kiểm thử chấp nhận', x: 764, y: y0, buoc: 4 },
    { ten: 'Tích hợp hệ thống', kh: 'KH tích hợp hệ thống', x: 708, y: y0 + dy, buoc: 3 },
    { ten: 'Tích hợp hệ thống con', kh: 'KH tích hợp hệ con', x: 652, y: y0 + dy * 2, buoc: 2 },
  ]
  const showRight = (buoc) => gon || b >= buoc
  const showService = gon || b >= 5

  return <Ve ten="Sơ đồ V-Model: từ đặc tả xuống viết mã và thử đơn vị, đi lên các mức kiểm thử tới vận hành" w={1000} h={h} rong={gon ? '84%' : '96%'} cao={gon ? 240 : 320}>
    <defs>
      <marker id="kt-vm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
    </defs>

    {/* Nhánh trái đi xuống đáy */}
    <path
      d={`M${trai[0].x} ${trai[0].y + 20} L400 ${yBot}`}
      fill="none"
      stroke={xanh}
      strokeWidth="3.5"
    />
    {/* Nhánh phải từ đáy đi lên Chấp nhận */}
    {showRight(2) && (
      <path
        d={`M480 ${yBot} L${phai[0].x} ${phai[0].y + 20}`}
        fill="none"
        stroke={xanh}
        strokeWidth="3.5"
      />
    )}

    {/* Đường ngang: Kế hoạch kiểm thử từ trái sang phải */}
    {phai.map((p, i) => showRight(p.buoc) && (
      <g key={p.ten}>
        <path
          d={`M${trai[i].x + 104} ${p.y}H${p.x - 112}`}
          stroke={xanh}
          strokeWidth="2"
          strokeDasharray="6 5"
          markerEnd="url(#kt-vm)"
        />
        <rect x="344" y={p.y - 13} width="192" height="24" rx="4" fill={nen}/>
        <text x="440" y={p.y + 4} fontSize={gon ? 13 : 14} fill={mo}>{p.kh}</text>
      </g>
    ))}

    {/* Các hộp nhánh trái */}
    {trai.map((t) => (
      <g key={t.ten} transform={`translate(${t.x} ${t.y})`}>
        <rect x="-100" y="-20" width="200" height="40" rx="8" fill={the} stroke={xanh} strokeWidth="2"/>
        <text y="6" fontSize={gon ? 15 : 16}>{t.ten}</text>
      </g>
    ))}

    {/* Đáy chữ V */}
    <g transform={`translate(440 ${yBot})`}>
      <rect x="-148" y="-22" width="296" height="44" rx="10" fill="var(--nen-nut)" stroke={xanh} strokeWidth="2.5"/>
      <text y="6" fontSize={gon ? 15 : 16} fontWeight="600">Viết mã và kiểm thử đơn vị</text>
    </g>

    {/* Các hộp nhánh phải */}
    {phai.map((p) => showRight(p.buoc) && (
      <g key={p.ten} transform={`translate(${p.x} ${p.y})`}>
        <rect x="-106" y="-20" width="212" height="40" rx="8" fill={the} stroke={xanh} strokeWidth="2"/>
        <text y="6" fontSize={gon ? 15 : 16}>{p.ten}</text>
      </g>
    ))}

    {/* Đỉnh phải: Vận hành (Service) */}
    {showService && <>
      <path d={`M${phai[0].x + 106} ${phai[0].y}H892`} stroke={xanh} strokeWidth="2.5" markerEnd="url(#kt-vm)"/>
      <g transform={`translate(944 ${phai[0].y})`}>
        <rect x="-48" y="-22" width="96" height="44" rx="8" fill="var(--nen-nut)" stroke={xanh} strokeWidth="2.5"/>
        <text y="-1" fontSize={gon ? 14 : 15} fontWeight="600">Vận hành</text>
        <text y="16" fontSize={gon ? 12 : 13} fill={mo}>Service</text>
      </g>
    </>}
  </Ve>
}

export function Bien() {
  const b = useBuoc()
  return <Ve ten="Hai miền số dư tách tại 39.000 đồng" w={1000} h={168}>
    <path d="M40 84H960l-16 -8m16 8l-16 8" stroke="currentColor" fill="none" strokeWidth="3"/>
    <path d="M48 72H496" stroke={loi} strokeDasharray="8 4" strokeWidth="8"/>
    <path d="M500 72H928" stroke={xanh} strokeWidth="8"/>
    <text x="252" y="38" fill={loi}>Dưới 39.000đ · Từ chối</text>
    <text x="732" y="38" fill={xanh}>Từ 39.000đ · Cho cọc</text>
    {['38.999đ', '39.000đ', '39.001đ'].map((v, i) => b >= i + 1 && (
      <g key={v} transform={`translate(${316 + 184 * i} 84)`}>
        <circle r="8" fill={i === 0 ? loi : xanh}/>
        <text y="44" fontWeight={i === 1 ? '600' : '400'}>{v}</text>
      </g>
    ))}
  </Ve>
}

export function Tai() {
  const b = useBuoc()
  return <Ve ten="Minh họa thời gian phản hồi tăng rồi hệ thống ngừng trả lời" w={1000} h={264} cao={260}>
    <path d="M120 20V216H948" stroke="currentColor" fill="none" strokeWidth="2"/>
    <path d="M120 116H912" stroke="currentColor" strokeDasharray="6 6"/>
    <text x="64" y="124">3 giây</text>
    <text x="272" y="40">Thời gian ở phân vị 95</text>
    <text x="872" y="248">Tải tăng →</text>
    <path d="M120 196Q480 192 600 116" stroke={xanh} strokeWidth="6" fill="none"/>
    <text x="336" y="160" fill={xanh} fontWeight="600">Đạt yêu cầu (Performance)</text>
    {b >= 2 && <>
      <path d="M600 116Q680 68 696 28" stroke={loi} strokeDasharray="8 4" strokeWidth="6" fill="none"/>
      <text x="512" y="92" fill={loi}>Vượt ngưỡng</text>
    </>}
    {b >= 3 && <>
      <path d="M712 20l20 20m0 -20l-20 20" stroke={loi} strokeWidth="5"/>
      <text x="856" y="40" fill={loi} fontWeight="600">Ngừng phản hồi</text>
      <text x="836" y="168" fill={mo}>Quá tải có chủ đích (Stress)</text>
    </>}
  </Ve>
}

export function Vong() {
  const b = useBuoc()
  const o = [
    { ten: 'Đỏ · Test thất bại', moTa: 'Ví vừa đủ lại bị từ chối', mau: loi, net: '8 6' },
    { ten: 'Xanh · Test đạt', moTa: 'Sửa điều kiện > thành ≥', mau: xanh, net: 'none' },
    { ten: 'Refactor · Dọn mã', moTa: 'Đặt tên hàm duTienCoc', mau: vien, net: 'none' },
  ]
  return <Ve ten="Vòng lặp TDD: viết test thất bại, làm cho đạt, dọn mã rồi lặp lại" w={1000} h={244} cao={232}>
    {o.map((v, i) => b > i && (
      <g key={v.ten} transform={`translate(${168 + 332 * i} 80)`}>
        <rect x="-148" y="-56" width="296" height="112" rx="16" stroke={v.mau} strokeWidth="3.5" strokeDasharray={v.net} fill={the}/>
        <text y="-10" fontWeight="600">{v.ten}</text>
        <text y="28" fontSize="17" fill={mo}>{v.moTa}</text>
        {i > 0 && <text x="-166" y="8" fill={xanh} fontWeight="700">→</text>}
      </g>
    ))}
    {b >= 3 && <>
      <path d="M832 140V200H168V144l-8 12m8 -12l8 12" stroke={xanh} fill="none" strokeWidth="2.5"/>
      <rect x="348" y="182" width="304" height="36" fill={nen}/>
      <text x="500" y="206" fill={xanh}>Chọn hành vi tiếp theo</text>
    </>}
  </Ve>
}
