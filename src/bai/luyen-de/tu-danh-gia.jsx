import { Buoc, Thi, BaiMau, Nho } from '../../khung'

export const tuDanhGiaSlides = [
  {
    id: 'tdg-vai-tro-dong-gop',
    ten: 'Tự đánh giá · Dạng 1: Vai trò, đóng góp cá nhân, sở thích và seminar',
    nguon: 'Đề 24h1/III.a–b, 23h1/III.a, 25h1-tn/III.a–b · Phân tích SCB mục 1',
    thi: ['24h1/III.a', '24h1/III.b', '23h1/III.a', '25h1-tn/III.a', '25h1-tn/III.b'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-hop">
            <h3>Khung trả lời (3 ý ngắn, rõ)</h3>
            <ol className="ld-buoc-nghi">
              <li>
                <strong>Cả nhóm:</strong> ghi đủ tên từng thành viên và vai trò chính.
              </li>
              <li>
                <strong>Đóng góp cá nhân:</strong> nêu 2–3 <Thi>thành phẩm cụ thể</Thi> (tài liệu, màn hình, API, kịch bản test...) kèm phần trăm đóng góp thật.
              </li>
              <li>
                <strong>Sở thích / Seminar:</strong> chọn 1 vai trò hợp thế mạnh kèm lý do; nếu hỏi seminar thì nêu tên chủ đề và 3 ý chính.
              </li>
            </ol>
          </div>
          <div className="ld-loi">
            <strong>Lưu ý:</strong> Viết bằng trải nghiệm thật của bạn, không chép nguyên ví dụ bên cạnh.
          </div>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Ví dụ gắn SCB &amp; chỗ tự điền</h3>
              <p>
                <strong>Phân công SCB (5 người):</strong> Hậu (PO, SM, Test), Tuân &amp; Toàn (Backend), Bảo (CSDL), Đăng (Frontend).
              </p>
              <p>
                <strong>Thành phẩm mẫu:</strong> PO/SM/Test (Backlog, kịch bản test, Postman); Backend (kiến trúc, API, unit test); CSDL (ERD, SQL); Frontend (wireframe, React).
              </p>
              <p className="ld-dien">
                <strong>Tự điền:</strong> Vai trò của tôi là [____], đóng góp [__%]. Thành phẩm chính: [____]. Tôi thích vai trò [____] vì [____].
              </p>
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'tdg-kho-khan-lam-viec-nhom',
    ten: 'Tự đánh giá · Dạng 2: Khó khăn, cách xử lý và cách làm việc nhóm',
    nguon: 'Đề 25h1/III.a–b, 23h2/III, 22h3-a/III · Phân tích SCB mục 1',
    thi: ['25h1/III.a', '25h1/III.b', '23h2/III', '22h3-a/III'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-hop">
            <h3>Khung trả lời (tình huống → giải pháp → bài học)</h3>
            <ol className="ld-buoc-nghi">
              <li>
                <strong>Khó khăn lớn nhất:</strong> chọn 1 khó khăn tổ chức (phân tải, lịch thi) và 1 bài toán kỹ thuật cốt lõi.
              </li>
              <li>
                <strong>Nếu là trưởng nhóm:</strong> nêu cách <Thi>chia lại việc, dùng kiểm thử tự động và chốt thứ tự cắt giảm phạm vi</Thi> để giữ luồng chính.
              </li>
              <li>
                <strong>Giao tiếp nhóm:</strong> nhịp họp sprint, công cụ quản lý task, quy tắc review code và 1 bài học rút ra.
              </li>
            </ol>
          </div>
          <div className="ld-loi">
            <strong>Tránh kể lỗi suông:</strong> Chuyển điểm yếu của đồ án thành "bài học rút ra" cho dự án sau thay vì chê nhóm.
          </div>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Ví dụ theo SCB &amp; chỗ tự điền</h3>
              <p>
                <strong>Rủi ro dự kiến ở SCB:</strong> FE dồn 1 người, quản lý + test dồn 1 người, trễ lịch thi; kỹ thuật khó là chống đặt trùng và giữ ví nhất quán.
              </p>
              <p>
                <strong>Cách xử lý:</strong> chia bớt subtask FE, tăng unit test + CI, lập lịch 70% quỹ giờ, cắt tính năng theo thứ tự 5 → 4. Họp Scrum 5 sprint qua Meet, quản lý trên Jira, GitHub (PR ≥1 review + CI xanh).
              </p>
              <p className="ld-dien">
                <strong>Tự điền:</strong> Khó khăn nhóm tôi gặp là [____] (effort: [____]). Cách xử lý là [____], bài học là [____].
              </p>
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'tdg-ap-dung-va-tieng-anh',
    ten: 'Tự đánh giá · Dạng 3: Áp dụng kiến thức môn học qua 4 pha đồ án',
    nguon: 'Đề 23h1/III.b · Phân tích SCB mục 1',
    thi: ['23h1/III.b'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot">
        <BaiMau>
          <ol>
            <li>
              <strong>Phân tích</strong>
              Xác định bên liên quan, viết FR/NFR có ngưỡng đo, vẽ Use Case và đặc tả luồng chính, luồng ngoại lệ.
            </li>
            <li>
              <strong>Thiết kế</strong>
              Vẽ ERD/Class Diagram, chọn kiến trúc phân tầng và phác thảo wireframe các màn hình chính.
            </li>
            <li>
              <strong>Cài đặt &amp; quản lý</strong>
              Chạy Scrum theo sprint, tách nhánh Git, bắt buộc <Thi>PR review và CI</Thi> trước khi gộp nhánh.
            </li>
            <li>
              <strong>Kiểm thử</strong>
              Áp dụng phân vùng tương đương, giá trị biên, đặt đồng thời, hồi quy và tiêu chí DoD.
            </li>
          </ol>
        </BaiMau>

        <p className="ld-dien">
          <strong>Bài học của bạn:</strong> Trong 4 pha trên, phần giúp nhóm tôi đỡ sửa lại nhiều nhất là [________].
        </p>
      </div>
    ),
  },
  {
    id: 'tdg-tieng-anh-150-tu',
    ten: 'Tự đánh giá · Dạng 3 (tiếp): Bài viết tiếng Anh 150 từ (3 điều học được)',
    nguon: 'Đề 22h3-b/3 · Phân tích SCB mục 1',
    thi: ['22h3-b/3'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Thay phần trong ngoặc vuông bằng tên dự án và tính năng thật của bạn để bài viết tự nhiên và vừa khoảng 130–160 từ.
        </p>

        <BaiMau>
          <p>
            During our <strong>[project name]</strong> project, I learned three practical lessons from Software Engineering.
          </p>
          <ol>
            <li>
              <strong>First</strong>
              Writing clear <Thi>functional and measurable non-functional requirements</Thi> early prevents misunderstandings later.
            </li>
            <li>
              <strong>Second</strong>
              Careful <Thi>architecture and database design</Thi> protects data integrity, especially for concurrent actions such as [your feature, e.g., booking/payment].
            </li>
            <li>
              <strong>Third</strong>
              Working in <Thi>Scrum sprints with PR reviews, CI, and boundary testing</Thi> keeps code quality stable even under tight deadlines.
            </li>
          </ol>
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'tdg-ai-va-junior-dev',
    ten: 'Tự đánh giá · Dạng 4: AI Agent, kỹ năng Junior Dev và giới hạn của AI',
    nguon: 'Đề 26h1/III.1, III.2, III.3 · Phân tích SCB mục 1',
    thi: ['26h1/III.1', '26h1/III.2', '26h1/III.3'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-hop">
            <h3>III.1 · AI Agent trong đồ án</h3>
            <p>
              Nói thẳng đồ án có tích hợp AI Agent vào sản phẩm không; phân biệt AI hỗ trợ lúc code với AI Agent chạy trong sản phẩm, rồi đề xuất 1 tính năng sát nghiệp vụ.
            </p>
            <p>
              <strong>Ví dụ SCB:</strong> Chưa tích hợp (chỉ dùng AI soát unit test). Đề xuất: <Thi>AI Agent gợi ý sân trống gần nhất</Thi> hoặc tự ghép đội cho đơn đã cọc.
            </p>
            <p className="ld-dien">
              <strong>Tự điền:</strong> Đồ án tôi [đã / chưa] dùng AI Agent. Nếu tích hợp, AI Agent sẽ [____].
            </p>
          </div>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>III.2 &amp; III.3 · Kỹ năng Junior Dev &amp; chỗ AI còn khó</h3>
              <p>
                <strong>Cần dịch chuyển sang:</strong> <Thi>phân tích nghiệp vụ</Thi> (QĐ1–QĐ7), xử lý đồng thời và toàn vẹn dữ liệu (<code style={{ fontSize: '0.9em' }}>lock_wallets</code>, <code style={{ fontSize: '0.9em' }}>uq_no_double_booking</code>), review PR và test case biên.
              </p>
              <p>
                <strong>AI hiện gặp khó:</strong> <Thi>chốt phạm vi và cắt tính năng khi trễ hạn</Thi> (cắt 5 → 4 giữ luồng chính), xử lý rủi ro con người và chịu trách nhiệm quyết định nghiệp vụ.
              </p>
            </div>
            <Nho>
              Luôn gắn câu trả lời về AI với 1 ví dụ cụ thể trong đồ án của bạn.
            </Nho>
          </div>
        </Buoc>
      </div>
    ),
  },
]
