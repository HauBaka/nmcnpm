import { DE_THI, CHU_DE } from './du-lieu/de-thi'

export const baiHoc = Object.values(import.meta.glob('./bai/*/index.jsx', { eager: true }))
  .map(m => m.default ?? m).sort((a,b) => a.so - b.so)

export const cauHoi = new Map()
for (const de of DE_THI) {
  for (const c of de.cau) {
    const ma = de.ma + '/' + c.cau
    cauHoi.set(ma, { ...c, ma, de, lienKet: [] })
  }
}

export const link = (bai, slide = bai.slides[0]) => '#/' + bai.id + '/' + slide.id
export const linkVideo = bai => '#/' + bai.id + '/video'
for (const bai of baiHoc) {
  for (const s of bai.slides) {
    for (const ma of s.thi ?? []) {
      cauHoi.get(ma)?.lienKet.push({ ten: s.tomTat ?? s.ten, bai, href: link(bai,s) })
    }
  }
}

const cau = [...cauHoi.values()]
const dem = ds => new Set(ds.map(c => c.de.ma)).size
export const chuDe = Object.entries(CHU_DE).map(([id,ten]) => {
  const ds = cau.filter(c => c.chuDe === id)
  return { id, ten, ds, soDe: dem(ds) }
}).sort((a,b) => b.soDe - a.soDe)

// Chủ đề và câu kiêm nhiều bài dùng để đếm cả các bài chưa soạn.
// Liên kết tới từng slide luôn lấy từ thi.
export const mucLuc = [
  ['Tổng quan CNPM', 'vai-tro', '25h1-tn/I.1a'],
  ['Quy trình phần mềm', 'quy-trinh', 'so-sanh-quy-trinh'],
  ['Quản lý dự án', 'ke-hoach', '25h1/I.1a', '25h1/I.1b'],
  ['Kỹ thuật yêu cầu', 'yeu-cau'],
  ['Mô hình hoá UML và C4', 'use-case', 'dac-ta', 'lop-erd'],
  ['Thiết kế kiến trúc', 'kien-truc'],
  ['Thiết kế hướng đối tượng', 'lop-erd'],
  ['Giao diện người dùng', 'giao-dien'],
  ['Kiểm thử', 'v-model', 'pha-kiem-thu', 'test-case', '26h1/I.2'],
  ['Phương pháp linh hoạt', 'scrum-xp', 'so-sanh-quy-trinh'],
  ['Luyện đề', 'tu-danh-gia'],
].map(([ten,...ma],i) => {
  const bai = baiHoc.find(b => b.so === i + 1)
  const ds = cau.filter(c => ma.includes(c.chuDe) || ma.includes(c.ma) ||
    c.lienKet.some(l => l.bai === bai))
  return { ten: bai?.ten ?? ten, so: i + 1, bai, soDe: dem(ds) }
})
