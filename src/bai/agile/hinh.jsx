import { useBuoc } from '../../khung'
import './bai.css'

const xanh = 'var(--xanh)', nen = 'var(--giay)', the = 'var(--card)', vien = 'var(--edge)', mo = 'var(--ink-2)', loi = 'var(--bad)'

export function BuocViec({ ds, thuTu = true }) {
  const b = useBuoc()
  return <div className="ag-luong">
    {ds.map(([nhan, chiTiet], i) => (
      <div key={i} className="ag-luong-muc" style={{ visibility: i < b ? 'visible' : 'hidden' }}>
        {thuTu && i > 0 && <span className="ag-luong-mui" aria-hidden="true">→</span>}
        <div className="ag-the">
          <strong>{nhan}</strong>
          <div>{chiTiet}</div>
        </div>
      </div>
    ))}
  </div>
}

function Ve({ ten, w = 1000, h, cao = 360, children }) {
  return <div className="so-do" tabIndex={0} role="region" aria-label={ten}>
    <svg
      role="img"
      aria-label={ten}
      viewBox={`0 0 ${w} ${h}`}
      style={{ width: '100%', maxHeight: cao, height: 'auto' }}
      fill="currentColor"
      fontSize="19"
      textAnchor="middle"
    >
      {children}
    </svg>
  </div>
}

export function VongGiuCho() {
  const b = useBuoc()
  return <Ve ten="Vòng lặp phản hồi sớm khi làm tính năng giữ chỗ SCB" w={1000} h={284}>
    <defs>
      <marker id="ag-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
    </defs>

    <g transform="translate(24 32)">
      <rect width="272" height="116" rx="14" fill={the} stroke={xanh} strokeWidth="2.5"/>
      <text x="136" y="42" fontWeight="600">1. Làm bản nhỏ</text>
      <text x="136" y="74" fontSize="17" fill={mo}>Khách chọn sân</text>
      <text x="136" y="100" fontSize="17" fill={mo}>và giữ chỗ 10 phút</text>
    </g>

    {b >= 2 && <>
      <path d="M296 90H356" stroke={xanh} strokeWidth="2.5" markerEnd="url(#ag-m)"/>
      <g transform="translate(364 32)">
        <rect width="272" height="116" rx="14" fill={the} stroke={xanh} strokeWidth="2.5"/>
        <text x="136" y="42" fontWeight="600">2. Cho khách dùng thử</text>
        <text x="136" y="74" fontSize="17" fill={mo}>Khách hỏi: “Còn mấy</text>
        <text x="136" y="100" fontSize="17" fill={mo}>phút để đặt cọc?”</text>
      </g>
    </>}

    {b >= 3 && <>
      <path d="M636 90H696" stroke={xanh} strokeWidth="2.5" markerEnd="url(#ag-m)"/>
      <g transform="translate(704 32)">
        <rect width="272" height="116" rx="14" fill="var(--nen-nut)" stroke={xanh} strokeWidth="2.5"/>
        <text x="136" y="42" fontWeight="600" fill={xanh}>3. Sửa ở vòng sau</text>
        <text x="136" y="74" fontSize="17" fill={mo}>Thêm đồng hồ đếm ngược</text>
        <text x="136" y="100" fontSize="17" fill={mo}>ngay màn hình giữ chỗ</text>
      </g>
      <path d="M840 148V224Q840 236 828 236H512Q500 236 500 224V156" fill="none" stroke={xanh} strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#ag-m)"/>
      <rect x="548" y="218" width="244" height="32" rx="6" fill={nen}/>
      <text x="670" y="240" fontSize="17" fill={xanh}>Mời khách thử lại vòng mới</text>
    </>}
  </Ve>
}

