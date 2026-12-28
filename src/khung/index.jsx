// Nhập từ một chỗ, ví dụ import { Buoc, Thi, Nho } from '../../khung'
import { createContext, useContext, useState } from 'react'
export { SoDo, LopUML } from './SoDo'
export { C4 } from './C4'

export const BuocHienTai = createContext(1)
export const useBuoc = () => useContext(BuocHienTai)

// <Buoc n={2}><Nho>Chốt yêu cầu trước khi thiết kế.</Nho></Buoc>
export function Buoc({ n, children }) {
  return useBuoc() >= n ? children : null
}

export function Thi({ children }) {
  return <mark>{children}</mark>
}

export function Nho({ children }) {
  return <p className="nho"><strong>Ghi nhớ</strong> {children}</p>
}

export function ViDu({ ten = 'Ví dụ', children }) {
  return <div className="vi-du"><strong>{ten}</strong><div>{children}</div></div>
}

// <BaiMau><ol><li><strong>Ưu điểm</strong>Nhóm dễ theo dõi tiến độ.</li></ol></BaiMau>
export function BaiMau({ children }) {
  return <div className="bai-mau">
    <div className="nhan-bai-mau">Viết vào bài thi</div>
    {children}
  </div>
}

export function DienThoai({ children }) {
  return <div className="dien-thoai"><div className="trinh-duyet">SCB · Đặt sân</div>{children}</div>
}

// <SoSanh cot={['Pha','Việc']} hang={[['Đầu','Hỏi'], { b:2, o:['Sau','Làm'] }]} />
export function SoSanh({ cot, hang }) {
  const buoc = useBuoc()
  return <table className="so-sanh">
    <thead><tr>{cot.map(c => <th key={c}>{c}</th>)}</tr></thead>
    <tbody>{hang.map((h,i) => (h.b || 1) <= buoc &&
      <tr key={i}>{(h.o || h).map((o,j) => <td key={j} data-cot={cot[j]}>{o}</td>)}</tr>
    )}</tbody>
  </table>
}

// <HoiNhanh hoi="Có mấy pha?" luaChon={['Ba','Năm']} dapAn="Năm" />
export function HoiNhanh({ hoi, luaChon, dapAn }) {
  const [chon, dat] = useState(null)
  return <section className="hoi">
    <strong>{hoi}</strong>
    <div className="lua-chon">{luaChon?.map(c => <button type="button" key={c}
      aria-pressed={chon === c} onClick={() => dat(c)}>{c}</button>)}
      <button type="button" aria-expanded={chon !== null} onClick={() => dat(chon === null ? true : null)}>
        {chon === null ? 'Xem đáp án' : 'Ẩn đáp án'}
      </button>
    </div>
    <div aria-live="polite">{chon !== null && <div>{dapAn}</div>}</div>
  </section>
}
