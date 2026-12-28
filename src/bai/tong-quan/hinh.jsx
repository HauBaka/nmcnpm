import { useBuoc } from '../../khung'
import './hinh.css'

export function MoBaiSCB() {
  const b = useBuoc()
  return (
    <svg className="tq-hinh" width="400" height="292" viewBox="0 0 400 292" role="img" aria-label="Từ đặt sân qua Zalo sang hệ thống web SCB">
      <rect x="8" y="8" width="168" height="120" rx="8" fill="var(--nhat)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4" />
      <text x="92" y="36" textAnchor="middle" fontSize="17" fontWeight="700" fill="currentColor">Cách cũ</text>
      <text x="92" y="64" textAnchor="middle" fontSize="14" fill="var(--mo)">Nhắn Zalo, gọi điện</text>
      <text x="92" y="88" textAnchor="middle" fontSize="14" fill="var(--mo)">Ghi sổ tay, trùng lịch</text>
      <text x="92" y="112" textAnchor="middle" fontSize="14" fontWeight="600" fill="currentColor">Hoàn cọc tùy ý</text>

      {b >= 2 && (
        <g className="tq-hien">
          <path d="M180 68 H212" stroke="var(--xanh)" strokeWidth="3" fill="none" />
          <polygon points="212,62 224,68 212,74" fill="var(--xanh)" />
          <rect x="228" y="8" width="164" height="120" rx="8" fill="var(--giay)" stroke="var(--xanh)" strokeWidth="2.5" />
          <text x="310" y="36" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--xanh)">Web SCB</text>
          <text x="310" y="64" textAnchor="middle" fontSize="14" fill="currentColor">Xem giờ trống thật</text>
          <text x="310" y="88" textAnchor="middle" fontSize="14" fill="currentColor">Giữ chỗ 10 phút</text>
          <text x="310" y="112" textAnchor="middle" fontSize="14" fill="currentColor">Cọc 30% qua ví</text>
        </g>
      )}

      {b >= 3 && (
        <g className="tq-hien">
          <rect x="8" y="156" width="384" height="124" rx="8" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2" />
          <text x="200" y="186" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--xanh)">Nhóm 5 người làm dự án SCB</text>
          {[
            ['Hậu', 'PO · SM · Test', 20, 112],
            ['Tuân · Toàn', 'Backend', 140, 92],
            ['Bảo', 'CSDL', 240, 60],
            ['Đăng', 'Frontend', 308, 72],
          ].map(([ten, viec, x, w]) => (
            <g key={ten} transform={`translate(${x} 204)`}>
              <rect width={w} height="60" rx="6" fill="var(--giay)" stroke="var(--ke)" strokeWidth="1.5" />
              <text x={w / 2} y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">{ten}</text>
              <text x={w / 2} y="46" textAnchor="middle" fontSize="13" fill="var(--mo)">{viec}</text>
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}

export function ThoiGianKySu() {
  const b = useBuoc()
  return (
    <div className="so-do tq-hinh" role="region" aria-label="Phân bổ thời gian của kỹ sư phần mềm">
      <svg className="tq-minh-hoa" viewBox="0 0 960 160" width="960" height="160" role="img" aria-label="Ví dụ của Laplante (2007), kỹ sư có thể dành chưa tới 10 phần trăm thời gian để viết mã">
        <text x="16" y="20" fontSize="16" fontWeight="700" fill="currentColor">Ví dụ phân bổ thời gian của kỹ sư theo Laplante (2007)</text>

        <rect x="16" y="32" width="92" height="44" rx="4" fill="var(--xanh)" className="tq-thanh" />
        <text x="62" y="60" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--giay)">&lt;10%</text>
        <text x="62" y="98" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--xanh)">Viết mã</text>

        {b >= 2 && (
          <g className="tq-hien">
            <rect x="116" y="32" width="828" height="44" rx="4" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2" className="tq-thanh" />
            <text x="530" y="60" textAnchor="middle" fontSize="16" fontWeight="700" fill="currentColor">Hơn 90% thời gian dành cho các hoạt động CNPM khác</text>

            {[
              ['Phân tích yêu cầu', 116, 200],
              ['Thiết kế & làm bản mẫu', 324, 188],
              ['Viết test case & tài liệu', 520, 196],
              ['Họp nhóm, cài công cụ', 724, 220],
            ].map(([nhan, x, w]) => (
              <g key={nhan} transform={`translate(${x} 96)`}>
                <rect width={w} height="48" rx="6" fill="var(--giay)" stroke="var(--ke)" strokeWidth="1.5" />
                <text x={w / 2} y="30" textAnchor="middle" fontSize="14" fill="currentColor">{nhan}</text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  )
}

export function CongNghePhanTang() {
  const b = useBuoc()
  const tang = [
    { ten: 'Nền tảng: Tập trung vào chất lượng (Quality focus)', phu: 'Mọi bước đều hướng tới phần mềm tin cậy và đúng nhu cầu', y: 196, mau: 'var(--nhat)', vien: 'var(--xanh)', day: 2.5, chu: 'var(--xanh)', buoc: 1 },
    { ten: 'Quy trình (Process model)', phu: 'Khung gắn kết các hoạt động để giao sản phẩm đúng hạn', y: 136, mau: 'var(--giay)', vien: 'var(--xanh)', day: 2, chu: 'currentColor', buoc: 2 },
    { ten: 'Phương pháp (Methods)', phu: 'Cách làm kỹ thuật: phân tích yêu cầu, thiết kế, lập trình, kiểm thử', y: 76, mau: 'var(--giay)', vien: 'var(--ke)', day: 1.5, chu: 'currentColor', buoc: 3 },
    { ten: 'Công cụ (Tools)', phu: 'Phần mềm hỗ trợ tự động một phần quy trình và phương pháp (Git, Jira, IDE)', y: 16, mau: 'var(--giay)', vien: 'var(--ke)', day: 1.5, chu: 'currentColor', buoc: 3 },
  ]
  return (
    <div className="so-do" role="region" aria-label="Mô hình bốn tầng của Công nghệ phần mềm">
      <svg className="tq-minh-hoa" viewBox="0 0 880 260" width="880" height="260" role="img" aria-label="Bốn tầng công nghệ phân tầng: Chất lượng, Quy trình, Phương pháp, Công cụ">
        {tang.map((t, i) => b >= t.buoc && (
          <g key={t.ten} className="tq-hien" transform={`translate(${40 + i * 24} ${t.y})`}>
            <rect width={800 - i * 48} height="52" rx="6" fill={t.mau} stroke={t.vien} strokeWidth={t.day} />
            <text x={(800 - i * 48) / 2} y="22" textAnchor="middle" fontSize="16" fontWeight="700" fill={t.chu}>{t.ten}</text>
            <text x={(800 - i * 48) / 2} y="42" textAnchor="middle" fontSize="13" fill="var(--mo)">{t.phu}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

export function PhamViCNPM() {
  const b = useBuoc()
  return (
    <div className="so-do tq-hinh" role="region" aria-label="So sánh CNPM với Khoa học máy tính và Công nghệ hệ thống">
      <svg className="tq-minh-hoa" viewBox="0 0 960 192" width="960" height="192" role="img" aria-label="Khoa học máy tính làm nền lý thuyết, CNPM nằm trong Công nghệ hệ thống">
        <rect x="16" y="16" width="384" height="160" rx="10" fill="var(--giay)" stroke="var(--mo)" strokeWidth="2" />
        <text x="208" y="46" textAnchor="middle" fontSize="18" fontWeight="700" fill="currentColor">Khoa học máy tính (CS)</text>
        <text x="208" y="76" textAnchor="middle" fontSize="15" fill="currentColor">Tập trung vào lý thuyết và nền tảng:</text>
        <text x="208" y="102" textAnchor="middle" fontSize="14" fill="var(--mo)">thuật toán, cấu trúc dữ liệu, tính toán.</text>
        <text x="208" y="144" textAnchor="middle" fontSize="14" fill="currentColor">Ví dụ: thuật toán tìm đường ngắn nhất.</text>

        {b >= 2 && (
          <g className="tq-hien">
            <rect x="448" y="4" width="496" height="184" rx="10" fill="var(--giay)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4" />
            <text x="696" y="30" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--mo)">Công nghệ hệ thống (System Engineering)</text>
            <text x="696" y="52" textAnchor="middle" fontSize="14" fill="var(--mo)">Phần cứng + phần mềm + quy trình vận hành</text>

            <rect x="480" y="64" width="432" height="112" rx="8" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2.5" />
            <text x="696" y="94" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--xanh)">Công nghệ phần mềm (SE)</text>
            <text x="696" y="122" textAnchor="middle" fontSize="15" fill="currentColor">Thực tiễn xây dựng và phân phối phần mềm</text>
            <text x="696" y="148" textAnchor="middle" fontSize="15" fill="currentColor">đúng hạn, trong ngân sách, dễ bảo trì.</text>
          </g>
        )}
      </svg>
    </div>
  )
}

export function ChiPhiVongDoi() {
  const b = useBuoc()
  const muc = [
    { ten: 'Yêu cầu (Requirements)', pt: 2, mau: 'var(--ke)' },
    { ten: 'Đặc tả (Specifications)', pt: 5, mau: 'var(--ke)' },
    { ten: 'Thiết kế (Design)', pt: 6, mau: 'var(--ke)' },
    { ten: 'Lập trình (Coding)', pt: 5, mau: 'var(--ke)' },
    { ten: 'Kiểm thử đơn vị (Unit)', pt: 7, mau: 'var(--mo)' },
    { ten: 'Tích hợp (Integration)', pt: 8, mau: 'var(--mo)' },
    { ten: 'Bảo trì (Maintenance)', pt: 67, mau: 'var(--xanh)', nhan: true },
  ]
  return (
    <div className="so-do tq-hinh" role="region" aria-label="Biểu đồ tỷ lệ chi phí vòng đời phần mềm">
      <svg className="tq-minh-hoa" viewBox="0 0 960 196" width="960" height="196" role="img" aria-label="Trong ví dụ này, bảo trì chiếm 67 phần trăm chi phí cả vòng đời phần mềm">
        {muc.map((m, i) => {
          const hien = m.nhan ? b >= 2 : true
          if (!hien) return null
          const y = 4 + i * 27
          const w = Math.round(m.pt * 8.2)
          return (
            <g key={m.ten} className={m.nhan ? 'tq-hien' : undefined}>
              <text x="248" y={y + 16} textAnchor="end" fontSize="14" fontWeight={m.nhan ? 700 : 400} fill={m.nhan ? 'var(--xanh)' : 'currentColor'}>{m.ten}</text>
              <rect x="264" y={y + 2} width={w} height="19" rx="4" fill={m.mau} className="tq-thanh" />
              <text x={274 + w} y={y + 16} fontSize="14" fontWeight="700" fill={m.nhan ? 'var(--xanh)' : 'currentColor'}>{m.pt}%</text>
            </g>
          )
        })}
        {b >= 2 && (
          <g className="tq-hien">
            <rect x="636" y="4" width="312" height="148" rx="8" fill="var(--nhat)" stroke="var(--ke)" strokeWidth="1.5" />
            <text x="656" y="30" fontSize="15" fontWeight="700" fill="var(--xanh)">Lưu ý khi tính chi phí</text>
            <text x="656" y="56" fontSize="14" fill="currentColor">• Phần mềm trên PC thường đắt hơn</text>
            <text x="668" y="76" fontSize="14" fill="currentColor">phần cứng.</text>
            <text x="656" y="102" fontSize="14" fill="currentColor">• Pha sản xuất: ~60% phát triển,</text>
            <text x="668" y="122" fontSize="14" fill="currentColor">~40% kiểm thử.</text>
            <text x="656" y="142" fontSize="14" fill="var(--mo)">Nguồn: Bài 1, trang 23–24</text>
          </g>
        )}
      </svg>
    </div>
  )
}

export function SuCoAriane5() {
  const b = useBuoc()
  const moc = [
    { giay: '0s', ten: 'Phóng Ariane 5', phu: '04/06/1996, bay lần đầu', x: 20, buoc: 1 },
    { giay: '37s', ten: 'Tràn 64-bit → 16-bit', phu: 'Dùng lại mã Ariane 4', x: 260, buoc: 2, loi: true },
    { giay: '37s+', ten: 'Tắt dẫn đường quán tính', phu: 'Tên lửa lệch quỹ đạo', x: 500, buoc: 2, loi: true },
    { giay: 'Tự hủy', ten: 'Mất > 370 triệu USD', phu: 'Phá hủy tên lửa & 4 vệ tinh', x: 740, buoc: 3, loi: true },
  ]
  return (
    <div className="so-do tq-hinh" role="region" aria-label="Diễn biến sự cố tên lửa Ariane 5 trong 37 giây">
      <svg className="tq-minh-hoa" viewBox="0 0 968 164" width="968" height="164" role="img" aria-label="Tên lửa Ariane 5 tự hủy sau 37 giây do lỗi ép kiểu 64-bit sang 16-bit">
        <line x1="60" y1="36" x2="908" y2="36" stroke="var(--ke)" strokeWidth="3" />
        {moc.map((m, i) => b >= m.buoc && (
          <g key={m.giay} className="tq-hien">
            <circle cx={m.x + 104} cy="36" r="12" fill={m.loi ? 'var(--xanh)' : 'var(--mo)'} />
            <text x={m.x + 104} y="18" textAnchor="middle" fontSize="14" fontWeight="700" fill={m.loi ? 'var(--xanh)' : 'var(--mo)'}>{m.giay}</text>
            <rect x={m.x} y="60" width="208" height="88" rx="8" fill={m.loi && i === 3 ? 'var(--nhat)' : 'var(--giay)'} stroke={m.loi ? 'var(--xanh)' : 'var(--ke)'} strokeWidth={m.loi ? 2 : 1.5} strokeDasharray={m.loi && i < 3 ? '6 4' : undefined} />
            <text x={m.x + 104} y="94" textAnchor="middle" fontSize="15" fontWeight="700" fill="currentColor">{m.ten}</text>
            <text x={m.x + 104} y="122" textAnchor="middle" fontSize="13" fill="var(--mo)">{m.phu}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

export function KhungHoangAI() {
  const b = useBuoc()
  const vanDe = [
    'Lạm phát mã nguồn & khủng hoảng Review',
    'Chất lượng mã giảm, nợ kỹ thuật tăng nhanh',
    '"Vibe Coding" làm mai một tư duy thiết kế',
    'Nhân sự phân cực, thiếu quy trình chuẩn AI',
  ]
  const dichChuyen = [
    'Từ "Viết Code" sang "Thẩm định + Kiến trúc"',
    'Xây dựng quy trình đánh giá và kiểm thử mới',
    'Hình thành vai trò AI Engineering',
    'Chú trọng đạo đức và tác động môi trường',
  ]
  return (
    <div className="so-do tq-hinh" role="region" aria-label="Software Crisis 2.0 và hướng dịch chuyển của ngành">
      <svg className="tq-minh-hoa" viewBox="0 0 960 256" width="960" height="256" role="img" aria-label="Từ rủi ro Software Crisis 2.0 sang tư duy thẩm định và kiến trúc">
        <rect x="12" y="8" width="428" height="236" rx="8" fill="var(--giay)" stroke="var(--mo)" strokeWidth="2" strokeDasharray="6 4" />
        <text x="226" y="38" textAnchor="middle" fontSize="17" fontWeight="700" fill="currentColor">Software Crisis 2.0 (Kỷ nguyên AI)</text>
        {vanDe.map((s, i) => (
          <g key={s} transform={`translate(28 ${56 + i * 44})`}>
            <rect width="396" height="34" rx="5" fill="var(--nhat)" />
            <text x="14" y="22" fontSize="14" fill="currentColor">{s}</text>
          </g>
        ))}

        {b >= 2 && (
          <g className="tq-hien">
            <path d="M448 126 H496" stroke="var(--xanh)" strokeWidth="3" fill="none" />
            <polygon points="496,118 512,126 496,134" fill="var(--xanh)" />

            <rect x="520" y="8" width="428" height="236" rx="8" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2.5" />
            <text x="734" y="38" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--xanh)">Ngành phần mềm đang dịch chuyển</text>
            {dichChuyen.map((s, i) => (
              <g key={s} transform={`translate(536 ${56 + i * 44})`}>
                <rect width="396" height="34" rx="5" fill="var(--giay)" stroke="var(--ke)" strokeWidth="1" />
                <text x="14" y="22" fontSize="14" fontWeight={i === 0 ? 700 : 400} fill="currentColor">{s}</text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  )
}

export function TamNguyenTacDaoDuc() {
  const b = useBuoc()
  const ds = [
    ['1. Công chúng', 'Đặt lợi ích cộng đồng lên trước', 356, 8, true],
    ['2. Khách hàng và bên thuê', 'Tôn trọng lợi ích công chúng', 676, 52],
    ['3. Sản phẩm', 'Đạt chuẩn nghề nghiệp cao nhất', 676, 128],
    ['4. Phán đoán', 'Giữ chính trực và độc lập', 676, 204],
    ['5. Quản lý', 'Thúc đẩy quản trị có đạo đức', 356, 204],
    ['6. Nghề nghiệp', 'Giữ uy tín ngành CNPM', 24, 204],
    ['7. Đồng nghiệp', 'Công bằng và hỗ trợ nhau', 24, 128],
    ['8. Bản thân', 'Học tập suốt đời', 24, 52],
  ]
  return (
    <div className="so-do tq-hinh" role="region" aria-label="Tám nguyên tắc đạo đức ACM/IEEE">
      <svg className="tq-minh-hoa" viewBox="0 0 960 272" width="960" height="272" role="img" aria-label="Tám nguyên tắc đạo đức ACM/IEEE lấy lợi ích công chúng làm gốc">
        <rect x="352" y="96" width="256" height="84" rx="8" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2.5" />
        <text x="480" y="128" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--xanh)">Quy tắc ACM / IEEE</text>
        <text x="480" y="156" textAnchor="middle" fontSize="14" fill="currentColor">8 nguyên tắc ứng xử nghề nghiệp</text>

        {ds.map(([ten, phu, x, y, chinh], i) => {
          const hien = i === 0 ? true : i <= 4 ? b >= 2 : b >= 3
          if (!hien) return null
          return (
            <g key={ten} className="tq-hien" transform={`translate(${x} ${y})`}>
              <rect width="260" height="60" rx="6" fill={chinh ? 'var(--nhat)' : 'var(--giay)'} stroke={chinh ? 'var(--xanh)' : 'var(--ke)'} strokeWidth={chinh ? 2.5 : 1.5} />
              <text x="130" y="24" textAnchor="middle" fontSize="15" fontWeight="700" fill={chinh ? 'var(--xanh)' : 'currentColor'}>{ten}</text>
              <text x="130" y="46" textAnchor="middle" fontSize="13" fill="var(--mo)">{phu}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
