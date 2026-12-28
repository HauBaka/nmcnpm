import { Thi, Buoc, BaiMau, HoiNhanh, SoSanh, Nho } from '../../khung'
import {
  BuocViec, VongGiuCho, VongXP, DonMa, LapTrinhCap,
  VaiTroScrum, Poker, Sprint, ConLai, MoHinhIBM, NhieuNhom,
} from './hinh'

const xp = '26h1/I.1', ag = '22h3-a/I.1', xa = '22h3-a/I.2', scrum = '24h1/I.1b'
const soSanh = ['23h1/I.2b', '24h1/I.1a', '23h2/I.1a']

function s(id, ten, trang, noiDung, buoc = 1, thi = []) {
  return {
    id, ten,
    nguon: trang === 'Bổ sung' || trang.startsWith('Quản') ? trang : 'Bài 10, trang ' + trang,
    noiDung, buoc, thi,
  }
}

function day(id, ten, trang, chu, ds, thi = [], cuoi, thuTu = true) {
  return s(id, ten, trang, <><p>{chu}</p><BuocViec ds={ds} thuTu={thuTu}/>{cuoi}</>, ds.length, thi)
}

function mau(id, ma, ten, trang, noiDung, buoc = 2) {
  return s(id, ten, trang, <BaiMau>{noiDung}</BaiMau>, buoc, [ma])
}

