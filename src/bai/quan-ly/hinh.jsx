import { useBuoc } from '../../khung'
import { BAI_TAP_12, tinhCPM } from './lap-lich'
import './hinh.css'

export const KQ_CPM = tinhCPM(BAI_TAP_12)

export function TamGiacDuAn() {
  const b = useBuoc()
  return (
    <div className="so-do ql-hinh" role="region" aria-label="Tam giác quản lý dự án: Thời gian, Chi phí, Phạm vi và Chất lượng ở giữa">
      <svg className="ql-minh-hoa" viewBox="0 0 920 264" width="920" height="264" role="img" aria-label="Tam giác Thời gian, Chi phí, Phạm vi với Chất lượng ở trung tâm">
        <polygon points="240,28 80,232 400,232" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="3" />
        <rect x="164" y="4" width="152" height="36" rx="6" fill="var(--xanh)" />
        <text x="240" y="28" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--giay)">Phạm vi (Scope)</text>

        <rect x="8" y="220" width="152" height="36" rx="6" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2" />
        <text x="84" y="244" textAnchor="middle" fontSize="15" fontWeight="700" fill="currentColor">Thời gian (Time)</text>

        <rect x="320" y="220" width="152" height="36" rx="6" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2" />
        <text x="396" y="244" textAnchor="middle" fontSize="15" fontWeight="700" fill="currentColor">Chi phí (Cost)</text>

        <circle cx="240" cy="156" r="52" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2.5" />
        <text x="240" y="152" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--xanh)">Chất lượng</text>
        <text x="240" y="172" textAnchor="middle" fontSize="13" fill="var(--mo)">(Quality)</text>

        {b >= 2 && (
          <g className="ql-hien" transform="translate(500 24)">
            <rect width="404" height="216" rx="8" fill="var(--nhat)" stroke="var(--ke)" strokeWidth="1.5" />
            <text x="20" y="34" fontSize="16" fontWeight="700" fill="var(--xanh)">Đánh đổi thật trong đồ án SCB</text>
            <text x="20" y="66" fontSize="14" fill="currentColor">• Thời gian cố định: 9 tuần (5 sprint).</text>
            <text x="20" y="94" fontSize="14" fill="currentColor">• Nhân lực cố định: 5 sinh viên.</text>
            <text x="20" y="124" fontSize="14" fill="currentColor">• Khi trễ vì lịch thi, nhóm cắt dần phạm vi:</text>
            <text x="32" y="148" fontSize="14" fontWeight="700" fill="var(--xanh)">Cắt tính năng 5 → rút gọn tính năng 4</text>
            <text x="20" y="178" fontSize="14" fill="currentColor">• Giữ nguyên chất lượng luồng đặt – cọc – hủy.</text>
            <text x="20" y="202" fontSize="13" fill="var(--mo)">Ép giữ đủ 3 cạnh sẽ làm sụp chất lượng ở giữa.</text>
          </g>
        )}
      </svg>
    </div>
  )
}