export function VongXP() {
  const b = useBuoc()
  const o = [
    ['1. Chọn câu chuyện', 'Khách muốn cọc bằng ví'],
    ['2. Chia việc & ước lượng', 'Tách tác vụ, chốt lịch'],
    ['3. Làm & ghép liên tục', 'Nhiều bản/ngày, mọi test đạt'],
    ['4. Phát hành nhỏ', 'Giao 2 tuần/lần, đánh giá'],
  ]
  return <Ve ten="Chu trình phát hành ngắn của Extreme Programming" w={1000} h={280}>
    <defs>
      <marker id="ag-xp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
    </defs>

    {o.map(([t, p], i) => b > i && (
      <g key={t} transform={`translate(${16 + i * 248} 36)`}>
        <rect width="224" height="120" rx="14" fill={i === 3 ? 'var(--nen-nut)' : the} stroke={xanh} strokeWidth={i === 3 ? 2.5 : 2}/>
        <text x="112" y="46" fontSize="18" fontWeight="600">{t}</text>
        <text x="112" y="84" fontSize="15" fill={mo}>{p}</text>
        {i > 0 && <path d="M-24 60H-4" stroke={xanh} strokeWidth="2.5" markerEnd="url(#ag-xp)"/>}
      </g>
    ))}

    {b >= 4 && <>
      <path d="M872 156V224Q872 236 860 236H140Q128 236 128 224V164" fill="none" stroke={xanh} strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#ag-xp)"/>
      <rect x="336" y="218" width="328" height="32" rx="6" fill={nen}/>
      <text x="500" y="240" fontSize="17" fill={xanh}>Chọn câu chuyện cho đợt phát hành tiếp</text>
    </>}
  </Ve>
}

export function DonMa() {
  const b = useBuoc()
  return <Ve ten="Minh họa refactoring: gom đoạn tính cọc trùng mà vẫn trả 39.000đ" w={1000} h={272}>
    <defs>
      <marker id="ag-rf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
    </defs>

    <g transform="translate(20 16)">
      <rect width="388" height="240" rx="14" fill={the} stroke={loi} strokeWidth="2" strokeDasharray="6 4"/>
      <text x="194" y="38" fontWeight="600" fill={loi}>Trước khi dọn mã (lặp logic)</text>
      <rect x="24" y="60" width="340" height="64" rx="10" fill={nen} stroke={vien}/>
      <text x="194" y="88" fontSize="16" fontWeight="600">Màn hình Đặt sân</text>
      <text x="194" y="112" fontSize="16" fontFamily="monospace" fill={mo}>coc = tongTien * 0.3</text>
      <rect x="24" y="140" width="340" height="64" rx="10" fill={nen} stroke={vien}/>
      <text x="194" y="168" fontSize="16" fontWeight="600">Màn hình Hủy sân</text>
      <text x="194" y="192" fontSize="16" fontFamily="monospace" fill={mo}>coc = tongTien * 0.3</text>
    </g>

    {b >= 2 && <>
      <path d="M416 136H532" stroke={xanh} strokeWidth="3" markerEnd="url(#ag-rf)"/>
      <text x="476" y="116" fontSize="17" fontWeight="600" fill={xanh}>Refactor</text>
      <g transform="translate(544 16)">
        <rect width="436" height="240" rx="14" fill={the} stroke={xanh} strokeWidth="2.5"/>
        <text x="218" y="38" fontWeight="600" fill={xanh}>Sau khi dọn mã (gọi 1 hàm)</text>
        <rect x="28" y="60" width="380" height="56" rx="10" fill="var(--nen-nut)" stroke={xanh} strokeWidth="2"/>
        <text x="218" y="94" fontSize="17" fontFamily="monospace" fontWeight="600">tinhCoc(don) → 39.000đ</text>
        <rect x="28" y="140" width="176" height="64" rx="10" fill={nen} stroke={vien}/>
        <text x="116" y="168" fontSize="16" fontWeight="600">Đặt sân</text>
        <text x="116" y="192" fontSize="15" fill={mo}>gọi tinhCoc()</text>
        <rect x="232" y="140" width="176" height="64" rx="10" fill={nen} stroke={vien}/>
        <text x="320" y="168" fontSize="16" fontWeight="600">Hủy sân</text>
        <text x="320" y="192" fontSize="15" fill={mo}>gọi tinhCoc()</text>
      </g>
    </>}

    {b >= 3 && (
      <g transform="translate(580 226)">
        <text x="180" y="14" fontSize="16" fontWeight="600" fill={xanh}>Chạy lại test: cả hai nơi vẫn trả đúng 39.000đ</text>
      </g>
    )}
  </Ve>
}

