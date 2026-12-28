import './bai.css'
import { BaiMau, Buoc, Thi, HoiNhanh, SoSanh, Nho } from '../../khung'
import {
  Luong, MoHinhIO, ThanhTra, TrangThaiTram, PhanVungDiem,
  HaiDongThoiGian, TuanTuDatCoc, QuyTrinhChapNhan, ChuV, Bien, Vong, Tai,
} from './hinh'

const muc = '23h2/I.2', pha = '24h1/I.2b', vv = '23h1/I.2a', tdd = '26h1/I.2', tai = '26h1/I.4'
const v = ['24h1/I.2a', '22h3-b/1a', '26h1/I.3']
const ca = ['23h1/II.2b', '23h2/II.3', '24h1/II.2b', '22h3-b/2c', '26h1/II.4a']

function s(id, ten, trang, noiDung, buoc = 1, thi = []) {
  return {
    id, ten,
    nguon: trang === 'Bổ sung' || trang.startsWith('Testing') ? trang : 'Bài 9, trang ' + trang,
    noiDung, buoc, thi,
  }
}

function day(id, ten, trang, chu, ds, thi = [], cuoi, thuTu = true) {
  return s(id, ten, trang, <><p>{chu}</p><Luong ds={ds} thuTu={thuTu}/>{cuoi}</>, ds.length, thi)
}

function mau(ma, ten, trang, noiDung, buoc = 2) {
  return s('mau-' + ma.toLowerCase().replace(/[/\.]/g, '-'), ten, trang, <BaiMau>{noiDung}</BaiMau>, buoc, [ma])
}