export function CoCauChiPhi() {
  const b = useBuoc()
  const khoan = [
    { ten: '1. Nhân lực', phu: 'Lương dev, QA, PM\n(tính theo man-month)', x: 8, y: 12, w: 224, mau: 'var(--nhat)', vien: 'var(--xanh)', chu: 'var(--xanh)', buoc: 1 },
    { ten: '2. Hạ tầng & Phần cứng', phu: 'Cloud (AWS/GCP/Azure)\nDev/Staging/UAT, thiết bị', x: 248, y: 12, w: 224, mau: 'var(--giay)', vien: 'var(--ke)', chu: 'currentColor', buoc: 1 },
    { ten: '3. Phần mềm & License', phu: 'DB, CDN, SSL, API ngoài\n(Brevo, Map, LLM), CI/CD', x: 488, y: 12, w: 224, mau: 'var(--giay)', vien: 'var(--ke)', chu: 'currentColor', buoc: 2 },
    { ten: '4. Vận hành & Đào tạo', phu: 'Hỗ trợ triển khai onsite,\nhướng dẫn người dùng', x: 728, y: 12, w: 224, mau: 'var(--giay)', vien: 'var(--ke)', chu: 'currentColor', buoc: 2 },
  ]
  return (
    <div className="so-do" role="region" aria-label="Cấu trúc sáu khoản chi phí của dự án phần mềm">
      <svg className="ql-minh-hoa" viewBox="0 0 960 220" width="960" height="220" role="img" aria-label="Chi phí gồm nhân lực, hạ tầng, bản quyền, vận hành, dự phòng 10 đến 20 phần trăm và bảo hành 10 đến 15 phần trăm">
        {khoan.map(k => b >= k.buoc && (
          <g key={k.ten} className="ql-hien" transform={`translate(${k.x} ${k.y})`}>
            <rect width={k.w} height="92" rx="6" fill={k.mau} stroke={k.vien} strokeWidth="2" />
            <text x={k.w / 2} y="28" textAnchor="middle" fontSize="15" fontWeight="700" fill={k.chu}>{k.ten}</text>
            {k.phu.split('\n').map((s, j) => (
              <text key={j} x={k.w / 2} y={54 + j * 20} textAnchor="middle" fontSize="13" fill="var(--mo)">{s}</text>
            ))}
          </g>
        ))}

        {b >= 3 && (
          <g className="ql-hien">
            <rect x="8" y="124" width="464" height="84" rx="6" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2" />
            <text x="240" y="154" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--xanh)">5. Dự phòng rủi ro (Risk Buffer): 10% – 20%</text>
            <text x="240" y="182" textAnchor="middle" fontSize="14" fill="currentColor">Tính trên tổng chi phí phát triển cho biến động scope &amp; kỹ thuật</text>

            <rect x="488" y="124" width="464" height="84" rx="6" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2" strokeDasharray="6 4" />
            <text x="720" y="154" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--xanh)">6. Bảo hành &amp; Bảo trì (Warranty): 10% – 15%</text>
            <text x="720" y="182" textAnchor="middle" fontSize="14" fill="currentColor">Hỗ trợ kỹ thuật 3–6 tháng sau Go-live (tính theo giá trị hợp đồng)</text>
          </g>
        )}
      </svg>
    </div>
  )
}

