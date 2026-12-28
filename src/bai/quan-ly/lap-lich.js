// Thuật toán đường găng (CPM) tính thời điểm sớm/muộn và ba loại thời gian dự trữ.

export const BAI_TAP_12 = [
  { id: 'A', truoc: [], ngay: 3 },
  { id: 'B', truoc: [], ngay: 2 },
  { id: 'C', truoc: ['A'], ngay: 4 },
  { id: 'D', truoc: ['A'], ngay: 2 },
  { id: 'G', truoc: ['C'], ngay: 3 },
  { id: 'H', truoc: ['B', 'D', 'G'], ngay: 6 },
  { id: 'F', truoc: ['C'], ngay: 9 },
  { id: 'I', truoc: ['H'], ngay: 5 },
  { id: 'K', truoc: ['I'], ngay: 6 },
  { id: 'L', truoc: ['I'], ngay: 5 },
  { id: 'M', truoc: ['F', 'K', 'L'], ngay: 7 },
  { id: 'N', truoc: ['F', 'K'], ngay: 10 },
]

export function tinhCPM(danhSach) {
  const goc = new Map(danhSach.map(v => [v.id, v]))
  const sau = new Map(danhSach.map(v => [v.id, []]))
  const bacVao = new Map(danhSach.map(v => [v.id, v.truoc.length]))

  for (const v of danhSach) {
    for (const p of v.truoc) {
      if (!goc.has(p)) throw new Error('Thiếu công việc phụ thuộc: ' + p)
      sau.get(p).push(v.id)
    }
  }

  // Sắp xếp topo (Kahn)
  const hangDoi = danhSach.filter(v => bacVao.get(v.id) === 0).map(v => v.id)
  const thuTu = []
  while (hangDoi.length) {
    const id = hangDoi.shift()
    thuTu.push(id)
    for (const ke of sau.get(id)) {
      bacVao.set(ke, bacVao.get(ke) - 1)
      if (bacVao.get(ke) === 0) hangDoi.push(ke)
    }
  }
  if (thuTu.length !== danhSach.length) throw new Error('Đồ thị công việc có chu trình')

  // Lượt đi (Forward pass)
  const kq = new Map()
  for (const id of thuTu) {
    const v = goc.get(id)
    const es = v.truoc.length ? Math.max(...v.truoc.map(p => kq.get(p).ef)) : 0
    kq.set(id, { ...v, sau: sau.get(id), es, ef: es + v.ngay })
  }
  const tongNgay = Math.max(...[...kq.values()].map(v => v.ef))

  // Lượt về (Backward pass)
  for (const id of [...thuTu].reverse()) {
    const v = kq.get(id)
    const lf = v.sau.length ? Math.min(...v.sau.map(ke => kq.get(ke).ls)) : tongNgay
    v.lf = lf
    v.ls = lf - v.ngay
  }

  // Tính ba loại dự trữ: toàn phần (TF), tự do (FF), độc lập (IF)
  for (const v of kq.values()) {
    const minEsSau = v.sau.length ? Math.min(...v.sau.map(ke => kq.get(ke).es)) : tongNgay
    const maxLfTruoc = v.truoc.length ? Math.max(...v.truoc.map(p => kq.get(p).lf)) : 0
    v.duTruToanPhan = v.ls - v.es
    v.duTruTuDo = minEsSau - v.ef
    v.duTruDocLap = Math.max(0, minEsSau - maxLfTruoc - v.ngay)
    v.gang = v.duTruToanPhan === 0
  }

  const viec = danhSach.map(v => kq.get(v.id))
  const duongGang = thuTu.filter(id => kq.get(id).gang)
  const theoId = Object.fromEntries(viec.map(v => [v.id, v]))
  return { tongNgay, duongGang, viec, theoId }
}