export function LapTrinhCap() {
  const b = useBuoc()
  return <Ve ten="Lập trình cặp và đổi cặp để chia sẻ hiểu biết về mã nguồn" w={1000} h={268}>
    <defs>
      <marker id="ag-cp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
    </defs>

    <g transform="translate(20 20)">
      <rect width="292" height="168" rx="14" fill={the} stroke={xanh} strokeWidth="2.5"/>
      <text x="146" y="38" fontWeight="600" fill={xanh}>Cặp 1 · Tuân &amp; Toàn</text>
      <rect x="24" y="56" width="112" height="44" rx="8" fill={nen} stroke={vien}/>
      <text x="80" y="84" fontSize="16">Tuân viết mã</text>
      <rect x="156" y="56" width="112" height="44" rx="8" fill={nen} stroke={vien}/>
      <text x="212" y="84" fontSize="16">Toàn rà ngay</text>
      <text x="146" y="138" fontSize="16" fill={mo}>Bắt lỗi thiếu dấu = ở ví</text>
    </g>

    {b >= 2 && <>
      <path d="M312 104H360" stroke={xanh} strokeWidth="2.5" markerEnd="url(#ag-cp)"/>
      <text x="336" y="84" fontSize="15" fill={xanh}>Đổi cặp</text>
      <g transform="translate(368 20)">
        <rect width="292" height="168" rx="14" fill={the} stroke={xanh} strokeWidth="2.5"/>
        <text x="146" y="38" fontWeight="600" fill={xanh}>Cặp 2 · Toàn &amp; Đăng</text>
        <rect x="24" y="56" width="112" height="44" rx="8" fill={nen} stroke={vien}/>
        <text x="80" y="84" fontSize="16">Toàn giải thích</text>
        <rect x="156" y="56" width="112" height="44" rx="8" fill={nen} stroke={vien}/>
        <text x="212" y="84" fontSize="16">Đăng sửa UI</text>
        <text x="146" y="138" fontSize="16" fill={mo}>Cùng sửa thông báo cọc</text>
      </g>
    </>}

    {b >= 3 && <>
      <path d="M660 104H704" stroke={xanh} strokeWidth="2.5" markerEnd="url(#ag-cp)"/>
      <g transform="translate(712 20)">
        <rect width="268" height="168" rx="14" fill="var(--nen-nut)" stroke={xanh} strokeWidth="2.5"/>
        <text x="134" y="42" fontWeight="600" fill={xanh}>Sở hữu tập thể</text>
        <text x="134" y="82" fontSize="16" fill={mo}>Khi một người nghỉ,</text>
        <text x="134" y="110" fontSize="16" fill={mo}>vẫn có người hiểu cả</text>
        <text x="134" y="138" fontSize="16" fill={mo}>quy tắc lẫn giao diện.</text>
      </g>
    </>}

    <text x="500" y="236" fontSize="17" fill={mo}>Rà tại chỗ khuyến khích dọn mã; năng suất cặp có thể tương đương hai người làm riêng.</text>
  </Ve>
}

export function VaiTroScrum() {
  const b = useBuoc()
  const vai = [
    {
      ten: 'Product Owner (PO)',
      phu: 'Đại diện nhu cầu nghiệp vụ',
      viec: ['Xếp ưu tiên Product Backlog', 'Làm rõ tiêu chí chấp nhận', 'Duyệt kết quả cuối sprint'],
    },
    {
      ten: 'Scrum Master (SM)',
      phu: 'Giữ nhịp quy trình Scrum',
      viec: ['Hướng dẫn cách làm Scrum', 'Gỡ vướng và chắn gián đoạn', 'Không giao việc như sếp'],
    },
    {
      ten: 'Development Team',
      phu: 'Tối đa 7 người, tự tổ chức',
      viec: ['Tự ước lượng & chọn việc', 'Xây phần mềm chạy được', 'Viết tài liệu cần thiết'],
    },
  ]
  return <Ve ten="Ba vai trò song song trong Scrum: Product Owner, Scrum Master và Development Team" w={1000} h={272}>
    {vai.map((v, i) => b > i && (
      <g key={v.ten} transform={`translate(${16 + i * 328} 12)`}>
        <rect width="312" height="248" rx="14" fill={the} stroke={xanh} strokeWidth="2.5"/>
        <rect width="312" height="52" rx="14" fill="var(--nen-nut)"/>
        <text x="156" y="34" fontSize="19" fontWeight="600" fill={xanh}>{v.ten}</text>
        <text x="156" y="82" fontSize="16" fontWeight="600">{v.phu}</text>
        <path d="M28 100H284" stroke={vien}/>
        {v.viec.map((dong, j) => (
          <text key={dong} x="156" y={134 + j * 36} fontSize="16" fill={mo}>{dong}</text>
        ))}
      </g>
    ))}
  </Ve>
}

