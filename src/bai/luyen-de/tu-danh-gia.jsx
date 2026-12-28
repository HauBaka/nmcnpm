import { Buoc, Thi, Nho } from '../../khung'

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
                <strong>Cả nhóm:</strong> liệt kê tên từng thành viên và vai trò chính (đừng bỏ sót ai).
              </li>
              <li>
                <strong>Đóng góp của bạn:</strong> nêu 2–3 <Thi>thành phẩm cụ thể</Thi> bạn trực tiếp làm (tài liệu, màn hình, API, kịch bản test...) kèm phần trăm đóng góp thật.
              </li>
              <li>
                <strong>Sở thích / Seminar:</strong> chọn 1 vai trò hợp thế mạnh kèm lý do; nếu đề hỏi seminar thì nêu tên chủ đề và 3 ý cốt lõi nhóm đã trình bày.
              </li>
            </ol>
          </div>
          <div className="ld-loi">
            <strong>Lưu ý quan trọng:</strong> Viết bằng trải nghiệm thật của bạn trong đồ án. Đừng học thuộc ví dụ bên cạnh để chép y nguyên vào bài thi.
          </div>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Ví dụ gắn SCB &amp; chỗ trống tự điền</h3>
              <p>
                <strong>Phân công SCB (5 người):</strong> Hậu (PO, SM, Kiểm thử), Tuân &amp; Toàn (Backend), Bảo (CSDL), Đăng (Frontend).
              </p>
              <p>
                <strong>Thành phẩm theo vai trò:</strong> PO/SM/Test (Backlog, kịch bản test, Postman); Backend (kiến trúc, API, unit test); CSDL (ERD, ràng buộc SQL, seed); Frontend (wireframe, prototype, giao diện React).
              </p>
              <p className="ld-dien">
                <strong>Bạn tự điền:</strong> Vai trò của tôi là [________], đóng góp khoảng [__%]. Thành phẩm tôi trực tiếp làm gồm [________]. Tôi thích vai trò [________] vì [________]. Chủ đề seminar của nhóm là [________] với 3 điểm chính: [________].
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
                <strong>Khó khăn lớn nhất:</strong> chọn 1 khó khăn tổ chức (phân tải, lịch thi) và 1 bài toán kỹ thuật cốt lõi của đồ án.
              </li>
              <li>
                <strong>Nếu là trưởng nhóm:</strong> nêu rõ cách <Thi>chia lại việc, dùng kiểm thử tự động và chốt thứ tự cắt giảm phạm vi</Thi> để giữ luồng chính.
              </li>
              <li>
                <strong>Cách làm việc &amp; giao tiếp:</strong> nêu nhịp họp sprint, công cụ quản lý task, quy tắc review code và 1 bài học rút ra.
              </li>
            </ol>
          </div>
          <div className="ld-loi">
            <strong>Tránh kể lỗi suông:</strong> Đừng liệt kê điểm yếu của đồ án để chê nhóm; hãy chuyển sang dạng "bài học rút ra" cho dự án sau.
          </div>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Ví dụ theo SCB (rủi ro dự kiến) &amp; chỗ tự điền</h3>
              <p>
                <strong>Rủi ro dự kiến &amp; kỹ thuật ở SCB:</strong> Frontend dồn 1 người, quản lý + test dồn 1 người, trễ lịch thi; kỹ thuật khó là chống đặt trùng và giữ ví nhất quán.
              </p>
              <p>
                <strong>Cách xử lý &amp; giao tiếp:</strong> chia bớt subtask FE, tăng unit test + CI, lên lịch 70% quỹ giờ, cắt tính năng theo thứ tự 5 → 4 để giữ luồng chính. Họp Scrum 5 sprint qua Google Meet, quản lý bằng Jira, GitHub (PR ≥1 review + CI xanh) và Postman.
              </p>
              <p className="ld-dien">
                <strong>Bạn tự điền:</strong> Khó khăn thật nhóm tôi gặp là [________] (effort từng bạn: [________]). Cách xử lý là [________], và bài học rút ra là [________].
              </p>
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'tdg-ap-dung-va-tieng-anh',
    ten: 'Tự đánh giá · Dạng 3: Áp dụng kiến thức môn và bài viết tiếng Anh 150 từ',
    nguon: 'Đề 23h1/III.b, 22h3-b/3 · Phân tích SCB mục 1',
    thi: ['23h1/III.b', '22h3-b/3'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-hop">
            <h3>23h1/III.b · Khung 4 pha áp dụng vào đồ án</h3>
            <p>
              <strong>1. Phân tích:</strong> xác định bên liên quan, viết FR/NFR đo được, vẽ Use Case và đặc tả luồng chính/ngoại lệ.
            </p>
            <p>
              <strong>2. Thiết kế:</strong> vẽ ERD/Class, chọn kiến trúc phân tầng và phác thảo wireframe.
            </p>
            <p>
              <strong>3. Cài đặt &amp; quản lý:</strong> chạy Scrum theo sprint, tách nhánh Git, bắt buộc <Thi>PR review và CI</Thi>.
            </p>
            <p>
              <strong>4. Kiểm thử:</strong> áp dụng phân vùng, biên, đồng thời, hồi quy và tiêu chí DoD.
            </p>
            <p className="ld-dien">
              <strong>Bài học của bạn:</strong> Trong 4 pha trên, phần giúp nhóm tôi đỡ sửa lại nhiều nhất là [________].
            </p>
          </div>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>22h3-b/3 · Khung tiếng Anh (~150 từ, 3 điều học được)</h3>
              <p>
                During our <strong>[project name]</strong> project, I learned three practical lessons from Software Engineering.
              </p>
              <p>
                <strong>First,</strong> writing clear <Thi>functional and measurable non-functional requirements</Thi> early prevents misunderstandings later.
              </p>
              <p>
                <strong>Second,</strong> careful <Thi>architecture and database design</Thi> protects data integrity, especially for concurrent actions such as [your feature, e.g., booking/payment].
              </p>
              <p>
                <strong>Third,</strong> working in <Thi>Scrum sprints with PR reviews, CI, and boundary testing</Thi> keeps code quality stable even under tight deadlines.
              </p>
              <p className="ld-ghi-chu" style={{ marginTop: 6 }}>
                Hãy thay ví dụ trong ngoặc bằng tính năng bạn tự làm để bài viết tự nhiên và đúng 130–160 từ.
              </p>
            </div>
          </div>
        </Buoc>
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
            <h3>III.1 · AI Agent trong đồ án (nói thật + đề xuất)</h3>
            <p>
              <strong>Khung:</strong> Nêu thẳng đồ án có tích hợp AI Agent vào sản phẩm không; nếu chưa thì phân biệt việc dùng AI hỗ trợ lúc code với AI Agent chạy trong sản phẩm, rồi đề xuất 1 ứng dụng sát nghiệp vụ.
            </p>
            <p>
              <strong>Ví dụ SCB:</strong> Chưa tích hợp AI Agent vào sản phẩm (chỉ dùng AI hỗ trợ rà soát unit test). Đề xuất: <Thi>AI Agent gợi ý sân trống gần nhất</Thi> theo thói quen đặt hoặc tự tìm người ghép đội cho đơn đã cọc.
            </p>
            <p className="ld-dien">
              <strong>Bạn tự điền:</strong> Đồ án tôi [đã / chưa] dùng AI Agent. Nếu tích hợp, AI Agent sẽ tự động [________].
            </p>
          </div>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>III.2 &amp; III.3 · Kỹ năng Junior Dev &amp; chỗ AI còn khó</h3>
              <p>
                <strong>Junior Dev cần dịch chuyển sang:</strong> <Thi>phân tích nghiệp vụ</Thi> (như QĐ1–QĐ7 của SCB), thiết kế xử lý đồng thời và toàn vẹn dữ liệu (<code style={{ fontSize: '0.9em' }}>lock_wallets</code>, <code style={{ fontSize: '0.9em' }}>uq_no_double_booking</code>), đọc review PR và thiết kế test case biên.
              </p>
              <p>
                <strong>Nhiệm vụ tư duy AI hiện gặp khó:</strong> <Thi>chốt phạm vi và cắt tính năng khi trễ hạn</Thi> (như cắt 5 → 4 để giữ luồng chính), xử lý rủi ro con người trong nhóm và chịu trách nhiệm cuối cùng về quyết định nghiệp vụ.
              </p>
            </div>
            <Nho>
              Khi trả lời câu về AI, luôn gắn với 1 ví dụ cụ thể trong đồ án của bạn để tránh câu trả lời sáo rỗng.
            </Nho>
          </div>
        </Buoc>
      </div>
    ),
  },
]
