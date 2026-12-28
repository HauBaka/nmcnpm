import { useBuoc } from '../../khung'
import './hinh.css'

export function MoBaiYeuCau() {
  const b = useBuoc()
  return <svg width="396" height="304" viewBox="0 0 396 304" fill="currentColor" fontSize="16" role="img" aria-label="Chủ sân nói chung chung, ba người hiểu ba kiểu">
    <rect x="44" y="8" width="308" height="68" rx="8" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2"/>
    <text x="198" y="34" textAnchor="middle" fontWeight="700" fill="var(--xanh)">Chủ sân nói:</text>
    <text x="198" y="58" textAnchor="middle">"Làm web đặt sân nhanh, dễ dùng"</text>
    {b >= 2 && <g className="yc-buoc">
      <path d="M198 76 V112 M68 112 H328 M68 112 V140 M198 112 V140 M328 112 V140" fill="none" stroke="currentColor" strokeWidth="2"/>
      <rect x="8" y="140" width="120" height="84" rx="6" fill="var(--giay)" stroke="var(--ke)" strokeWidth="2"/>
      <text x="68" y="166" textAnchor="middle" fontWeight="700" fill="var(--xanh)">Đăng (FE)</text>
      <text x="68" y="190" textAnchor="middle" fontSize="14">Ít nút bấm,</text>
      <text x="68" y="210" textAnchor="middle" fontSize="14">màu nổi bật</text>

      <rect x="138" y="140" width="120" height="84" rx="6" fill="var(--giay)" stroke="var(--ke)" strokeWidth="2"/>
      <text x="198" y="166" textAnchor="middle" fontWeight="700" fill="var(--xanh)">Tuân (BE)</text>
      <text x="198" y="190" textAnchor="middle" fontSize="14">API phản hồi</text>
      <text x="198" y="210" textAnchor="middle" fontSize="14">dưới 1 giây</text>

      <rect x="268" y="140" width="120" height="84" rx="6" fill="var(--giay)" stroke="var(--ke)" strokeWidth="2"/>
      <text x="328" y="166" textAnchor="middle" fontWeight="700" fill="var(--xanh)">Bảo (DB)</text>
      <text x="328" y="190" textAnchor="middle" fontSize="14">Khóa khung giờ</text>
      <text x="328" y="210" textAnchor="middle" fontSize="14">khỏi trùng</text>
    </g>}
    {b >= 3 && <g className="yc-buoc">
      <rect x="36" y="244" width="324" height="48" rx="6" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2"/>
      <text x="198" y="274" textAnchor="middle" fill="var(--xanh)" fontWeight="700">Không viết rõ thì mỗi người làm một kiểu</text>
    </g>}
  </svg>
}

export function BieuDoChiPhiSuaLoi() {
  const b = useBuoc()
  const cot = [
    { ten: 'Yêu cầu', muc: '1x', h: 12, mau: 'var(--ke)', buoc: 1 },
    { ten: 'Thiết kế', muc: '5x', h: 28, mau: 'var(--ke)', buoc: 1 },
    { ten: 'Lập trình', muc: '10x', h: 48, mau: 'var(--ke)', buoc: 1 },
    { ten: 'Kiểm thử', muc: '25x', h: 80, mau: 'var(--mo)', buoc: 2 },
    { ten: 'Sau bàn giao', muc: '100x', h: 132, mau: 'var(--xanh)', buoc: 2 },
  ]
  return <div className="so-do" tabIndex={0} role="region" aria-label="Chi phí sửa lỗi yêu cầu tăng mạnh theo giai đoạn">
    <svg width="760" height="200" viewBox="0 0 760 200" fill="currentColor" fontSize="15" role="img" aria-label="Biểu đồ chi phí sửa lỗi yêu cầu">
      <line x1="36" y1="164" x2="724" y2="164" stroke="var(--ke)" strokeWidth="2"/>
      {cot.map((c, i) => b >= c.buoc && <g key={c.ten} className="yc-buoc">
        <rect x={64 + i * 136} y={164 - c.h} width="84" height={c.h} rx="4" fill={c.mau}/>
        <text x={106 + i * 136} y={154 - c.h} textAnchor="middle" fontWeight="700">{c.muc}</text>
        <text x={106 + i * 136} y="188" textAnchor="middle">{c.ten}</text>
      </g>)}
    </svg>
  </div>
}
