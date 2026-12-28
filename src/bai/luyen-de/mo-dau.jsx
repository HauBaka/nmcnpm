import { Buoc, Nho, SoDo } from '../../khung'
import { DE_THI, CHU_DE } from '../../du-lieu/de-thi'

const tongDe = DE_THI.length

const tanSuat = Object.entries(CHU_DE)
  .map(([id, ten]) => {
    const soDe = DE_THI.filter((de) => de.cau.some((c) => c.chuDe === id)).length
    return { id, ten, soDe }
  })
  .filter((x) => x.soDe > 0)
  .sort((a, b) => b.soDe - a.soDe)

const nhomThucHanh = tanSuat.filter((x) =>
  ['use-case', 'dac-ta', 'test-case', 'giao-dien', 'kien-truc', 'yeu-cau', 'lop-erd', 'ke-hoach'].includes(x.id)
)

export const moDauSlides = [
  {
    id: 'cau-truc-va-tan-suat',
    ten: 'Phần thực hành chiếm hơn nửa số điểm trong cả 8 đề thi',
    nguon: 'Thống kê từ src/du-lieu/de-thi.js và ảnh chụp đề 25h1, 25h1-tn, 24h1',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-hop">
            <h3>Cấu trúc chung của đề thi cuối kỳ</h3>
            <p>
              Các đề có ảnh chụp (25h1, 25h1-tn, 24h1) đều ghi thời gian làm bài là <strong>90 phút</strong> và <strong>không được dùng tài liệu</strong>.
            </p>
            <p>
              <strong>Phần I · Lý thuyết (3 đến 4 điểm):</strong> 2 câu lớn hỏi khái niệm, so sánh quy trình, kiến trúc hoặc kiểm thử. Các bài 1 đến 10 đã có bài mẫu riêng.
            </p>
            <p>
              <strong>Phần II · Thực hành (5 đến 6 điểm):</strong> Cho một tình huống phần mềm mới rồi yêu cầu vẽ sơ đồ, viết đặc tả, thiết kế giao diện hoặc viết test case.
            </p>
            <p>
              <strong>Phần III · Tự đánh giá (1 đến 1,5 điểm):</strong> Hỏi về đồ án nhóm, vai trò từng người, khó khăn và cách xử lý.
            </p>
          </div>
          <Buoc n={2}>
            <Nho>
              Use case, đặc tả, test case và giao diện lặp lại nhiều nhất. Nắm chắc 4 dạng này là giữ được phần lớn điểm thực hành.
            </Nho>
          </Buoc>
        </div>

        <div className="ld-hop">
          <h3>Tần suất dạng câu thực hành qua {tongDe} đề</h3>
          <div className="ld-tan-suat">
            {nhomThucHanh.map((item) => (
              <div className="ld-hang-ts" key={item.id}>
                <span>{item.ten}</span>
                <span className="ld-thanh" aria-hidden="true">
                  <i style={{ width: `${Math.round((item.soDe / tongDe) * 100)}%` }} />
                </span>
                <b>
                  {item.soDe}/{tongDe}
                </b>
              </div>
            ))}
          </div>
          <p className="ld-ghi-chu" style={{ marginTop: 12 }}>
            Số liệu tính trực tiếp từ danh sách {tongDe} đề thi. Phần tự đánh giá xuất hiện ở cả {tongDe}/{tongDe} đề.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'chien-luoc-90-phut',
    ten: 'Chia 90 phút theo điểm và làm câu thực hành theo 4 bước',
    nguon: 'Ảnh chụp đề 25h1, 25h1-tn, 24h1 · Kinh nghiệm làm bài',
    buoc: 2,
    noiDung: (
      <>
        <div className="ld-phut" aria-label="Phân bổ 90 phút làm bài">
          <div className="ld-moc">
            <b>5p</b>
            <span>Đọc đề, gạch từ khóa</span>
          </div>
          <div className="ld-moc">
            <b>20p</b>
            <span>Phần I · Lý thuyết</span>
          </div>
          <div className="ld-moc chinh">
            <b>50p</b>
            <span>Phần II · Thực hành (5–6 điểm)</span>
          </div>
          <div className="ld-moc">
            <b>10p</b>
            <span>Phần III · Tự đánh giá</span>
          </div>
          <div className="ld-moc">
            <b>5p</b>
            <span>Soát khớp tên</span>
          </div>
        </div>

        <Buoc n={2}>
          <SoDo
            ten="Bốn bước làm mỗi câu thực hành"
            w={960}
            h={148}
            nut={{
              doc: { x: 8, y: 16, w: 204, h: 112, ten: '1. Gạch từ khóa', phu: 'Tác nhân, chức năng, mốc số' },
              gia: { x: 256, y: 16, w: 204, h: 112, ten: '2. Chốt giả định', phu: 'Ghi rõ chỗ đề không nói' },
              lam: { x: 504, y: 16, w: 204, h: 112, ten: '3. Viết theo mẫu', loai: 'nhan', phu: 'Sơ đồ, bảng đặc tả, test case' },
              soat: { x: 752, y: 16, w: 200, h: 112, ten: '4. Khớp toàn đề', phu: 'Cùng tên actor, UC, luồng' },
            }}
            noi={[
              { tu: 'doc', den: 'gia' },
              { tu: 'gia', den: 'lam', chay: true },
              { tu: 'lam', den: 'soat' },
            ]}
          />
          <Nho>
            Mọi bài mẫu trong bài này là lời giải gợi ý vừa sức viết tay trong giờ thi, không phải đáp án chính thức của khoa.
          </Nho>
        </Buoc>
      </>
    ),
  },
]
