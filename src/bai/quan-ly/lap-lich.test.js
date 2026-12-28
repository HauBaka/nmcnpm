import test from 'node:test'
import assert from 'node:assert/strict'
import { BAI_TAP_12, tinhCPM } from './lap-lich.js'

test('Tính CPM cho bài tập lập lịch 12 công việc', () => {
  const { tongNgay, duongGang, theoId } = tinhCPM(BAI_TAP_12)
  assert.equal(tongNgay, 37)
  assert.deepEqual(duongGang, ['A', 'C', 'G', 'H', 'I', 'K', 'N'])

  for (const id of duongGang) {
    assert.equal(theoId[id].duTruToanPhan, 0, id + ' phải có TF = 0')
    assert.equal(theoId[id].duTruTuDo, 0, id + ' phải có FF = 0')
    assert.equal(theoId[id].duTruDocLap, 0, id + ' phải có IF = 0')
  }

  // Kiểm tra các công việc không găng: B, D, F, L, M
  assert.deepEqual(
    { es: theoId.B.es, ef: theoId.B.ef, ls: theoId.B.ls, lf: theoId.B.lf, tf: theoId.B.duTruToanPhan, ff: theoId.B.duTruTuDo, ind: theoId.B.duTruDocLap },
    { es: 0, ef: 2, ls: 8, lf: 10, tf: 8, ff: 8, ind: 8 }
  )
  assert.deepEqual(
    { es: theoId.D.es, ef: theoId.D.ef, ls: theoId.D.ls, lf: theoId.D.lf, tf: theoId.D.duTruToanPhan, ff: theoId.D.duTruTuDo, ind: theoId.D.duTruDocLap },
    { es: 3, ef: 5, ls: 8, lf: 10, tf: 5, ff: 5, ind: 5 }
  )
  assert.deepEqual(
    { es: theoId.F.es, ef: theoId.F.ef, ls: theoId.F.ls, lf: theoId.F.lf, tf: theoId.F.duTruToanPhan, ff: theoId.F.duTruTuDo, ind: theoId.F.duTruDocLap },
    { es: 7, ef: 16, ls: 18, lf: 27, tf: 11, ff: 11, ind: 11 }
  )
  assert.deepEqual(
    { es: theoId.L.es, ef: theoId.L.ef, ls: theoId.L.ls, lf: theoId.L.lf, tf: theoId.L.duTruToanPhan, ff: theoId.L.duTruTuDo, ind: theoId.L.duTruDocLap },
    { es: 21, ef: 26, ls: 25, lf: 30, tf: 4, ff: 1, ind: 1 }
  )
  assert.deepEqual(
    { es: theoId.M.es, ef: theoId.M.ef, ls: theoId.M.ls, lf: theoId.M.lf, tf: theoId.M.duTruToanPhan, ff: theoId.M.duTruTuDo, ind: theoId.M.duTruDocLap },
    { es: 27, ef: 34, ls: 30, lf: 37, tf: 3, ff: 3, ind: 0 }
  )
})