export function Sprint() {
  const b = useBuoc()
  const cot = [
    { ten: 'Product Backlog', phu: 'PO xếp ưu tiên', thePhu: ['Ghép đội', 'Báo cáo doanh thu'] },
    { ten: 'Sprint Backlog', phu: 'Nhóm chọn việc', thePhu: ['Khóa khung giờ'] },
    { ten: 'Đang làm · Sprint', phu: 'Lập trình & thử', thePhu: ['Tìm sân trống'] },
    { ten: 'Xong · Increment', phu: 'Có thể bàn giao', thePhu: ['Đăng nhập ví'] },
  ]
  return <Ve ten="Bảng Scrum với thẻ Cọc bằng ví di chuyển từ Product Backlog đến Increment" w={1000} h={300}>
    <defs>
      <marker id="ag-sp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
    </defs>

    {cot.map((c, i) => (
      <g key={c.ten} transform={`translate(${16 + i * 248} 8)`}>
        <rect width="224" height="216" rx="12" fill={the} stroke={vien} strokeWidth="2"/>
        <rect width="224" height="48" rx="12" fill="var(--nen-nut)"/>
        <text x="112" y="24" fontSize="17" fontWeight="600" fill={xanh}>{c.ten}</text>
        <text x="112" y="42" fontSize="13" fill={mo}>{c.phu}</text>
        {c.thePhu.map((t, j) => (
          <g key={t} transform={`translate(16 ${122 + j * 44})`}>
            <rect width="192" height="36" rx="8" fill={nen} stroke={vien}/>
            <text x="96" y="24" fontSize="15" fill={mo}>{t}</text>
          </g>
        ))}
        {i > 0 && <text x="-12" y="108" fontSize="22" fill={xanh} fontWeight="700">→</text>}
      </g>
    ))}

    {/* Thẻ nổi bật di chuyển qua 4 cột */}
    <g style={{ transform: `translateX(${32 + (b - 1) * 248}px)`, transition: 'transform .35s ease-out' }}>
      <rect y="68" width="192" height="44" rx="8" fill={xanh}/>
      <text x="96" y="96" fill={nen} fontSize="17" fontWeight="600">Cọc bằng ví</text>
    </g>

    {b === 4 && <>
      <path d="M872 224V264Q872 276 860 276H140Q128 276 128 264V232" fill="none" stroke={xanh} strokeWidth="2.5" markerEnd="url(#ag-sp)"/>
      <rect x="260" y="258" width="480" height="32" rx="6" fill={nen}/>
      <text x="500" y="280" fontSize="16" fill={xanh}>Sprint Review · Khách muốn xem thêm hạn giữ chỗ</text>
    </>}
  </Ve>
}

export function Poker() {
  const b = useBuoc()
  const nguoi = ['Tuân', 'Đăng', 'Bảo']
  const diem = [3, 5, 13]
  const giaiThich = [
    'Mỗi người tự ước lượng và úp một lá bài để tránh bị ý kiến đầu tiên chi phối.',
    'Cùng lật bài: Tuân chỉ tính dùng lại hàm ví (3 điểm), Bảo tính thêm phần sửa dữ liệu cũ (13 điểm).',
    'Sau khi làm rõ phần dữ liệu cần sửa, cả nhóm bầu lại và cùng chốt 5 điểm.',
  ]
  return <div className="ag-poker">
    {nguoi.map((t, i) => (
      <div key={t} className="ag-poker-la">
        <div className="ag-poker-so">{b === 1 ? '?' : b === 2 ? diem[i] : 5}</div>
        <strong>{t}</strong>
      </div>
    ))}
    <div className="ag-poker-giai">{giaiThich[b - 1]}</div>
  </div>
}

export function ConLai() {
  const b = useBuoc()
  return <Ve ten="Biểu đồ burndown: việc còn lại giảm từ 8 xuống 5, chững một ngày rồi về 0" w={960} h={256}>
    <path d="M112 20V196H888M104 28H112M104 92H112" stroke="currentColor" fill="none" strokeWidth="2"/>
    <text x="52" y="36">8 điểm</text>
    <text x="52" y="100">5 điểm</text>
    <text x="80" y="204">0</text>
    <path d="M112 28L832 196" stroke={mo} strokeDasharray="6 8" fill="none" strokeWidth="2"/>
    <path d={['M112 28L352 92', 'M112 28L352 92H592', 'M112 28L352 92H592L832 196'][b - 1]} fill="none" stroke={xanh} strokeWidth="5"/>
    {[28, 92, 92, 196].map((y, i) => (
      <g key={i}>
        <text x={112 + 240 * i} y="232">{i ? 'Ngày ' + i : 'Đầu kỳ'}</text>
        {i <= b && <circle cx={112 + 240 * i} cy={y} r="7" fill={xanh}/>}
      </g>
    ))}
    {b >= 2 && <text x="484" y="64" fill={xanh} fontWeight="600">Chưa xong thêm việc</text>}
  </Ve>
}