export function NonBatDinhVaPoker() {
  const b = useBuoc()
  return (
    <div className="so-do ql-hinh" role="region" aria-label="Hình nón bất định khi ước lượng và quy trình Planning Poker">
      <svg className="ql-minh-hoa" viewBox="0 0 960 228" width="960" height="228" role="img" aria-label="Sai số ước lượng thu hẹp từ 4 lần về 1 lần theo tiến trình dự án">
        <text x="20" y="22" fontSize="15" fontWeight="700" fill="var(--xanh)">Hình nón bất định (Estimate Uncertainty)</text>
        <line x1="48" y1="36" x2="48" y2="196" stroke="var(--ke)" strokeWidth="2" />
        <line x1="48" y1="116" x2="424" y2="116" stroke="var(--ke)" strokeWidth="1.5" strokeDasharray="5 4" />
        <path d="M52 40 Q200 84 416 116 Q200 148 52 192 Z" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2" />
        <text x="40" y="48" textAnchor="end" fontSize="14" fill="var(--mo)">4x</text>
        <text x="40" y="120" textAnchor="end" fontSize="14" fill="var(--xanh)">1x</text>
        <text x="40" y="192" textAnchor="end" fontSize="14" fill="var(--mo)">0.25x</text>
        {[['Khả thi', 64], ['Yêu cầu', 152], ['Thiết kế', 240], ['Code', 328], ['Giao', 404]].map(([t, x]) => (
          <text key={t} x={x} y="214" textAnchor="middle" fontSize="14" fill="var(--mo)">{t}</text>
        ))}

        {b >= 2 && (
          <g className="ql-hien" transform="translate(464 8)">
            <text x="0" y="16" fontSize="15" fontWeight="700" fill="var(--xanh)">Planning Poker (Ước lượng trong Sprint Planning)</text>
            {[
              ['1. PO đọc User Story', 'Dev & QA hỏi làm rõ Acceptance Criteria'],
              ['2. Chọn bài ẩn danh', 'Mỗi người úp 1 lá bài (1, 2, 3, 5, 8, 13...)'],
              ['3. Lật bài đồng thời', 'Tránh bị ảnh hưởng bởi người nói trước'],
              ['4. Thảo luận & bầu lại', 'Người chọn cao nhất và thấp nhất giải thích'],
            ].map(([t, p], i) => (
              <g key={t} transform={`translate(0 ${30 + i * 46})`}>
                <rect width="484" height="38" rx="5" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="1.5" />
                <text x="12" y="24" fontSize="14" fontWeight="700" fill="var(--xanh)">{t}:</text>
                <text x="188" y="24" fontSize="13" fill="currentColor">{p}</text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  )
}

export function CongThucCOCOMO() {
  const b = useBuoc()
  return (
    <div className="so-do ql-hinh" role="region" aria-label="Công thức ước lượng nỗ lực COCOMO">
      <svg className="ql-minh-hoa" viewBox="0 0 960 172" width="960" height="172" role="img" aria-label="Công thức COCOMO: E bằng A nhân S mũ b nhân F">
        <rect x="260" y="4" width="440" height="52" rx="8" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2.5" />
        <text x="480" y="38" textAnchor="middle" fontSize="26" fontWeight="800" fill="var(--xanh)">E = A × Sᵇ × F</text>

        {b >= 2 && (
          <g className="ql-hien">
            {[
              ['E (Effort)', 'Nỗ lực cần thiết\n(người-tháng)', 8, 'var(--xanh)'],
              ['A (Hằng số)', 'Chọn theo\nloại dự án', 200, 'var(--mo)'],
              ['S (Size)', 'Kích thước phần mềm\n(KLOC / điểm chức năng)', 392, 'var(--xanh)'],
              ['b (Số mũ)', 'Chọn theo\nloại dự án', 584, 'var(--xanh)'],
              ['F (Hệ số nhân)', 'Kinh nghiệm nhóm,\ncông cụ, tin cậy', 776, 'var(--mo)'],
            ].map(([t, p, x, mau]) => (
              <g key={t} transform={`translate(${x} 72)`}>
                <rect width="176" height="90" rx="6" fill="var(--giay)" stroke={mau} strokeWidth="2" />
                <text x="88" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill={mau === 'var(--xanh)' ? 'var(--xanh)' : 'currentColor'}>{t}</text>
                {p.split('\n').map((s, j) => (
                  <text key={j} x="88" y={54 + j * 19} textAnchor="middle" fontSize="13" fill="currentColor">{s}</text>
                ))}
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  )
}

// Tọa độ cố định chia hết cho 4 cho 12 công việc (bài tập của thầy)
const VI_TRI_12 = {
  A: [16, 12],
  B: [16, 168],
  C: [152, 12],
  D: [152, 128],
  G: [288, 84],
  F: [424, 12],
  H: [424, 128],
  I: [560, 128],
  K: [696, 84],
  L: [696, 168],
  N: [840, 28],
  M: [840, 148],
}

// Tách các lối vào H, M và N để thấy đủ các việc phải hoàn tất trước.
const DUONG_RIENG = {
  'B-H': 'M120 212 H464 Q476 212 476 200 V184',
  'G-H': 'M392 96 H468 Q476 96 476 104 V128',
  'F-N': 'M528 48 H840',
  'F-M': 'M528 28 H540 Q552 28 552 16 Q552 4 564 4 H956 Q968 4 968 16 V164 Q968 176 956 176 H944',
  'K-N': 'M800 112 H884 Q892 112 892 104 V84',
  'K-M': 'M800 124 H808 Q820 124 820 136 V148 Q820 160 832 160 H840',
  'L-M': 'M800 196 H840',
}

export function MangCongViec12() {
  const b = useBuoc()
  const { viec, theoId, tongNgay } = KQ_CPM
  const W = 104, H = 56
  const canh = []
  for (const v of viec) {
    for (const p of v.truoc) {
      const [x1, y1] = VI_TRI_12[p]
      const [x2, y2] = VI_TRI_12[v.id]
      const laGang = theoId[p].gang && v.gang && theoId[p].ef === v.es
      canh.push({ key: p + '-' + v.id, x1: x1 + W, y1: y1 + H / 2, x2, y2: y2 + H / 2, laGang })
    }
  }
  return (
    <div className="so-do ql-hinh" role="region" aria-label="Mạng công việc 12 tác vụ và đường găng 37 ngày">
      <svg className="ql-minh-hoa" viewBox="0 0 984 256" width="984" height="256" role="img" aria-label="Sơ đồ mạng 12 công việc với đường găng A-C-G-H-I-K-N dài 37 ngày">
        <defs>
          <marker id="ql-mui" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0 1 L7 4 L0 7 Z" fill="var(--mo)" />
          </marker>
          <marker id="ql-mui-gang" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0 1 L7 4 L0 7 Z" fill="var(--xanh)" />
          </marker>
        </defs>

        {canh.map(c => {
          const toSang = b >= 3 && c.laGang
          const midX = Math.round((c.x1 + c.x2) / 2)
          const d = DUONG_RIENG[c.key] ?? `M${c.x1} ${c.y1} H${midX} V${c.y2} H${c.x2}`
          return (
            <path
              key={c.key}
              d={d}
              fill="none"
              stroke={toSang ? 'var(--xanh)' : 'var(--mo)'}
              strokeWidth={toSang ? 3 : 1.5}
              opacity={b >= 3 && !c.laGang ? 0.4 : 1}
              markerEnd={toSang ? 'url(#ql-mui-gang)' : 'url(#ql-mui)'}
            />
          )
        })}

        {viec.map(v => {
          const [x, y] = VI_TRI_12[v.id]
          const laGang = b >= 3 && v.gang
          return (
            <g key={v.id} transform={`translate(${x} ${y})`}>
              <rect
                width={W}
                height={H}
                rx="6"
                fill={laGang ? 'var(--nhat)' : 'var(--giay)'}
                stroke={laGang ? 'var(--xanh)' : 'var(--ke)'}
                strokeWidth={laGang ? 2.5 : 1.5}
              />
              <text x={W / 2} y={b >= 2 ? 20 : 34} textAnchor="middle" fontSize="15" fontWeight="700" fill={laGang ? 'var(--xanh)' : 'currentColor'}>
                {v.id} ({v.ngay}d)
              </text>
              {b >= 2 && (
                <>
                  <text x={W / 2} y="35" textAnchor="middle" fontSize="14" fill="var(--xanh)">S: {v.es}–{v.ef}</text>
                  <text x={W / 2} y="50" textAnchor="middle" fontSize="14" fill="var(--mo)">M: {v.ls}–{v.lf}</text>
                </>
              )}
            </g>
          )
        })}

        <text x="16" y="246" fontSize="13" fill="var(--mo)">
          {b === 1
            ? 'Bước 1: Nối 12 công việc theo quan hệ phụ thuộc (d = số ngày).'
            : b === 2
              ? 'Bước 2: Lượt đi tính Sớm nhất (S: ES–EF), lượt về tính Muộn nhất (M: LS–LF).'
              : `Bước 3: Đường găng (TF = 0): A → C → G → H → I → K → N = ${tongNgay} ngày.`}
        </text>
      </svg>
    </div>
  )
}

export function BieuDoGantt12() {
  const b = useBuoc()
  const { viec, tongNgay } = KQ_CPM
  const ox = 84, oy = 24, cw = 20, rh = 20
  return (
    <div className="so-do ql-hinh" role="region" aria-label="Biểu đồ Gantt 37 ngày cho 12 công việc">
      <svg className="ql-minh-hoa" viewBox="0 0 960 284" width="960" height="284" role="img" aria-label="Biểu đồ Gantt thể hiện 12 công việc, đường găng và khoảng dự trữ toàn phần">
        {[0, 5, 10, 15, 20, 25, 30, 35, 37].map(d => (
          <g key={d}>
            <line x1={ox + d * cw} y1={oy} x2={ox + d * cw} y2={oy + viec.length * rh} stroke="var(--ke)" strokeWidth="1" strokeDasharray="3 3" />
            <text x={ox + d * cw} y="16" textAnchor="middle" fontSize="14" fill="var(--mo)">{d}</text>
          </g>
        ))}

        {viec.map((v, i) => {
          const y = oy + i * rh + 3
          const x = ox + v.es * cw
          const w = v.ngay * cw
          const fw = v.duTruToanPhan * cw
          return (
            <g key={v.id}>
              <text x="16" y={y + 12} fontSize="13" fontWeight={v.gang ? 700 : 400} fill={v.gang ? 'var(--xanh)' : 'currentColor'}>
                {v.id} ({v.ngay}d)
              </text>
              <rect
                x={x}
                y={y}
                width={w}
                height="14"
                rx="3"
                fill={v.gang ? 'var(--xanh)' : 'var(--mo)'}
                className="ql-thanh"
              />
              {b >= 2 && fw > 0 && (
                <rect
                  x={x + w}
                  y={y + 2}
                  width={fw}
                  height="10"
                  rx="2"
                  fill="var(--nhat)"
                  stroke="var(--xanh)"
                  strokeWidth="1.2"
                  strokeDasharray="4 2"
                  className="ql-hien"
                />
              )}
              <text x={x + w + (b >= 2 ? fw : 0) + 6} y={y + 11} fontSize="14" fill="var(--mo)">
                {v.es}–{v.ef}{b >= 2 && v.duTruToanPhan > 0 ? ` (+${v.duTruToanPhan}d)` : ''}
              </text>
            </g>
          )
        })}

        <g transform="translate(84 268)">
          <rect width="14" height="10" rx="2" fill="var(--xanh)" />
          <text x="20" y="9" fontSize="14" fill="currentColor">Công việc găng (TF = 0)</text>
          <rect x="200" width="14" height="10" rx="2" fill="var(--mo)" />
          <text x="220" y="9" fontSize="14" fill="currentColor">Công việc không găng</text>
          {b >= 2 && (
            <>
              <rect x="396" width="14" height="10" rx="2" fill="var(--nhat)" stroke="var(--xanh)" strokeDasharray="3 2" />
              <text x="416" y="9" fontSize="14" fill="currentColor">Khoảng dự trữ toàn phần (TF)</text>
            </>
          )}
          <text x="680" y="9" fontSize="14" fontWeight="700" fill="var(--xanh)">Tổng thời gian: {tongNgay} ngày</text>
        </g>
      </svg>
    </div>
  )
}

export function ThapMaslow() {
  const b = useBuoc()
  const tang = [
    { ten: '5. Tự thực hiện (Self-realization)', phu: 'Đào tạo, giao trách nhiệm, học kỹ năng mới', y: 8, w: 340, mau: 'var(--nhat)', chu: 'var(--xanh)', buoc: 2 },
    { ten: '4. Lòng tự trọng (Esteem)', phu: 'Công nhận thành tựu, khen thưởng hợp lý', y: 56, w: 460, mau: 'var(--nhat)', chu: 'currentColor', buoc: 2 },
    { ten: '3. Nhu cầu xã hội (Social)', phu: 'Tiện ích chung, giao tiếp thân mật trong nhóm', y: 104, w: 580, mau: 'var(--nhat)', chu: 'currentColor', buoc: 2 },
    { ten: '2. An toàn (Safety)', phu: 'Việc làm ổn định, môi trường làm việc an tâm', y: 152, w: 700, mau: 'var(--giay)', chu: 'var(--mo)', buoc: 1 },
    { ten: '1. Sinh lý (Physiological)', phu: 'Lương đủ sống, ăn ở, nghỉ ngơi cơ bản', y: 200, w: 820, mau: 'var(--giay)', chu: 'var(--mo)', buoc: 1 },
  ]
  return (
    <div className="so-do" role="region" aria-label="Tháp nhu cầu Maslow áp dụng cho nhóm phần mềm">
      <svg className="ql-minh-hoa" viewBox="0 0 920 256" width="920" height="256" role="img" aria-label="Năm tầng tháp Maslow, nhóm phần mềm tập trung vào 3 tầng trên">
        {tang.map((t, i) => b >= t.buoc && (
          <g key={t.ten} className="ql-hien" transform={`translate(${(920 - t.w) / 2} ${t.y})`}>
            <rect width={t.w} height="42" rx="6" fill={t.mau} stroke={i < 3 ? 'var(--xanh)' : 'var(--ke)'} strokeWidth={i === 0 ? 2.5 : i < 3 ? 1.8 : 1.5} />
            <text x={t.w / 2} y="18" textAnchor="middle" fontSize="14" fontWeight="700" fill={t.chu}>{t.ten}</text>
            <text x={t.w / 2} y="35" textAnchor="middle" fontSize="14" fill="var(--mo)">{t.phu}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

export function GanttSoTayTriThuc() {
  const pha = [
    ['1. Khởi động và phân tích', 0, 2, 'PM/BA, cả nhóm'],
    ['2. Thiết kế kiến trúc, CSDL, UI', 2, 2, 'BE, FE, PM'],
    ['3. Tạo sổ tay và nạp nguồn', 4, 3, 'Backend, Frontend'],
    ['4. Hỏi đáp và cộng tác', 6, 3, 'Backend, Frontend'],
    ['5. Kiểm thử tích hợp, sửa lỗi', 8, 3, 'Tester, Dev'],
    ['6. Triển khai và bàn giao', 11, 1, 'Cả nhóm'],
  ]
  const ox = 264, cw = 44
  return (
    <div className="so-do ql-hinh" role="region" aria-label="Biểu đồ Gantt 12 tuần cho ứng dụng Sổ tay tri thức">
      <svg className="ql-minh-hoa" viewBox="0 0 900 156" width="900" height="156" role="img" aria-label="Biểu đồ Gantt 12 tuần gồm 6 giai đoạn xây dựng Sổ tay tri thức">
        {Array.from({ length: 12 }, (_, w) => (
          <g key={w}>
            <line x1={ox + w * cw} y1="20" x2={ox + w * cw} y2="146" stroke="var(--ke)" strokeWidth="1" strokeDasharray="3 3" />
            <text x={ox + (w + 0.5) * cw} y="16" textAnchor="middle" fontSize="14" fill="var(--mo)">T{w + 1}</text>
          </g>
        ))}
        <line x1={ox + 12 * cw} y1="20" x2={ox + 12 * cw} y2="146" stroke="var(--ke)" strokeDasharray="3 3" />
        {pha.map(([ten, tu, dai, ai], i) => {
          const y = 24 + i * 20
          return (
            <g key={ten}>
              <text x="8" y={y + 12} fontSize="14" fill="currentColor">{ten}</text>
              <rect x={ox + tu * cw} y={y + 1} width={dai * cw} height="13" rx="3" fill={i === 3 ? 'var(--xanh)' : 'var(--mo)'} />
              <text x={ox + (tu + dai) * cw + 6} y={y + 12} fontSize="14" fill="var(--mo)">{ai}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function VongRuiRo() {
  const buoc = useBuoc()
  const cacBuoc = [
    ['1. Nhận diện', 'Liệt kê rủi ro', 1],
    ['2. Phân tích', 'Xếp ưu tiên', 2],
    ['3. Lập kế hoạch', 'Tránh, giảm hoặc dự phòng', 2],
    ['4. Giám sát', 'Đánh giá lại', 3],
  ]
  return (
    <div className="so-do">
      <svg className="ql-minh-hoa" viewBox="0 0 1040 132" width="1040" height="132" role="img" aria-label="Sau khi giám sát, nhóm quay lại nhận diện rủi ro">
        <defs>
          <marker id="ql-quay-lai" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0 1 L7 4 L0 7Z" fill="var(--xanh)" />
          </marker>
        </defs>
        {cacBuoc.map(([ten, phu, n], i) => buoc >= n && (
          <g key={ten} transform={`translate(${4 + i * 268} 4)`} className="ql-hien">
            {i > 0 && <path d="M-36 40 H-2" stroke="var(--xanh)" strokeWidth="2" markerEnd="url(#ql-quay-lai)" />}
            <rect width="228" height="80" rx="8" fill="none" stroke="var(--ke)" strokeWidth="2" />
            <text x="114" y="32" textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--xanh)">{ten}</text>
            <text x="114" y="60" textAnchor="middle" fontSize="16" fill="currentColor">{phu}</text>
          </g>
        ))}
        {buoc >= 3 && <path className="ql-hien" d="M920 84 V108 Q920 120 908 120 H128 Q116 120 116 108 V86" fill="none" stroke="var(--xanh)" strokeWidth="2" markerEnd="url(#ql-quay-lai)" />}
      </svg>
    </div>
  )
}