export default {
  id: 'agile', so: 10, ten: 'Phương pháp linh hoạt',
  tomTat: 'Theo một yêu cầu đặt cọc từ lúc khách góp ý đến khi nhóm giao bản chạy được.',
  slides: [
    s('giu-cho', 'Khách vừa bấm thử đã hỏi còn mấy phút để cọc', '1–5, 8', <>
      <p>SCB giữ sân tối đa 10 phút. Khi thử đặt, khách muốn thấy đồng hồ đếm ngược. Nếu đợi làm xong cả hệ thống mới hỏi, nhóm sẽ phải sửa nhiều màn hình. Phát triển linh hoạt (agile) cho người dùng thử từng phần từ sớm.</p>
      <VongGiuCho/>
    </>, 3),

    s('ke-hoach', 'Hai cách làm khác nhau ở lúc chốt phần sẽ giao', '4–8, 51', <>
      <p>Cuối thập niên 1990, nhiều nhóm muốn giảm thời gian viết tài liệu và đưa phần mềm ra sớm hơn. Họ dùng công cụ đồ họa trong IDE để dựng nhanh giao diện rồi lấy phản hồi.</p>
      <SoSanh cot={['Điểm so', 'Hoạch định sẵn · Waterfall', 'Linh hoạt · Scrum']} hang={[
        ['Kế hoạch', <><Thi>Tách pha, định trước đầu ra.</Thi> Có thể lặp trong pha.</>, <><Thi>Đan xen đặc tả, thiết kế, lập trình và thử.</Thi></>],
        { b: 2, o: ['Khi yêu cầu đổi', 'Kiểm soát theo kế hoạch nên dễ theo dõi, nhưng sửa muộn tốn công.', 'Thương lượng từng vòng nên đổi nhanh, nhưng khó chốt trước toàn bộ phạm vi.'] },
      ]}/>
      <Nho>Waterfall là một ví dụ hoạch định sẵn; quy trình hoạch định sẵn vẫn có thể giao phần mềm theo từng phần.</Nho>
    </>, 2, soSanh),

    s('tuyen-ngon', 'Khi phải chọn, Tuyên ngôn Agile ưu tiên điều gì?', '9', <>
      <p>Đăng có thể viết thêm tài liệu về đồng hồ hoặc cho khách đặt thử ngay. Tuyên ngôn Agile (Agile Manifesto) giúp nhóm cân nhắc khi thời gian có hạn. Cả hai cột đều có giá trị, nhóm ưu tiên cột bên trái.</p>
      <SoSanh cot={['Ưu tiên hơn', 'Vẫn có giá trị']} hang={[
        ['Cá nhân và tương tác', 'Quy trình và công cụ'],
        { b: 2, o: ['Phần mềm chạy được', 'Tài liệu đầy đủ'] },
        { b: 3, o: ['Cộng tác với khách hàng', 'Thương lượng hợp đồng'] },
        { b: 4, o: ['Đáp ứng thay đổi', 'Làm theo kế hoạch'] },
      ]}/>
    </>, 4),

    day('khach', 'Khách chọn phần cần trước rồi dùng thử từng phần', '10',
      <>Chủ sân muốn ngăn đặt trùng trước khi làm ghép đội. Hai nguyên lý đầu là <Thi>khách hàng tham gia</Thi> (customer involvement) và <Thi>giao dần từng phần</Thi> (incremental delivery). Người hiểu nghiệp vụ quyết định thứ tự và đánh giá kết quả sau mỗi vòng.</>,
      [['Chọn ưu tiên', 'Chủ sân cần khóa giờ đã cọc trước.'], ['Giao phần dùng được', 'Khách cọc xong, giờ đó ngừng nhận đơn.'], ['Đánh giá', 'Chủ sân thử đặt lại cùng giờ rồi góp ý.']],
      [ag]),

    day('con-nguoi', 'Nhóm tự chọn cách làm để dễ sửa khi yêu cầu đổi', '10',
      'Chủ sân có thể đổi chính sách cọc. Ba nguyên lý còn lại hướng dẫn nhóm tổ chức công việc và viết mã sao cho lần đổi tới ít tốn công.',
      [[<Thi>Con người hơn quy trình</Thi>, 'Tận dụng sở trường của Tuân và Đăng, để cả hai tự chọn cách phối hợp.'],
       [<Thi>Chấp nhận thay đổi</Thi>, 'Tách quy tắc tính cọc khỏi màn hình để đổi tỷ lệ ở một nơi.'],
       [<Thi>Giữ đơn giản</Thi>, 'Bỏ cách tính trùng, chỉ giữ quy tắc đang dùng.']],
      [ag],
      <HoiNhanh hoi="Có mấy giá trị ưu tiên và mấy nguyên lý trong bài?" luaChon={['4 và 5', '5 và 4']} dapAn="Tuyên ngôn nêu 4 cặp giá trị. Bài giảng dùng 5 nguyên lý để giải thích cách làm."/>,
      false),

    day('pham-vi', 'Có thể giao từng phần và gặp khách thường xuyên không?', '11–13',
      <>Agile hợp với <Thi>sản phẩm nhỏ hoặc vừa</Thi>, nhóm nhỏ làm việc gần nhau. Với phần mềm đặt hàng, cần <Thi>khách cam kết tham gia</Thi> và ít ràng buộc bên ngoài. XP hướng dẫn kỹ thuật lập trình, còn Scrum giúp quản lý công việc từng vòng.</>,
      [['Kết hợp phương pháp', 'Nhóm có thể kết hợp Scrum với Extreme Programming (XP).'],
       ['Theo dõi tốc độ', 'Nhóm ghi lại lượng việc hoàn thành từng vòng (velocity tracking).']],
      [ag],
      <Nho>Các phương pháp khác trong bài gồm Agile Modeling, AUP, DSDM, EssUP, FDD và OpenUP.</Nho>,
      false),

    mau('mau-nguyen-ly', ag, 'List five main principles of agile methods. When should we apply it?', '10–11', <ol>
      <li><strong>Customer involvement</strong>Customers participate throughout development to <Thi>set priorities and evaluate</Thi> each version.</li>
      <li><strong>Incremental delivery</strong>Deliver software in small increments; customers specify requirements for each release.</li>
      <li><strong>People not process</strong>Recognize team skills and let members choose their own ways of working.</li>
      <Buoc n={2}>
        <li><strong>Embrace change</strong>Expect requirements to change and design the system to accommodate changes cheaply.</li>
        <li><strong>Maintain simplicity</strong>Focus on simplicity in both the software being developed and the process.</li>
        <li><strong>When to apply</strong>Best for <Thi>small or medium products</Thi> with small, co-located teams, or custom systems where <Thi>customers commit to active involvement</Thi> and external rules are light.</li>
      </Buoc>
    </ol>),

    s('xp', 'XP rút ngắn cả vòng lập trình lẫn vòng giao phần mềm', '14–17, 19–20', <>
      <p>Trong Extreme Programming, khách chọn các câu chuyện cho đợt giao tới theo ưu tiên và thời gian. Nhóm <Thi>lập kế hoạch tăng dần</Thi>, tách việc rồi lập lịch. Mỗi <Thi>bản phát hành nhỏ</Thi> đều có một phần khách dùng được.</p>
      <VongXP/>
    </>, 4, [xp]),

    day('story', 'Từ lời khách, nhóm tách ra việc có thể ước lượng', '17, 20–22',
      '“Tôi muốn đặt cọc bằng ví để chắc chắn có sân.” Đó là một câu chuyện người dùng (user story). Khách viết nhu cầu lên thẻ (story card), nhóm chia thành tác vụ để ước lượng công sức và chi phí.',
      [['Kiểm tra đơn', 'Đơn còn trong hạn 10 phút không?'], ['Kiểm tra ví', 'Ví đủ 30% tổng tiền không?'], ['Ghi nhận', 'Chuyển tiền, khóa giờ và xác nhận đơn.']],
      [xp],
      <Nho>Trong ví dụ kê đơn của slide gốc, bác sĩ chọn thuốc cũ, thuốc mới hoặc tra danh mục; nhóm tách việc đổi liều, chọn thuốc và kiểm tra giới hạn liều trước khi xác nhận.</Nho>),

    s('refactor', 'Đổi cấu trúc mã mà tiền cọc vẫn phải như cũ', '17, 23–25', <>
      <p>Thay vì đoán mọi chính sách tương lai, XP chọn <Thi>thiết kế đơn giản</Thi> đủ cho hiện tại. Nhóm thường xuyên <Thi>cải tiến mã</Thi> (refactoring) để mã dễ hiểu, dễ sửa mà giữ nguyên hành vi. Thay đổi lớn về kiến trúc vẫn có thể tốn kém.</p>
      <DonMa/>
    </>, 3, [xp]),

    day('test-first', 'Một ca viết trước giúp chốt nghĩa của “đủ tiền”', '17–18, 26–29',
      <>Khách cùng nhóm viết ca chấp nhận cho từng câu chuyện. Khi <Thi>viết test trước</Thi> (test-first), lập trình viên phải chốt kết quả mong đợi trước khi viết hàm. Xong việc, nhóm <Thi>tích hợp liên tục</Thi> bằng cách ghép mã ngay và chạy mọi test cũ lẫn mới.</>,
      [['Viết ca tự chạy', 'Dùng JUnit kiểm tra ví vừa đủ 39.000đ.'], ['Cài đặt', 'Cho phép cọc cả khi số dư bằng tiền cọc.'], ['Ghép và chạy lại', 'Chỉ nhận bản khi mọi ca đạt.']],
      [xp],
      <Nho>Khách có thể bận hoặc ngại thử. Người viết dễ bỏ sót luồng giao diện phức tạp và khó biết bộ test đã đủ bao phủ chưa.</Nho>),

    s('cap', 'Đổi cặp giúp nhiều người cùng hiểu mã ví', '15, 18, 30–31', <>
      <p>Khi <Thi>lập trình cặp</Thi> (pair programming), hai người làm trên cùng một đoạn mã: một người viết, người kia rà ngay. Đổi cặp giúp mọi người hiểu mã của nhau và tạo <Thi>sở hữu tập thể</Thi> (ai cũng có quyền sửa và cùng chịu trách nhiệm).</p>
      <LapTrinhCap/>
    </>, 3, [xp]),

    day('ben-vung', 'Khách trả lời sớm giúp nhóm bớt làm lại sát hạn', '15, 18–19, 28',
      <>Trong XP, <Thi>khách hàng tại chỗ</Thi> là đại diện người dùng làm cùng nhóm, sẵn sàng quyết định yêu cầu. Nhóm giữ <Thi>nhịp làm việc bền vững</Thi>, tránh tăng ca kéo dài vì làm giảm năng suất và chất lượng mã.</>,
      [['Chưa rõ quy tắc', 'Hủy trước đúng 24 giờ thì sao?'], ['Khách chốt', 'Khách được hoàn 80% tiền cọc.'], ['Nhóm kiểm tra', 'Cọc 78.000đ thì hoàn 62.400đ.']],
      [xp],
      <HoiNhanh hoi="Bất kỳ cặp nào cũng được sửa mã ví. Đây là nguyên tắc gì?" luaChon={['Sở hữu tập thể', 'Tích hợp liên tục']} dapAn="Sở hữu tập thể nói về quyền sửa và trách nhiệm. Tích hợp liên tục nói về lúc ghép mã và chạy test."/>),

    mau('mau-xp', xp, 'Nêu bốn nguyên tắc XP và đặc điểm của từng nguyên tắc?', '17–18', <ol>
      <li><strong><Thi>Lập kế hoạch tăng dần</Thi></strong>Khách hàng chọn các câu chuyện ưu tiên vừa với thời gian đợt giao; nhóm tách câu chuyện thành tác vụ nhỏ để ước lượng.</li>
      <li><strong><Thi>Phát hành nhỏ</Thi></strong>Giao sớm tập chức năng tối thiểu có ích rồi bổ sung thường xuyên để nhận phản hồi, chẳng hạn cho đặt sân trước khi thêm ghép đội.</li>
      <Buoc n={2}>
        <li><strong><Thi>Viết kiểm thử trước</Thi></strong>Viết ca tự động mô tả kết quả mong đợi trước khi cài đặt chức năng, ví dụ ví vừa đủ phải được cọc.</li>
        <li><strong><Thi>Lập trình cặp</Thi></strong>Hai người cùng viết và rà mã, đổi cặp để chia sẻ kiến thức, bắt lỗi sớm và hỗ trợ sở hữu tập thể.</li>
      </Buoc>
    </ol>),

    day('scrum', 'Scrum quản lý việc giao phần mềm theo từng vòng', '32–37',
      <>Nhóm vẫn phải giữ hạn giao và ngân sách. Scrum chia việc phát triển thành <Thi>các vòng có thời lượng cố định</Thi> gọi là sprint, thường <Thi>2 đến 4 tuần</Thi>. Nhóm chọn việc cho vòng tới dựa trên phần đã xong và điều khách cần nhất.</>,
      [['Khởi đầu', 'Phác kế hoạch và kiến trúc ban đầu.'], ['Lặp sprint', 'Đánh giá, chọn việc, phát triển, duyệt kết quả rồi lặp lại.'], ['Kết thúc dự án', 'Hoàn tất tài liệu và bàn giao.']],
      [scrum],
      <Nho>XP tập trung vào kỹ thuật viết mã; đưa XP vào công ty có thể khó nếu quy trình quản lý đòi chốt sẵn mọi đợt giao.</Nho>),

    s('vai-tro', 'Ai chọn ưu tiên, ai gỡ vướng và ai làm sản phẩm?', '35–36, 39–41 · SCB, Đề xuất dự án §4', <>
      <p>Trong đồ án SCB, Hậu kiêm PO và SM vì nhóm ít người (không phải cách làm chuẩn). Theo bài giảng, ba vai trò Scrum có trách nhiệm tách biệt, trong đó nhóm phát triển <Thi>tự tổ chức</Thi> cách làm.</p>
      <VaiTroScrum/>
    </>, 3, [scrum]),

    s('sprint', 'Thẻ “Cọc bằng ví” đi qua bảng Scrum thế nào?', '35–40', <>
      <p><Thi>Product backlog</Thi> chứa việc của cả sản phẩm, kể cả kiến trúc và tài liệu. Khi lập kế hoạch, nhóm cùng PO chọn việc lập <Thi>sprint backlog</Thi>. Phần tăng thêm (increment) phải tích hợp xong, đã thử và <Thi>có thể bàn giao</Thi>.</p>
      <Sprint/>
    </>, 4, [scrum]),

    s('poker', 'Vì sao một người chọn 3 điểm, người khác chọn 13?', 'Quản lý dự án, trang 12', <>
      <p>Trong planning poker, PO đọc câu chuyện. Người phát triển và kiểm thử hỏi rõ tiêu chí chấp nhận. Mỗi người tự ước lượng công sức bằng điểm rồi cùng lật bài.</p>
      <Poker/>
      <Nho>Nếu điểm lệch nhiều, người chọn thấp nhất và cao nhất giải thích rồi cả nhóm bầu lại đến khi thống nhất.</Nho>
    </>, 3),

    day('daily', 'Hôm nay nhóm cần gỡ vướng gì?', '36, 38–42',
      <>Tại <Thi>Daily Scrum</Thi>, cả nhóm họp ngắn hằng ngày để nắm tiến độ và điều chỉnh việc trong ngày. Theo bài giảng, SM điều phối cuộc họp và liên lạc với khách hàng, quản lý bên ngoài.</>,
      [['Đã làm gì?', 'Đăng đã làm xong nút cọc.'],
       ['Vướng ở đâu?', 'Web chưa biết mã lỗi thiếu tiền.'],
       ['Hôm nay làm gì?', 'Tuân và Đăng thống nhất mã lỗi rồi thử cùng nhau.']],
      [scrum],
      <HoiNhanh hoi="Ai quyết định ưu tiên giữa cọc và ghép đội?" luaChon={['PO', 'SM', 'Người viết mã']} dapAn="PO xếp ưu tiên theo nhu cầu sản phẩm. Nhóm phát triển ước lượng và chọn lượng việc vừa sức."/>,
      false),

    s('burndown', 'Đường nằm ngang nghĩa là chưa xong thêm việc', 'Bổ sung', <>
      <p>Biểu đồ burndown cho biết còn bao nhiêu việc trong sprint. Ví dụ giả định, nhóm bắt đầu với 8 điểm. Nét đứt minh họa tiến độ đều; nét liền chỉ giảm khi nhóm hoàn thành hẳn một việc.</p>
      <ConLai/>
    </>, 3),

    day('review', 'Khách xem kết quả, nhóm xem lại cách làm', '36–42 · SCB, Đề xuất dự án §4',
      <>Cuối sprint, nhóm trình diễn phần chạy được để <Thi>nhận phản hồi sớm</Thi>. Nhóm SCB lập kế hoạch năm sprint, mỗi vòng đều có bản chạy được để chủ sân kiểm tra.</>,
      [['Sprint Review', 'Khách thử cọc và đề nghị hiện hạn giữ chỗ.'],
       ['Retrospective', 'Nhóm rút kinh nghiệm, thống nhất mã lỗi sớm hơn.'],
       ['Sprint tiếp theo', 'PO cập nhật ưu tiên; nhóm dựa vào velocity (lượng việc xong mỗi vòng) để chọn việc.']],
      [scrum]),

    mau('mau-scrum', scrum, 'Scrum có đặc điểm, ưu điểm và nhược điểm gì?', '34–43, 47–53',
      <div className="ag-hai-cot">
        <div>
          <h3>Đặc điểm của Scrum</h3>
          <ol>
            <li><strong>Sprint cố định</strong>Tổ chức thành các vòng ngắn, thường <Thi>2 đến 4 tuần</Thi>.</li>
            <li><strong>Vai trò và backlog</strong>PO xếp ưu tiên trong <Thi>product backlog</Thi>; nhóm tự tổ chức chọn việc cho sprint và họp ngắn hằng ngày; SM gỡ vướng.</li>
            <li><strong>Giao tăng dần</strong>Cuối mỗi sprint, nhóm trình diễn phần mềm <Thi>có thể bàn giao</Thi> để nhận phản hồi.</li>
          </ol>
        </div>
        <Buoc n={2}><div className="ag-danh-gia">
          <section>
            <h3>Ưu điểm</h3>
            Việc chia nhỏ nên dễ quản lý; cả nhóm thấy rõ tiến độ và <Thi>xử lý trở ngại sớm</Thi>. Khách nhận phần mềm đều đặn, góp ý để điều chỉnh ưu tiên khi yêu cầu đổi.
          </section>
          <section>
            <h3>Nhược điểm</h3>
            Nếu khách ít tham gia, nhóm dễ chọn sai việc. Nhóm phân tán khó họp trực tiếp hằng ngày, và phạm vi thay đổi khó khớp với hợp đồng chốt sẵn chức năng.
          </section>
        </div></Buoc>
      </div>),

    day('phan-tan', 'Làm ở nhà, làm sao biết bản của cả nhóm còn chạy?', '43, 45–47, 56',
      <>Cùng một bản SCB, máy Đăng hiện nút cọc còn máy Tuân báo lỗi. Với Scrum phân tán (distributed Scrum), cả nhóm cần <Thi>môi trường phát triển chung</Thi> và <Thi>tích hợp liên tục</Thi> để thấy tình trạng cùng một bản.</>,
      [['Hỏi ngay', 'Nhắn tin hoặc gọi video để cùng xem lỗi.'],
       ['Ghép mã tự động', 'Hệ thống tự dựng bản mới và báo kết quả test cho cả nhóm.'],
       ['Duyệt từ xa', 'PO họp video xem bản chạy và chốt phản hồi.']],
      [xa],
      <Nho>Nếu có thể, SM ngồi gần nhóm để nắm khó khăn hằng ngày; PO nên gặp trực tiếp nhóm khi có dịp để xây dựng lòng tin.</Nho>),

    mau('mau-tu-xa', xa, 'How can technology support distributed Scrum? What can go wrong?', '43, 45–47, 56, 58', <ol>
      <li><strong>Communication tools</strong>Use <Thi>video calls</Thi> for daily meetings, sprint planning and reviews so the Product Owner can inspect working software, plus <Thi>instant messaging</Thi> for quick questions.</li>
      <li><strong>Shared environment &amp; CI</strong>Give everyone the same <Thi>development environment</Thi> and run <Thi>continuous integration</Thi> to build and test changes automatically.</li>
      <Buoc n={2}>
        <li><strong>Coordination risks</strong><Thi>Time zones</Thi> complicate live meetings; without informal talks, misunderstandings linger and the Scrum Master may miss blockers.</li>
        <li><strong>Trust &amp; mitigation</strong>Trust is harder to build remotely, so schedule regular contact with the Product Owner and arrange occasional face-to-face visits.</li>
      </Buoc>
    </ol>),

    day('mo-rong', 'Mở rộng Agile cho hệ thống hay cho công ty?', '44–46, 64',
      'Khi đưa Agile ra khỏi một nhóm nhỏ, cần phân biệt mở rộng theo quy mô sản phẩm hay theo quy mô tổ chức.',
      [['Scaling up', 'Phối hợp nhiều nhóm để cùng xây một hệ thống lớn (ví dụ tách nhóm Ví và nhóm Đặt sân).'],
       ['Scaling out', 'Đưa Agile vào nhiều bộ phận của tổ chức vốn quen làm theo kế hoạch, chuẩn chất lượng và tay nghề chênh lệch.']],
      [],
      <Nho>Cả hai vẫn cần kế hoạch linh động, giao đều, tích hợp thường xuyên, viết test trước và trao đổi sát sao.</Nho>,
      false),

    s('hop-dong', 'Chốt toàn bộ chức năng từ đầu khiến đổi yêu cầu khó hơn', '47–50', <>
      <p>Nếu hợp đồng SCB đã chốt từng màn hình, khách muốn thêm đồng hồ thì hai bên phải xem lại phạm vi. Cách tính tiền quyết định ai chịu rủi ro khi yêu cầu đổi.</p>
      <SoSanh cot={['Căn cứ thanh toán', 'Điều hai bên biết trước', 'Điểm khó']} hang={[
        ['Theo đặc tả', 'Khách biết chính xác phần phải giao.', 'Khó vừa làm vừa thương lượng chức năng.'],
        { b: 2, o: ['Theo thời gian', 'Khách trả theo thời gian nhóm làm việc.', 'Khó bảo đảm sẽ nhận đủ chức năng, dễ phát sinh tranh chấp.'] },
      ]}/>
    </>, 2),

    day('bao-tri', 'Khi nhóm cũ rời đi, ai còn nhớ lý do hoàn 80%?', '49–50, 55–57',
      'Nhiều tổ chức tốn công bảo trì nhiều hơn phát triển mới. Với hệ thống dùng lâu, ít tài liệu và nhóm thay người, quy tắc dễ thất lạc theo người viết.',
      [['Tìm lại quyết định', 'Đọc tài liệu thiết kế và ca hủy đúng mốc 24 giờ.'],
       ['Xác nhận thay đổi', 'Hỏi đại diện khách về chính sách mới.'],
       ['Duy trì hiểu biết', 'Bàn giao quy tắc và cập nhật ca thử cùng mã.']]),

    s('can-bang', 'Phần nào cần chốt trước, phần nào có thể thử dần?', '51–57', <>
      <p>Nhiều dự án kết hợp hai cách: SCB có thể chốt trước quy tắc dòng tiền và cho khách thử dần giao diện. Hãy cân nhắc hệ thống, nhóm và tổ chức trước khi chọn.</p>
      <SoSanh cot={['Xét yếu tố', 'Có thể làm dần', 'Nên hoạch định kỹ hơn']} hang={[
        ['Hệ thống', 'Nhỏ, giao được từng phần.', 'Lớn, dùng lâu, cần phân tích trước hoặc cần tài liệu để được duyệt.'],
        { b: 2, o: ['Nhóm', 'Có kinh nghiệm, làm gần nhau, có công cụ theo dõi thay đổi thiết kế.', 'Phân tán, thuê ngoài hoặc cần thiết kế chi tiết để phối hợp.'] },
        { b: 3, o: ['Tổ chức', 'Khách thường xuyên phản hồi.', 'Hợp đồng, văn hóa hoặc chuẩn nội bộ đòi đặc tả chi tiết.'] },
      ]}/>
    </>, 3),

    day('xung-dot', 'Giao nhanh vẫn có thể lệch lịch kinh doanh', '52–53',
      'Nhóm muốn chốt từng vòng nhưng bộ phận tiếp thị cần biết tính năng trước nhiều tháng. Đại diện khách có thể quá bận hoặc khó nói thay cả chủ sân, khách và cơ quan quản lý; các bên xếp ưu tiên khác nhau khiến nhóm khó chọn thay đổi.',
      [['Áp lực thời hạn (Giữ đơn giản)', 'Nhóm dễ bỏ qua việc đơn giản hóa mã khi chạy kịp lịch giao.'],
       ['Phối hợp dày đặc (Con người hơn quy trình)', 'Không phải thành viên nào cũng hợp kiểu trao đổi liên tục của Agile.']],
      [],
      <HoiNhanh hoi="Bộ phận tiếp thị cần biết tính năng trước nhiều tháng để chạy quảng cáo. Nguyên lý Agile nào dễ xung đột nhất?" luaChon={['Giao dần từng phần', 'Giữ đơn giản', 'Con người hơn quy trình']} dapAn="Giao dần từng phần (Incremental delivery). Vòng lặp ngắn khó khớp với lịch lên kế hoạch dài hạn của kinh doanh và tiếp thị."/>,
      false),

    day('he-lon', 'Hệ thống lớn thường phải kết nối với phần mềm cũ', '58–60, 62',
      'Giả sử SCB kết nối hệ thống kế toán cũ ở nhiều nơi. Đây là phát triển trên nền có sẵn (brownfield): nhóm phải chốt trước giao diện giữa các hệ thống con, và nhiều việc chỉ là cấu hình để trao đổi dữ liệu.',
      [['Nhiều bên', 'Các nhóm khác múi giờ; một PO khó đại diện mọi bên liên quan.'],
       ['Ràng buộc ngoài', 'Quy định pháp lý và thời gian mua sắm dài hạn chế việc thay đổi nhanh.'],
       ['Vận hành lâu dài', 'Cần tài liệu kiến trúc vì khó giữ nguyên nhóm ban đầu suốt vòng đời.']],
      [], null, false),

    s('ibm', 'Mô hình IBM mở rộng từ viết mã đến toàn bộ vòng đời', '61', <>
      <p>Khi dự án lớn dần, tự tổ chức vẫn cần đi cùng cơ chế quản lý phù hợp. Mô hình IBM chia ba phạm vi lồng nhau từ lõi phát triển đến toàn tổ chức.</p>
      <MoHinhIBM/>
    </>, 3),

    s('nhieu-nhom', 'Các nhóm phải hẹn ngày ghép bản trước khi trình diễn', '62–64', <>
      <p>Nếu ví và đặt sân thuộc hai nhóm, mỗi bên có PO, SM riêng và các kiến trúc sư thống nhất thiết kế chung. Khi khó tích hợp liên tục toàn hệ thống, các nhóm vẫn cần tạo bản thường xuyên và hẹn lịch ghép chung.</p>
      <NhieuNhom/>
    </>, 3),

    day('nho', 'Tự kể lại một sprint bằng câu chuyện đặt cọc', '9–11, 14–20, 34–46, 65',
      'Khi ôn thi: hỏi nguyên lý Agile thì nhớ năm cách làm; hỏi XP thì gắn mỗi nguyên tắc với một thao tác cụ thể; hỏi Scrum thì lần theo thẻ việc và chỉ ra ai quyết định ở từng bước.',
      [['Agile', 'Khách thử giữ chỗ và yêu cầu xem thời gian còn lại.'],
       ['Scrum', 'PO xếp ưu tiên; nhóm chọn việc, làm và trình diễn cuối sprint.'],
       ['XP', 'Hai người viết test trước, ghép mã và chạy lại mọi ca.']],
      [], null, false),
  ],
}