export function MoHinhIBM() {
  const b = useBuoc()
  return <Ve ten="Ba phạm vi mở rộng Agile theo mô hình IBM" w={1000} h={316} cao={330}>
    {/* Vòng ngoài: Agility at scale */}
    {b >= 3 && (
      <g>
        <rect x="24" y="12" width="952" height="292" rx="20" fill={the} stroke={vien} strokeWidth="2.5"/>
        <text x="56" y="48" textAnchor="start" fontWeight="600" fill={xanh}>3. Agility at scale</text>
        <text x="944" y="48" textAnchor="end" fontSize="16" fill={mo}>Quy mô lớn, phân tán địa lý, quy định &amp; độ phức tạp tổ chức</text>
      </g>
    )}
    {/* Vòng giữa: Disciplined agile delivery */}
    {b >= 2 && (
      <g>
        <rect x="64" y="76" width="872" height="204" rx="16" fill={nen} stroke={xanh} strokeWidth="2" strokeDasharray="6 4"/>
        <text x="96" y="112" textAnchor="start" fontWeight="600" fill={xanh}>2. Disciplined agile delivery</text>
        <text x="904" y="112" textAnchor="end" fontSize="16" fill={mo}>Quản lý toàn bộ vòng đời bàn giao, cân bằng giá trị và rủi ro</text>
      </g>
    )}
    {/* Lõi trong: Core agile development */}
    <g>
      <rect x="108" y="140" width="784" height="116" rx="14" fill="var(--nen-nut)" stroke={xanh} strokeWidth="3"/>
      <text x="500" y="184" fontSize="21" fontWeight="600" fill={xanh}>1. Core agile development</text>
      <text x="500" y="220" fontSize="17" fill={mo}>Nhóm nhỏ tự tổ chức, tập trung xây phần mềm có giá trị</text>
    </g>
  </Ve>
}

export function NhieuNhom() {
  const b = useBuoc()
  return <Ve ten="Phối hợp nhiều nhóm Scrum qua Scrum of Scrums và Release alignment" w={1000} h={288}>
    <defs>
      <marker id="ag-nn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1L10 5L0 9Z" fill={xanh}/>
      </marker>
    </defs>

    <g transform="translate(20 20)">
      <rect width="256" height="96" rx="12" fill={the} stroke={xanh} strokeWidth="2"/>
      <text x="128" y="38" fontWeight="600">Nhóm Đặt sân</text>
      <text x="128" y="70" fontSize="16" fill={mo}>PO riêng · SM riêng</text>
    </g>
    <g transform="translate(20 164)">
      <rect width="256" height="96" rx="12" fill={the} stroke={xanh} strokeWidth="2"/>
      <text x="128" y="38" fontWeight="600">Nhóm Ví</text>
      <text x="128" y="70" fontSize="16" fill={mo}>PO riêng · SM riêng</text>
    </g>

    {b >= 2 && <>
      <path d="M276 68H324Q336 68 336 80V128Q336 140 348 140H372" fill="none" stroke={xanh} strokeWidth="2.5" markerEnd="url(#ag-nn)"/>
      <path d="M276 212H324Q336 212 336 200V152Q336 140 348 140H372" fill="none" stroke={xanh} strokeWidth="2.5" markerEnd="url(#ag-nn)"/>
      <g transform="translate(380 84)">
        <rect width="248" height="112" rx="14" fill={the} stroke={xanh} strokeWidth="2.5"/>
        <text x="124" y="38" fontWeight="600" fill={xanh}>Scrum of Scrums</text>
        <text x="124" y="68" fontSize="16" fill={mo}>Đại diện gặp hằng ngày</text>
        <text x="124" y="94" fontSize="16" fill={mo}>gỡ việc phụ thuộc nhau</text>
      </g>
    </>}

    {b >= 3 && <>
      <path d="M628 140H688" stroke={xanh} strokeWidth="2.5" markerEnd="url(#ag-nn)"/>
      <g transform="translate(696 84)">
        <rect width="284" height="112" rx="14" fill="var(--nen-nut)" stroke={xanh} strokeWidth="2.5"/>
        <text x="142" y="38" fontWeight="600" fill={xanh}>Release alignment</text>
        <text x="142" y="68" fontSize="16" fill={mo}>Hẹn cùng ngày ghép bản</text>
        <text x="142" y="94" fontSize="16" fill={mo}>Demo 1 lượt cọc cho chủ sân</text>
      </g>
    </>}
  </Ve>
}