export default {
  id: 'kiem-thu', so: 9, ten: 'Kiểm thử phần mềm',
  tomTat: 'Từ một đồng thiếu trong ví đến quyết định đưa SCB vào sử dụng.',
  slides: [
    s('coc', 'Khách bấm cọc hai lần, ví bị trừ mấy lần?', '1–6', <>
      <p>Đơn 130.000đ cần cọc 30%. Hậu dùng ví thử nghiệm rồi gửi cùng yêu cầu hai lần. Kiểm thử phần mềm (software testing) cho ta bằng chứng chương trình <Thi>đáp ứng yêu cầu</Thi> hoặc giúp <Thi>phát hiện lỗi</Thi> trước khi khách mất tiền.</p>
      <MoHinhIO/>
      <Buoc n={4}><Nho>Ca mô phỏng cách dùng bình thường giúp xác nhận yêu cầu (validation testing). Ca cố làm lộ sai sót là kiểm thử tìm lỗi (defect testing). Đạt mọi ca đã chọn vẫn có thể sót lỗi.</Nho></Buoc>
    </>, 4, [muc]),

    s('doi-chieu', 'SCB tính đúng cọc mà khách vẫn không đặt được sân', '7–8', <>
      <p>Đặc tả ghi cọc 30%. Hậu kiểm tra phép tính, rồi nhờ người mới tự đặt sân. Mức tin cậy cần đạt tùy mục đích phần mềm, mong đợi của khách và môi trường kinh doanh.</p>
      <div className="kt-doi-chieu">
        <section>
          <h3>Kiểm định · Verification</h3>
          <p>So với <Thi>đặc tả</Thi>: ta xây sản phẩm có đúng cách không? Ví dụ, cọc 30% của đơn 130.000đ có đúng 39.000đ không?</p>
        </section>
        <Buoc n={2}><section>
          <h3>Thẩm định · Validation</h3>
          <p>So với <Thi>nhu cầu thật</Thi>: ta có xây đúng sản phẩm khách cần không? Ví dụ, khách có tự tìm ra nút cọc kịp hạn không?</p>
        </section></Buoc>
      </div>
      <Buoc n={2}><HoiNhanh hoi="Đặc tả bỏ sót nhu cầu xem hạn giữ chỗ. Cách nào dễ phát hiện hơn?" luaChon={['Kiểm định', 'Thẩm định']} dapAn="Thẩm định. Khi thử đặt sân, khách sẽ hỏi mình còn bao lâu để cọc."/></Buoc>
    </>, 2, [vv]),

    mau(vv, 'Verification và validation khác gì? Vì sao cần cả hai?', '4–13', <ol>
      <li><strong>Kiểm định (Verification)</strong>Kiểm tra xem ta có <Thi>xây sản phẩm đúng đặc tả</Thi> không. Nhóm rà thiết kế và chạy thử để xác nhận SCB trừ đúng 30% tiền sân.</li>
      <li><strong>Thẩm định (Validation)</strong>Kiểm tra xem ta có <Thi>xây đúng sản phẩm người dùng cần</Thi> không. Nhóm cho khách thử đặt sân để biết họ có tự cọc kịp hạn hay không.</li>
      <Buoc n={2}>
        <li><strong>Vì sao cần cả hai</strong>Đặc tả có thể bỏ sót nhu cầu thật, còn mã nguồn vẫn có thể sai dù đặc tả đúng. Rà yêu cầu sớm, đối chiếu thiết kế và thử từng bản với khách giúp phát hiện cả hai loại sai lệch trước khi bàn giao.</li>
      </Buoc>
    </ol>),

    s('thanh-tra', 'Đọc mã có thể thấy lỗi mà lần chạy đầu che mất', '9–13', <>
      <p>Nếu đăng nhập đang hỏng, Hậu chưa chạy tới bước cọc. Khi thanh tra (inspection), người đọc vẫn thấy phép so sánh sai trong mã ví. Kiểm tra tĩnh dùng được ngay với bản dở dang và giúp tìm thuật toán kém hiệu quả.</p>
      <ThanhTra/>
    </>, 2),

    day('quy-trinh', 'Một ca kiểm thử bắt đầu bằng kết quả dự kiến', '14–18',
      'Trước khi chạy, Hậu ghi rõ dấu hiệu để kết luận đạt hay trượt. Nhóm giữ cả kết quả thực tế trong báo cáo để người khác kiểm tra lại.',
      [[<Thi>Thiết kế ca</Thi>, 'Ví đủ thì cọc được.'], [<Thi>Chuẩn bị dữ liệu</Thi>, 'Ví có đúng 39.000đ.'], [<Thi>Chạy chương trình</Thi>, 'Ghi số dư thực tế.'], [<Thi>Đối chiếu</Thi>, 'Ví còn 0đ mới đạt.']],
      [pha, muc]),

    day('giai-doan', 'Ai kiểm thử và họ muốn biết điều gì?', '15–18, 41–42, 52–53, 60',
      'Cùng ca đặt cọc, sản phẩm đi lần lượt từ trước → sau qua ba giai đoạn kiểm thử: Tuân tìm lỗi khi ghép ví với đơn, nhóm độc lập kiểm tra bản sắp giao, rồi chủ sân thử trong ca trực đông khách.',
      [[<Thi>1. Trong phát triển (trước)</Thi>, 'Nhóm phát triển tìm lỗi từ hàm đến toàn hệ thống.'], [<Thi>2. Bản phát hành</Thi>, 'Nhóm độc lập đối chiếu bản sắp giao với đặc tả.'], [<Thi>3. Người dùng (sau)</Thi>, 'Khách thử và góp ý trong công việc thực tế.']],
      [pha, muc]),

    day('don-vi', 'Muốn biết hàm tính cọc sai ở đâu, hãy thử riêng nó', '19–25',
      'Kiểm thử đơn vị (unit testing) cô lập một hàm, phương thức, lớp hoặc thành phần có giao diện xác định. Nhóm thử cả dữ liệu thường lẫn bất thường. Công cụ như JUnit tự chạy và tự kiểm tra qua ba bước.',
      [['Thiết lập · Setup', 'Tạo đơn 130.000đ.'], ['Gọi · Call', 'Chạy hàm tính cọc.'], ['Xác nhận · Assert', 'So kết quả với 39.000đ.']]),

    s('trang-thai', 'Thử một lớp cần đi qua cả các trạng thái của nó', '20–22', <>
      <p>Trong ví dụ trạm thời tiết (WeatherStation) của slide gốc, ta thử từng phương thức như <code>reportWeather()</code> và <code>reportStatus()</code>, rồi lần theo sơ đồ trạng thái để phủ mọi đường đi. Gọi <code>reportWeather()</code> đưa trạm từ Đang chạy sang Tổng hợp; tổng hợp xong mới sang Truyền tin rồi quay lại Đang chạy.</p>
      <TrangThaiTram/>
      <Buoc n={4}><Nho>Cần thử thêm chuỗi tắt → khởi động → tắt và cấu hình → chạy → tự kiểm tra → truyền tin → chạy. Nếu có kế thừa, phải kiểm tra cả hành vi ở lớp cha.</Nho></Buoc>
    </>, 4),

    s('bien', 'Chỉ thiếu 1đ là ví chuyển sang vùng bị từ chối', '25–29', <>
      <p>Các giá trị mà chương trình xử lý cùng cách tạo thành một phân vùng tương đương (equivalence partition). Ở sát ranh giới, hãy thử ngay dưới, đúng mốc và ngay trên mốc. Ví dụ slide gốc: danh sách 4–10 phần tử thử 3, 4, 7, 10, 11; số từ 10.000–99.999 thử 9.999, 10.000, 50.000, 99.999, 100.000.</p>
      <Bien/>
      <HoiNhanh hoi="Lập trình viên viết số dư > tiền cọc. Giá trị nào làm lộ lỗi?" luaChon={['38.999đ', '39.000đ', '39.001đ']} dapAn="39.000đ. Dấu > loại nhầm khách vừa đủ tiền."/>
    </>, 3),

    s('diem', 'Phải xét điểm từng phần trước khi xếp loại tổng', '29, 32–33', <>
      <p>Bài tập <code>generate_grading</code> nhận hai số nguyên: điểm thi (0–75) và bài tập (0–25). Nếu một trong hai ngoài khoảng, hàm phải báo lỗi <code>FM</code> (chẳng hạn thi 76, bài tập 0 vẫn báo FM dù tổng đủ A). Với mỗi mốc xếp loại, thử hai tổng sát nhau.</p>
      <PhanVungDiem/>
      <Buoc n={3}><Nho>Giữ điểm bài tập ở 20: điểm thi 49 cho tổng 69 (loại B), còn điểm thi 50 cho tổng 70 (loại A).</Nho></Buoc>
    </>, 3),

    day('chi-dan', 'Kinh nghiệm chọn ca giúp phát hiện lỗi ngoài biên số', '26, 30–31',
      'Kiểm thử theo chỉ dẫn (guideline-based testing) dựa trên kinh nghiệm về các lỗi hay gặp khi xử lý mảng, chuỗi và điều kiện bất thường.',
      [['Mảng và chuỗi', 'Thử chuỗi rỗng (kích thước 0), chuỗi một phần tử và nhiều độ dài khác nhau; truy cập phần tử đầu, giữa và cuối.'],
       ['Lặp và tràn bộ đệm', 'Lặp lại cùng một đầu vào hoặc chuỗi đầu vào nhiều lần; thiết kế đầu vào gây tràn bộ đệm (buffer overflow).'],
       ['Ép lộ đầu ra sai', 'Chọn đầu vào ép sinh mọi thông báo lỗi, ép sinh đầu ra không hợp lệ hoặc kết quả tính toán quá lớn, quá nhỏ.']],
      [], null, false),

    s('giao-dien', 'Hai thành phần đúng riêng lẻ vẫn có thể gọi sai nhau', '34–39', <>
      <p>Một thành phần (component) gồm nhiều đối tượng phối hợp. Sau khi thử từng đối tượng, nhóm gọi qua giao diện công khai (truyền tham số, dùng chung bộ nhớ, gọi thủ tục, gửi thông điệp) để bắt ba nhóm lỗi giao diện.</p>
      <HaiDongThoiGian/>
      <Buoc n={3}><Nho>Hãy thử tham số sát biên, con trỏ null, tình huống bên nhận báo lỗi và đổi thứ tự chạy khi dùng chung dữ liệu.</Nho></Buoc>
    </>, 3),

    s('he-thong', 'Lần theo một lượt đặt sân để kiểm tra cả hệ thống', '40–45', <>
      <p>Kiểm thử hệ thống (system testing) ghép cả phần mới lẫn phần dùng lại. Nhóm lần theo ca sử dụng (use-case testing) và biểu đồ tuần tự để xem dữ liệu có đến đúng nơi, đúng lúc hay không.</p>
      <TuanTuDatCoc/>
      <Buoc n={4}><Nho>Không thể thử mọi tổ hợp. Nhóm có thể quy định thử từng chức năng trên menu với dữ liệu đúng và sai, rồi thử phối hợp các chức năng cùng menu.</Nho></Buoc>
    </>, 4),

    day('viet-ca', 'Viết test case từ từng nhánh của U016 Đặt cọc', '14, 26–29, 43–45 · SCB, Kịch bản kiểm thử §2–3',
      'Đọc quy tắc rồi tách luồng thành công, ngoại lệ và giá trị biên. Mỗi ca làm rõ một tình huống: ví đủ, thiếu tiền, đơn hết hạn, đơn người khác hoặc hai lần cọc đồng thời. Đếm lại số ca và số chức năng đề yêu cầu.',
      [[<Thi>1. Mã, tên, mô tả</Thi>, 'Đặt tên theo tình huống cần kiểm tra.'], [<Thi>2. Tiền điều kiện</Thi>, 'Ghi ai đăng nhập, đơn ở trạng thái nào.'], [<Thi>3. Dữ liệu và bước</Thi>, 'Chọn số cụ thể rồi ghi từng thao tác.'], [<Thi>4. Kết quả mong đợi</Thi>, 'Tính trước số dư, trạng thái và số giao dịch.']],
      ca),

    s('bang-ca', 'Hai ca ở biên chỉ thay đổi một đồng', '14, 27–29 · SCB, Báo cáo kiểm thử §2.2–3', <div className="kt-bang-ca">
      <SoSanh cot={['U016 · Đặt cọc', 'Ví vừa đủ', 'Ví thiếu 1đ']} hang={[
        ['Mã', 'COC-02', 'COC-03'],
        ['Tên', 'Cọc hết số dư', 'Từ chối cọc thiếu tiền'],
        ['Mô tả', 'Kiểm tra dấu ≥ tại mốc cọc.', 'Kiểm tra ví không bị âm.'],
        ['Tiền điều kiện', 'A đã đăng nhập, đơn A chờ cọc và còn hạn.', 'B đã đăng nhập, đơn B chờ cọc và còn hạn.'],
        ['Dữ liệu vào', 'Đơn A 130.000đ, ví 39.000đ.', 'Đơn B 130.000đ, ví 38.999đ.'],
        ['Các bước', '1. Mở đơn A. 2. Xác nhận cọc. 3. Xem đơn và lịch sử ví.', '1. Mở đơn B. 2. Xác nhận cọc. 3. Xem đơn và lịch sử ví.'],
        ['Mong đợi', 'Đã đặt cọc, ví còn 0đ. Một giao dịch chuyển 39.000đ sang ví hệ thống.', 'Báo thiếu tiền, đơn vẫn chờ cọc. Ví còn 38.999đ, không phát sinh giao dịch.'],
      ]}/>
    </div>, 1, ca),

    s('tdd', 'Viết ca vừa đủ tiền trước khi sửa điều kiện cọc', '46–49', <>
      <p>Trong phát triển theo hướng kiểm thử (test-driven development, TDD), nhóm <Thi>viết test trước khi cài đặt</Thi> từng hành vi nhỏ. Chạy để thấy test mới thất bại đúng lý do, viết vừa đủ mã để đạt, rồi dọn cấu trúc mà giữ nguyên hành vi.</p>
      <Vong/>
      <Buoc n={3}><Nho>Sau khi dọn mã, chạy lại cả bộ. Chỉ chuyển sang hành vi tiếp theo khi <Thi>mọi test đều đạt</Thi>.</Nho></Buoc>
    </>, 3, [tdd]),

    day('hoi-quy', 'Sửa cọc có thể làm hỏng cả chức năng hoàn tiền', '49–50',
      <>Hôm qua hủy sân vẫn hoàn tiền đúng. Hôm nay Tuân sửa hàm tính cọc mà chức năng hủy cũng dùng. <Thi>Kiểm thử hồi quy</Thi> (regression testing) chạy lại các ca cũ sau thay đổi để phát hiện chức năng từng đúng nay bị hỏng.</>,
      [['Thay đổi', 'Sửa hàm tính cọc.'], ['Chạy tự động', 'Thử lại cả cọc lẫn hoàn tiền.'], ['Quyết định', 'Chỉ nhận thay đổi khi mọi ca đều đạt.']],
      [tdd],
      <HoiNhanh hoi="Test mới đạt nhưng hoàn tiền sai. Có nhận thay đổi?" luaChon={['Có', 'Chưa']} dapAn="Chưa. Phải sửa lỗi hồi quy và chạy lại cả bộ."/>),

    mau(tdd, 'TDD có đặc trưng, điểm mạnh và điểm yếu gì?', '47–50 · Bài 10, trang 26–29',
      <div className="kt-hai-cot">
        <div>
          <h3>Đặc trưng của TDD</h3>
          <ol>
            <li><strong>Đan xen viết mã và thử</strong>TDD thực hiện theo từng hành vi nhỏ thay vì đợi viết xong hết.</li>
            <li><strong>Viết test trước</strong>Lập trình viên <Thi>viết ca kiểm thử trước</Thi>, chạy để thấy test thất bại đúng lý do, rồi viết vừa đủ mã để đạt.</li>
            <li><strong>Dọn mã và chạy lại</strong>Nhóm cải tiến cấu trúc (refactor) mà giữ nguyên hành vi, chỉ đi tiếp khi <Thi>mọi test đều đạt</Thi>.</li>
          </ol>
        </div>
        <Buoc n={2}><div className="kt-danh-gia">
          <section>
            <h3>Điểm mạnh</h3>
            Mỗi đoạn mã mới đều có test nên <Thi>tăng độ bao phủ</Thi>. Bộ test vừa mô tả hành vi, vừa <Thi>tự động kiểm tra hồi quy</Thi> và giúp khoanh vùng lỗi nhanh khi vừa sửa mã.
          </section>
          <section>
            <h3>Điểm yếu</h3>
            Lập trình viên dễ bỏ qua ca khó. Luồng giao diện phức tạp khó tách thành test đơn vị nhỏ, và mọi test đều đạt vẫn chưa chứng minh bộ test đủ bao phủ.
          </section>
        </div></Buoc>
      </div>),

    day('release', 'Bản sắp giao cần bằng chứng đáp ứng từng yêu cầu', '51–55',
      <>Nhóm độc lập thử bản phát hành (release testing) như một <Thi>hộp đen</Thi>, suy ca từ đặc tả và quan sát đầu ra về chức năng, hiệu năng, độ tin cậy. Trong slide gốc, MHC-PMS là hệ thống hồ sơ bệnh nhân, phải cảnh báo đúng từng thuốc gây dị ứng khi kê đơn.</>,
      [['Không dị ứng', 'Hệ thống không hiện cảnh báo.'], ['Một hoặc nhiều thuốc', 'Thử kê riêng rồi kê cùng; mỗi thuốc gây dị ứng phải có cảnh báo riêng.'], ['Bỏ qua cảnh báo', 'Hệ thống phải yêu cầu bác sĩ nhập lý do.']],
      [pha, muc], null, false),

    day('kich-ban', 'Một chuyến thăm bệnh nối nhiều yêu cầu trong một ca', '56–57',
      'Từng chức năng của MHC-PMS có thể chạy đúng nhưng y tá vẫn mất ghi chú sau khi về phòng khám. Kiểm thử theo kịch bản (scenario testing) mô phỏng trọn một ngày làm việc để phát hiện chỗ đứt giữa các chức năng.',
      [['Trước khi đi', 'Đăng nhập, in lịch thăm, tải và mã hóa hồ sơ.'], ['Tại nhà', 'Giải mã, tra tác dụng phụ trong cơ sở dữ liệu thuốc và ghi chú.'], ['Kết thúc', 'Đặt nhắc hẹn, mã hóa lại rồi tải hồ sơ lên.'], ['Về phòng khám', 'Kiểm tra danh sách cần gọi lại.']]),

    s('tai', 'Tăng tải để biết khi nào SCB chậm và khi nào ngừng trả lời', '58', <>
      <p>SCB phải hiện trang tìm sân trong 3 giây ở 95% lượt tải. <Thi>Performance testing</Thi> tăng dần tải sát thực tế để đo hiệu năng. <Thi>Stress testing</Thi> cố đẩy hệ thống quá sức để quan sát cách nó lỗi.</p>
      <Tai/>
      <Nho>Đồ thị minh họa, không phải số đo SCB. Phân vị 95 là mức thời gian mà 95% lượt tải không vượt quá.</Nho>
    </>, 3, [tai]),

    mau(tai, 'Performance testing và stress testing khác nhau thế nào?', '58', <ol>
      <li><strong>Performance testing</strong>Kiểm thử hiệu năng <Thi>đo khả năng đáp ứng theo tải</Thi>. Nhóm mô phỏng cách dùng thực tế rồi tăng tải đều để xem khi nào hiệu năng vượt ngưỡng cho phép. Ví dụ: đo xem 95% lượt tìm sân có hoàn tất trong 3 giây không.</li>
      <Buoc n={2}>
        <li><strong>Stress testing</strong>Là một dạng kiểm thử hiệu năng nhưng cố tình <Thi>đẩy tải vượt quá giới hạn thiết kế</Thi> để quan sát hành vi khi hệ thống quá tải hoặc lỗi. Ví dụ: khi quá nhiều khách cùng đặt sân, SCB từ chối gọn hay vẫn trừ tiền mà không ghi đơn?</li>
      </Buoc>
    </ol>),

    day('nguoi-dung', 'Khách thử SCB ngay lúc sân đông', '59–61',
      'Mạng chập chờn và thao tác vội tại quầy ảnh hưởng đến tốc độ, độ tin cậy, khả năng chịu lỗi và mức dễ dùng. Phòng thử khó tái hiện hết, nên sau khi thử bản phát hành vẫn cần người dùng thử và góp ý.',
      [[<Thi>Alpha</Thi>, 'Khách cùng nhóm phát triển thử tại nơi phát triển.'], [<Thi>Beta</Thi>, 'Khách dùng bản thử trong môi trường thật của mình rồi báo lỗi.'], [<Thi>Acceptance</Thi>, 'Khách hàng kiểm tra để quyết định có nhận triển khai hay không.']],
      [pha, muc], null, false),

    s('chap-nhan', 'Muốn nghiệm thu, hai bên phải thống nhất thế nào là đạt', '62', <>
      <p>Chủ sân yêu cầu người mới tự tìm, đặt và cọc trong 5 phút. Với kiểm thử chấp nhận (acceptance testing), hai bên thỏa thuận tiêu chí trước khi thử. Nếu kết quả chưa đạt, hai bên cùng xem báo cáo để thương lượng trước khi quyết định.</p>
      <QuyTrinhChapNhan/>
      <Buoc n={2}><HoiNhanh hoi="Khách tự dùng bản thử rồi báo lỗi, chưa quyết định nghiệm thu. Đây là gì?" luaChon={['Alpha', 'Beta', 'Acceptance']} dapAn="Beta. Acceptance gắn với quyết định nhận hệ thống."/></Buoc>
    </>, 2),

    mau(pha, 'Quy trình kiểm thử có những pha nào?', '14–17, 52–53, 60–61', <ol>
      <li><strong>Thiết kế ca kiểm thử</strong>Từ yêu cầu, chọn tình huống và <Thi>ghi kết quả mong đợi</Thi>, ví dụ ví vừa đủ 39.000đ thì cọc thành công.</li>
      <li><strong>Chuẩn bị dữ liệu</strong>Tạo dữ liệu đầu vào khớp ca thử: đơn còn hạn cần cọc 39.000đ và ví có đúng 39.000đ.</li>
      <Buoc n={2}>
        <li><strong>Thực thi và đối chiếu</strong>Chạy chương trình, ghi số dư và trạng thái thực tế rồi <Thi>so với dự kiến để lập báo cáo</Thi>.</li>
        <li><strong>Theo vòng đời</strong>Gồm kiểm thử <Thi>trong phát triển</Thi> (nhóm phát triển tìm lỗi), <Thi>bản phát hành</Thi> (nhóm độc lập đối chiếu đặc tả) và <Thi>người dùng</Thi> (Alpha, Beta, Acceptance).</li>
      </Buoc>
    </ol>),

    mau(muc, 'Kiểm thử nhằm mục đích gì và gồm những pha nào?', '4–6, 14–17, 52–53, 60–61', <ol>
      <li><strong>Mục đích</strong>Chứng minh phần mềm <Thi>đáp ứng yêu cầu</Thi> (validation testing) và <Thi>phát hiện lỗi</Thi> trước khi đưa vào sử dụng (defect testing). Kiểm thử chỉ chỉ ra sự có mặt của lỗi, không chứng minh được hết lỗi.</li>
      <li><strong>Trong phát triển</strong>Nhóm phát triển thử đơn vị, thành phần và hệ thống để tìm lỗi.</li>
      <Buoc n={2}>
        <li><strong>Bản phát hành</strong>Nhóm độc lập kiểm tra bản sắp giao theo đặc tả để xác nhận đủ tin cậy.</li>
        <li><strong>Người dùng</strong>Khách dùng thử (Alpha, Beta) và kiểm thử chấp nhận (Acceptance) để quyết định triển khai.</li>
        <li><strong>Các bước mỗi đợt</strong>Thiết kế ca, chuẩn bị dữ liệu, chạy chương trình, đối chiếu kết quả và lập báo cáo.</li>
      </Buoc>
    </ol>),

    s('chu-v', 'Đi lên chữ V, ta kiểm tra gì?', '63', <>
      <p>Nhánh trái đi từ yêu cầu xuống thiết kế chi tiết và <Thi>lập kế hoạch kiểm thử sớm</Thi> (đường ngang). Đáy chữ V là viết mã và kiểm thử đơn vị. Nhánh phải tích hợp dần lên tới kiểm thử chấp nhận rồi đưa vào vận hành (Service).</p>
      <ChuV/>
    </>, 5, v),

    mau(v[0], 'Mô hình V tổ chức phát triển và kiểm thử thế nào?', '63', <ol>
      <li><strong>Nhánh trái đi xuống</strong>Nhóm phân rã từ <Thi>đặc tả yêu cầu</Thi>, đặc tả hệ thống, thiết kế hệ thống đến thiết kế chi tiết. Ở mỗi mức, nhóm lập <Thi>kế hoạch kiểm thử</Thi> cho mức đối ứng bên phải.</li>
      <li><strong>Đáy chữ V</strong>Nhóm thực hiện <Thi>viết mã và kiểm thử đơn vị</Thi> (Module and unit code and test) theo thiết kế chi tiết.</li>
      <Buoc n={2}>
        <li><strong>Nhánh phải đi lên</strong>Lần lượt kiểm thử <Thi>tích hợp hệ thống con</Thi> (theo thiết kế hệ thống), <Thi>tích hợp hệ thống</Thi> (theo đặc tả hệ thống) và <Thi>kiểm thử chấp nhận</Thi> (theo đặc tả yêu cầu).</li>
        <li><strong>Đỉnh phải</strong>Sau khi đạt kiểm thử chấp nhận, hệ thống được đưa vào <Thi>vận hành (Service)</Thi>.</li>
      </Buoc>
    </ol>),

    mau(v[1], 'Describe phases of the V-Model in Software Testing. Why do we call it V-Model?', '63', <>
      <p className="kt-ghi-chu-vi">Đề tiếng Anh: nêu hai nhánh chữ V, đáy viết mã &amp; thử đơn vị, đường ngang kế hoạch kiểm thử, đỉnh Vận hành (Service) và lý do tên gọi.</p>
      <ol>
        <li><strong>Left branch</strong><Thi>Requirements specification</Thi>, System specification, System design, Detailed design. Each level prepares its <Thi>test plan</Thi>.</li>
        <li><strong>Bottom vertex</strong><Thi>Module and unit code and test</Thi>: write code and unit-test each module against the detailed design.</li>
        <Buoc n={2}>
          <li><strong>Right branch</strong><Thi>Sub-system integration test</Thi>, <Thi>System integration test</Thi>, <Thi>Acceptance test</Thi>, then <Thi>Service</Thi> (operation).</li>
          <li><strong>Why V-Model</strong>Both branches meet at coding and unit testing to form a V: scope narrows when decomposing, widens when integrating, and horizontal lines tie each test level to its specification.</li>
        </Buoc>
      </ol>
    </>),

    s('mau-26h1-i-3', 'Vẽ V-Model và nêu ngắn gọn các đặc điểm', '63', <div className="kt-chu-v-mau">
      <ChuV gon/>
      <BaiMau>
        <ol>
          <li><strong>Phân rã và lập kế hoạch sớm</strong>Nhánh trái đi từ đặc tả yêu cầu đến thiết kế chi tiết; đường ngang là <Thi>kế hoạch kiểm thử</Thi> lập sẵn cho nhánh phải.</li>
          <li><strong>Đáy và nhánh phải</strong>Đáy là <Thi>viết mã và kiểm thử đơn vị</Thi>; nhánh phải đi lên qua tích hợp hệ thống con, tích hợp hệ thống, chấp nhận rồi <Thi>vận hành (Service)</Thi>.</li>
          <li><strong>Đối chiếu ngang</strong>Mỗi mức kiểm thử bên phải đối chiếu trực tiếp với tài liệu cùng mức bên trái.</li>
        </ol>
      </BaiMau>
    </div>, 1, [v[2]]),

    day('ho-tro', 'AI có thể soạn ca và chạy thử U016', 'Testing With AI Assist, trang 1–6',
      'Đưa cho AI câu chuyện người dùng hoặc tiêu chí chấp nhận cùng một, hai ca mẫu để tách luồng đúng, luồng lỗi và ca biên (trống, ký tự lạ, quá dài, hết phiên). Sau khi đối chiếu quy tắc cọc, nhóm nhập bảng CSV vào Jira hoặc TestRail và dùng công cụ hỗ trợ kiểm thử tự động.',
      [['Chạy xuyên suốt (E2E)', 'Cung cấp bước và bộ chọn phần tử để sinh mã Playwright hoặc Cypress.'],
       ['Tìm lỗi tự động', 'Tác nhân mở trình duyệt, chụp ảnh, đọc lỗi console và mạng để sửa kịch bản.'],
       ['So giao diện & tìm kiếm AI', 'Applitools, Percy so ảnh tìm chữ đè; BrowserStack thử nhiều thiết bị. Nếu cần lên tìm kiếm AI, kiểm tra thêm robots.txt để không chặn nhầm GPTBot hay OAI-SearchBot.']],
      [], null, false),

    day('tong-ket', 'Tự kiểm tra bằng cách lần theo một đồng còn thiếu', '4–63',
      'Khách có 38.999đ, đơn cần cọc 39.000đ. Trước khi nhìn đáp án, hãy tự viết kết quả mong đợi, chỉ ra mức thử phù hợp rồi giải thích tại sao một phép thử hàm vẫn chưa đủ để giao SCB cho chủ sân.',
      [['Đơn vị', 'Hàm kiểm tra số dư phải trả về thiếu tiền.'],
       ['Tích hợp', 'Ví và đơn giữ nguyên, không phát sinh giao dịch.'],
       ['Người dùng', 'Khách hiểu lý do bị từ chối và biết đơn còn chờ cọc.']],
      [], null, false),
  ],
}
