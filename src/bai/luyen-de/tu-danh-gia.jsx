import { Buoc, Thi, BaiMau, Nho } from '../../khung'

export const tuDanhGiaSlides = [
  {
    id: 'tdg-vai-tro-dong-gop',
    ten: 'Tự đánh giá · Dạng 1: Vai trò, đóng góp cá nhân, sở thích và seminar',
    nguon: 'Đề 24h1 và 25h1-tn, trang 1 · Đề 23h1, trang 2 · Ví dụ SCB',
    thi: ['24h1/III.a', '24h1/III.b', '23h1/III.a', '25h1-tn/III.a', '25h1-tn/III.b'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <BaiMau>
          <h3>24h1 · Ai làm gì trong đồ án?</h3>
          <p>Hậu làm PO, Scrum Master và kiểm thử. Tuân và Toàn viết backend, Bảo thiết kế cơ sở dữ liệu, Đăng làm giao diện.</p>
          <p>Tôi viết <Thi>đặc tả đặt sân</Thi>, mô tả điều kiện trước, luồng đặt thành công và cách xử lý khi khung giờ đã có người giữ.</p>
          <p>Tôi còn viết <Thi>ca kiểm thử đặt cọc</Thi>, ghi số dư ban đầu và số tiền còn lại khi cọc thành công.</p>
          <p className="ld-dien">23h1 hỏi sở thích. Tôi thích vai trò [____] vì [____].</p>
        </BaiMau>
        <Buoc n={2}>
          <BaiMau>
            <h3>25h1-tn · Nhóm trình bày seminar gì?</h3>
            <p>Seminar của nhóm có chủ đề [tên]. Bạn [A] tìm tài liệu, [B] làm ví dụ, [C] trình bày.</p>
            <p>Ví dụ, nếu nhóm nói về kiểm thử giá trị biên, tôi sẽ giải thích hai ý sau.</p>
            <ol>
              <li>Chúng tôi tìm <Thi>mốc đổi kết quả</Thi>. Ví phải đủ 78.000đ mới cọc được.</li>
              <li>Chúng tôi thử ngay sát mốc. Ví có 77.999đ bị từ chối, còn 78.000đ thì vừa đủ. Cặp này giúp phát hiện lỗi dùng &gt; thay cho ≥.</li>
            </ol>
          </BaiMau>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'tdg-kho-khan-lam-viec-nhom',
    ten: 'Nhóm chia việc và giải quyết khó khăn ra sao?',
    nguon: 'Đề 25h1, 23h2 và 22h3-a, phần III, trang 1 · Tình huống minh họa theo SCB',
    thi: ['25h1/III.a', '25h1/III.b', '23h2/III', '22h3-a/III'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-hop">
            <h3>23h2 · Các bạn trong nhóm làm gì?</h3>
            <p>Với mỗi thành viên khác, viết “Bạn [tên] phụ trách [việc cụ thể]”.</p>
            <p>Tuân viết API đặt sân, Toàn xử lý cọc, Bảo thiết kế CSDL và Đăng làm giao diện. Nhóm giao việc qua Jira, họp qua Meet và duyệt mã trên GitHub.</p>
          </div>
          <div className="ld-hop">
            <h3>25h1 · Nếu là trưởng nhóm, bạn xử lý ra sao?</h3>
            <p>Hai khách có thể đặt trùng sân. Tôi sẽ giao một bạn sửa bước giữ chỗ, một bạn chạy thử hai yêu cầu cùng lúc. Chỉ một khách được giữ sân.</p>
          </div>
        </div>
        <Buoc n={2}>
          <div className="ld-cot">
            <p className="ld-ghi-chu">22h3-a yêu cầu hơn 100 từ. Hãy thay tên, nhiệm vụ và số giờ minh họa bằng thông tin thật.</p>
            <BaiMau>
              <div lang="en">
                <p>We built a court booking app. I am [name], and I spent 12 hours testing refunds. [name] built the booking API in 16 hours. [name] spent 14 hours implementing deposits. [name] designed the database in 10 hours. [name] spent 15 hours building the calendar that shows which courts are available each day.</p>
                <p>Our biggest challenge was <Thi>preventing double bookings</Thi>. Two customers could select the same court before either booking appeared on the calendar. We put the availability check and the reservation in <Thi>one database transaction</Thi> and locked the slot during the check. We then sent two requests at once. One customer got the court. The other had to choose another time.</p>
              </div>
            </BaiMau>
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
    nguon: 'Đề 22h3-b, câu 3, trang 1 · Ví dụ theo quy định hoàn cọc và giữ chỗ của SCB',
    thi: ['22h3-b/3'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Bài mẫu 150 từ dùng tình huống minh họa. Với mỗi điều học được, hãy kể bạn đã gặp chuyện gì, làm gì và kết quả thực tế ra sao.
        </p>

        <BaiMau>
          <div lang="en">
            <p>I learned to <Thi>make requirements measurable</Thi>. When we designed our sports court booking app, everyone agreed that search should be fast. We disagreed about what fast meant. We settled on three seconds for at least 95 percent of searches. That gave us a clear way to judge each performance test.</p>
            <p>I also learned to <Thi>test boundaries</Thi>. A customer who cancels exactly 24 hours before a game gets 80 percent of the deposit back. I tried cancelling one minute later. The refund dropped to 50 percent, confirming that our code applied the right rule on each side of the cutoff.</p>
            <p>Finally, I learned why we <Thi>review code together</Thi>. I had assumed that a failed payment would release the court immediately. A teammate pointed out that the customer still had time to add money. We corrected the expected result in our test and checked that the booking remained open until the deadline.</p>
          </div>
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
