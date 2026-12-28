import { Buoc, Nho, ViDu, Thi, SoSanh, SoDo, HoiNhanh, BaiMau } from '../../khung'
import { MoBaiYeuCau, BieuDoChiPhiSuaLoi } from './hinh'
import './hinh.css'

const thiYeuCau = ['23h1/II.1a', '23h2/II.1a', '24h1/II.1a', '24h1/II.1c']
const thiNfr = ['23h2/II.1a', '24h1/II.1c']
const thiFr = ['23h1/II.1a', '24h1/II.1a']

export default {
  id: 'yeu-cau',
  so: 4,
  ten: 'Kỹ thuật yêu cầu',
  tomTat: 'Chốt rõ hệ thống phải làm gì và đạt chuẩn nào trước khi vẽ thiết kế hay viết mã.',
  slides: [
    {
      id: 'mo-bai',
      ten: 'Chủ sân nói "nhanh và dễ dùng", cả nhóm hiểu ba kiểu khác nhau',
      nguon: 'Bài 4, trang 1–4',
      buoc: 3,
      noiDung: <>
        <div className="yc-mo">
          <div>
            <p>Tuần đầu làm SCB, chủ sân chỉ nhắn một câu ngắn: cần web đặt sân nhanh, dễ dùng và không trùng lịch. Nếu nhảy vào viết mã ngay, Đăng, Tuân và Bảo sẽ xây ba sản phẩm lệch nhau.</p>
            <Buoc n={2}>
              <ViDu ten="Kỹ thuật yêu cầu (Requirements Engineering)">
                Đây là quy trình tìm ra, phân tích, viết rõ và kiểm tra lại các dịch vụ cùng ràng buộc mà khách hàng cần ở phần mềm.
              </ViDu>
            </Buoc>
            <Buoc n={3}>
              <Nho>Viết yêu cầu rõ ngay từ đầu giúp đội làm đúng cái khách cần, tránh đập đi viết lại.</Nho>
            </Buoc>
          </div>
          <MoBaiYeuCau />
        </div>
      </>,
    },
    {
      id: 'nguoi-dung-he-thong',
      ten: 'Yêu cầu người dùng để khách đọc, yêu cầu hệ thống để lập trình',
      nguon: 'Bài 4, trang 3–7',
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Yêu cầu (requirement) có hai mức: mức trừu tượng dùng khi đấu thầu, mức chi tiết dùng để ký hợp đồng và cài đặt.</p>
        <SoDo w={920} h={184} ten="Hai mức yêu cầu và người đọc" nut={{
          ur: { x: 16, y: 8, w: 360, h: 76, ten: 'Yêu cầu người dùng', phu: 'Ngôn ngữ tự nhiên, sơ đồ ngắn' },
          du: { x: 484, y: 8, w: 420, h: 76, ten: 'Quản lý khách hàng, người dùng', phu: 'Kỹ sư bên khách, kiến trúc sư' },
          sr: { x: 16, y: 100, w: 360, h: 76, ten: 'Yêu cầu hệ thống', phu: 'Cấu trúc chặt, rõ đầu vào và đầu ra', loai: 'nhan', b: 2 },
          ds: { x: 484, y: 100, w: 420, h: 76, ten: 'Lập trình viên, kiến trúc sư', phu: 'Người dùng cuối, kỹ sư bên khách', b: 2 },
        }} noi={[
          { tu: 'ur', den: 'du', nhan: 'Viết cho' },
          { tu: 'ur', den: 'sr', nhan: 'Chi tiết hóa', b: 2 },
          { tu: 'sr', den: 'ds', nhan: 'Cài đặt theo', b: 2 },
        ]} />
        <Buoc n={3}>
          <Nho>Ví dụ SCB: "SCB giữ chỗ chờ cọc" là yêu cầu người dùng; "khóa khung giờ tối đa 10 phút, quá hạn tự hủy, cọc 30%" là yêu cầu hệ thống (tương tự báo cáo thuốc Mentcare).</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'stakeholder',
      ten: 'Bên liên quan gồm cả những người không trực tiếp bấm nút',
      nguon: 'Bài 4, trang 8–10',
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Bên liên quan (system stakeholder) là cá nhân hoặc tổ chức chịu ảnh hưởng từ hệ thống và có quyền lợi hợp pháp.</p>
        <SoDo w={920} h={208} ten="Bốn nhóm stakeholder ở SCB" nut={{
          eu: { x: 16, y: 8, w: 260, h: 80, ten: 'Người dùng cuối', phu: 'Khách đặt sân, Chủ sân' },
          sm: { x: 16, y: 116, w: 260, h: 80, ten: 'Quản lý hệ thống', phu: 'Admin, đội phát triển', b: 2 },
          scb: { x: 356, y: 60, w: 208, h: 84, ten: 'Hệ thống SCB', loai: 'nhan' },
          so: { x: 644, y: 8, w: 260, h: 80, ten: 'Chủ sở hữu', phu: 'Chủ cụm sân đầu tư', b: 2 },
          ex: { x: 644, y: 116, w: 260, h: 80, ten: 'Bên ngoài', phu: 'Brevo, OpenStreetMap', b: 3 },
        }} noi={[
          { tu: 'eu', den: 'scb' },
          { tu: 'sm', den: 'scb', b: 2 },
          { tu: 'so', den: 'scb', b: 2 },
          { tu: 'scb', den: 'ex', b: 3 },
        ]} />
        <Buoc n={3}>
          <Nho>Ở Mentcare có bác sĩ, y tá, lễ tân, IT và quản lý y đức; ở ATM có thêm ngân hàng khác, marketing và cơ quan điều phối.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'fr-nfr-domain',
      ten: 'Phân biệt yêu cầu chức năng, phi chức năng và miền ứng dụng',
      nguon: 'Bài 4, trang 12–14 · Quản lý yêu cầu, trang 2',
      thi: thiYeuCau,
      buoc: 3,
      noiDung: <>
        <p>Khi đọc một đề bài, bạn cần tách yêu cầu thành ba nhóm rõ ràng để không viết lẫn lộn giữa tính năng và ràng buộc chất lượng.</p>
        <div className="yc-luoi3">
          <div className="yc-o">
            <strong>Chức năng (Functional · FR)</strong>
            Mô tả dịch vụ hệ thống cung cấp, cách xử lý đầu vào và cả điều hệ thống không làm. Ví dụ: <Thi>Khách hàng đặt sân, đặt cọc 30% từ ví, hủy đơn.</Thi>
          </div>
          <Buoc n={2}>
            <div className="yc-o yc-buoc">
              <strong>Phi chức năng (Non-functional · NFR)</strong>
              Ràng buộc về thời gian, bảo mật, chuẩn phát triển, thường áp lên toàn hệ thống. Ví dụ: <Thi>Trang tìm sân tải dưới 3 giây ở 95% lượt tải.</Thi>
            </div>
          </Buoc>
          <Buoc n={3}>
            <div className="yc-o yc-buoc">
              <strong>Miền ứng dụng (Domain)</strong>
              Ràng buộc xuất phát từ nghiệp vụ chuyên ngành. Ví dụ: y tế dùng mã bệnh ICD-10, kế toán lưu hóa đơn 10 năm, SCB áp QĐ5 hoàn cọc theo mốc 12 và 24 giờ.
            </div>
          </Buoc>
        </div>
        <Buoc n={3}>
          <Nho>FR trả lời câu hỏi "hệ thống làm gì", NFR trả lời "hệ thống làm tốt cỡ nào và chịu ràng buộc gì".</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'nhap-nhang-nhat-quan',
      ten: 'Yêu cầu nhập nhằng khiến lập trình viên làm sai ý khách hàng',
      nguon: 'Bài 4, trang 15–16',
      buoc: 3,
      noiDung: <>
        <p>Trong hệ thống Mentcare, yêu cầu ghi "người dùng có thể tìm kiếm danh sách lịch hẹn ở tất cả phòng khám". Chỉ riêng chữ "tìm kiếm" đã gây ra hai cách hiểu đối lập.</p>
        <div className="yc-hai">
          <div className="yc-the">
            <h3>Ý định người dùng</h3>
            <p>Gõ tên một bệnh nhân rồi tìm luôn trên toàn bộ phòng khám trong hệ thống.</p>
          </div>
          <Buoc n={2}>
            <div className="yc-the yc-loi yc-buoc">
              <h3>Cách lập trình viên hiểu</h3>
              <p>Phải chọn trước một phòng khám cụ thể rồi mới được tìm tên bệnh nhân trong phòng đó.</p>
            </div>
          </Buoc>
        </div>
        <Buoc n={3}>
          <Nho>Lý tưởng là yêu cầu vừa <strong>hoàn chỉnh (complete)</strong>, đủ mọi dịch vụ khách cần, vừa <strong>nhất quán (consistent)</strong>, không tự mâu thuẫn. Thực tế hệ thống phức tạp nên rất khó đạt tuyệt đối cả hai ngay lần đầu.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'nfr-sinh-fr',
      ten: 'Một NFR có thể định hình kiến trúc và sinh ra nhiều chức năng',
      nguon: 'Bài 4, trang 17–18 · Quản lý yêu cầu, trang 4',
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Thiếu một nút bấm khách vẫn dùng tạm được, nhưng sập giờ cao điểm hay lộ mật khẩu thì hệ thống vô dụng. NFR tác động lên toàn kiến trúc.</p>
        <SoDo w={920} h={184} ten="NFR phát sinh ra các FR mới" nut={{
          n1: { x: 16, y: 8, w: 340, h: 76, ten: 'NFR: Bảo mật dữ liệu khách', phu: 'Chỉ người đã xác thực truy cập', loai: 'nhan' },
          f1: { x: 468, y: 8, w: 436, h: 76, ten: 'FR: Đăng nhập, phân quyền', phu: 'Đổi mật khẩu định kỳ sau 90 ngày', b: 2 },
          n2: { x: 16, y: 100, w: 340, h: 76, ten: 'NFR: Upload dưới 2 giây', phu: 'Đảm bảo tốc độ phản hồi', loai: 'nhan', b: 2 },
          f2: { x: 468, y: 100, w: 436, h: 76, ten: 'FR: Giới hạn tệp tối đa 10 MB', phu: 'Từ chối tệp vượt ngưỡng ngay', b: 3 },
        }} noi={[
          { tu: 'n1', den: 'f1', nhan: 'Phát sinh', b: 2 },
          { tu: 'n2', den: 'f2', nhan: 'Giới hạn', b: 3 },
        ]} />
        <Buoc n={3}>
          <Nho>Ở SCB, NFR "chống trùng lịch khi đặt cùng lúc" buộc Tuân và Bảo dùng giao dịch khóa dữ liệu trong MariaDB.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'phan-loai-nfr',
      ten: 'Yêu cầu phi chức năng gồm ba nhóm: sản phẩm, tổ chức và bên ngoài',
      nguon: 'Bài 4, trang 19–21 · Quản lý yêu cầu, trang 5–7',
      thi: thiNfr,
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Sommerville chia NFR thành ba nhánh theo nguồn gốc ràng buộc để dễ rà soát khi viết đặc tả và làm bài thi.</p>
        <SoDo w={920} h={220} ten="Ba nhánh phân loại yêu cầu phi chức năng" nut={{
          goc: { x: 320, y: 8, w: 280, h: 52, ten: 'Yêu cầu phi chức năng', loai: 'nhan' },
          sp: { x: 16, y: 92, w: 272, h: 116, ten: 'Sản phẩm (Product)', phu: 'Hiệu năng, lưu trữ, độ tin cậy, bảo mật, dễ dùng' },
          tc: { x: 324, y: 92, w: 272, h: 116, ten: 'Tổ chức (Organizational)', phu: 'Ngôn ngữ lập trình, CI/CD, máy chủ vận hành', b: 2 },
          ng: { x: 632, y: 92, w: 272, h: 116, ten: 'Bên ngoài (External)', phu: 'Pháp lý, thuế, riêng tư (GDPR), đạo đức WCAG', b: 3 },
        }} noi={[
          { tu: 'goc', den: 'sp', tuCanh: 'duoi', denCanh: 'tren' },
          { tu: 'goc', den: 'tc', tuCanh: 'duoi', denCanh: 'tren', b: 2 },
          { tu: 'goc', den: 'ng', tuCanh: 'duoi', denCanh: 'tren', b: 3 },
        ]} />
        <Buoc n={3}>
          <Nho>Ở SCB: tải trang dưới 3 giây là <Thi>sản phẩm</Thi>, mỗi PR phải có một người duyệt và vượt qua CI trước khi gộp là <Thi>tổ chức</Thi>, ghi nguồn OpenStreetMap là <Thi>bên ngoài</Thi>.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'do-duoc-nfr',
      ten: 'Yêu cầu phi chức năng phải đo được thì mới kiểm thử được',
      nguon: 'Bài 4, trang 22–24',
      thi: thiNfr,
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Viết "dễ dùng" hay "nhanh" thì không kiểm thử được. Mỗi thuộc tính chất lượng phải gắn một thước đo cụ thể.</p>
        <div className="yc-bang">
          <SoSanh cot={['Thuộc tính', 'Thước đo cụ thể', 'Ví dụ áp dụng']} hang={[
            ['Tốc độ (Speed)', 'Giao dịch/giây, thời gian phản hồi', '95% lượt tải trang tìm sân và lịch trống mất tối đa 3 giây trên mạng 4G với 50 cơ sở. API đọc phản hồi dưới 1 giây ở 95% yêu cầu với 20 người đồng thời.'],
            ['Kích thước (Size)', 'Dung lượng MB, GB lưu trữ', 'Lưu 20.000 đơn trong gói 20 GB.'],
            { b: 2, o: ['Dễ dùng (Ease of use)', 'Thời gian đào tạo, số lỗi/giờ', 'Bác sĩ dùng hết chức năng sau 4 giờ đào tạo, tối đa 2 lỗi/giờ.'] },
            { b: 2, o: ['Độ tin cậy (Reliability)', 'Xác suất ngừng, độ sẵn sàng', 'Ngừng có kế hoạch tối đa 1 giờ/tuần.'] },
            { b: 3, o: ['Độ bền (Robustness)', 'Thời gian khôi phục sau sự cố', 'Tự khởi động lại trong tối đa 5 phút, không mất đơn.'] },
            { b: 3, o: ['Khả chuyển (Portability)', 'Số nền tảng, trình duyệt', 'Chạy đúng trên 2 bản mới nhất của Chrome, Edge, Firefox, Safari.'] },
          ]} />
        </div>
      </>,
    },
    {
      id: 'sua-5-cau-nhap-nhang',
      ten: 'Sửa năm câu nhập nhằng của thầy thành yêu cầu đo được',
      nguon: 'Quản lý yêu cầu, trang 3',
      thi: thiNfr,
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Thay mọi tính từ chung chung bằng danh sách định dạng cụ thể hoặc con số đo được.</p>
        <div className="yc-sua">
          <div className="yc-hang">
            <span className="yc-mo-ho">Xuất dữ liệu ra nhiều định dạng phổ biến.</span>
            <span className="yc-mui">→</span>
            <span className="yc-do">Xuất danh sách đơn ra tệp CSV, XLSX và PDF (UTF-8).</span>
          </div>
          <div className="yc-hang">
            <span className="yc-mo-ho">Hiển thị báo cáo doanh thu gần đây cho quản lý.</span>
            <span className="yc-mui">→</span>
            <span className="yc-do">Hiển thị doanh thu 7 ngày, 30 ngày gần nhất và khoảng ngày tự chọn.</span>
          </div>
          <Buoc n={2}>
            <div className="yc-hang yc-buoc">
              <span className="yc-mo-ho">Giao diện trang chủ trực quan, đẹp mắt, dễ dùng.</span>
              <span className="yc-mui">→</span>
              <span className="yc-do">Khách mới tìm, đặt và cọc xong trong tối đa 5 phút không cần hướng dẫn.</span>
            </div>
          </Buoc>
          <Buoc n={2}>
            <div className="yc-hang yc-buoc">
              <span className="yc-mo-ho">Mật khẩu người dùng tạo phải đủ mạnh.</span>
              <span className="yc-mui">→</span>
              <span className="yc-do">Mật khẩu dài tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt; băm bằng Bcrypt.</span>
            </div>
          </Buoc>
          <Buoc n={3}>
            <div className="yc-hang yc-buoc">
              <span className="yc-mo-ho">Hệ thống phản hồi nhanh khi người dùng tìm kiếm.</span>
              <span className="yc-mui">→</span>
              <span className="yc-do">95% lượt tải trang tìm sân và lịch trống mất tối đa 3 giây trên mạng 4G với 50 cơ sở; API đọc phản hồi dưới 1 giây ở 95% yêu cầu với 20 người đồng thời.</span>
            </div>
          </Buoc>
        </div>
      </>,
    },
    {
      id: 'hoi-nhanh-1',
      ten: 'Thử phân loại và bắt lỗi yêu cầu trong 10 giây',
      nguon: 'Bài 4, trang 12–24',
      noiDung: <>
        <HoiNhanh
          hoi='Câu nào là yêu cầu phi chức năng về hiệu năng có thể kiểm thử?'
          luaChon={[
            'A. Hệ thống phải chạy thật nhanh và bảo mật cao.',
            'B. Khách hàng có thể hủy đơn đặt sân trước giờ chơi.',
            'C. 95% yêu cầu đặt sân phản hồi dưới 2 giây với 20 người dùng đồng thời.',
            'D. Dữ liệu thuế phải lưu tối thiểu 10 năm theo Luật Kế toán.',
          ]}
          dapAn='Đáp án C. Câu A nói về hiệu năng nhưng mơ hồ, không đo được. Câu B là yêu cầu chức năng (FR). Câu D là yêu cầu bên ngoài về pháp lý, không phải hiệu năng. Câu C là NFR về hiệu năng có con số rõ ràng để kiểm thử.'
        />
      </>,
    },
    {
      id: 'cong-thuc-phong-thi',
      ten: 'Công thức ba bước liệt kê yêu cầu không bao giờ thiếu ý trong phòng thi',
      nguon: 'Bổ sung',
      thi: thiYeuCau,
      buoc: 3,
      noiDung: <>
        <p>Đề thi thường cho một tình huống mới (ngân hàng số, hội họp trực tuyến, thanh toán UPI) và bắt liệt kê FR cùng tối thiểu 3 NFR. Bạn cứ đi đúng ba bước này.</p>
        <SoDo w={920} h={168} ten="Ba bước liệt kê yêu cầu trong phòng thi" nut={{
          b1: { x: 16, y: 20, w: 264, h: 128, ten: '1. Soi từng vai trò', phu: 'Khách, Chủ sân, Admin, hệ thống ngoài' },
          b2: { x: 328, y: 20, w: 264, h: 128, ten: '2. Nhặt động từ -> FR', phu: 'Đăng nhập, tìm, đặt, cọc, hủy, quản lý, thống kê', b: 2 },
          b3: { x: 640, y: 20, w: 264, h: 128, ten: '3. Quét 6 chiều NFR', phu: 'Hiệu năng, bảo mật, sẵn sàng, dễ dùng, tương thích, pháp lý', loai: 'nhan', b: 3 },
        }} noi={[
          { tu: 'b1', den: 'b2', chay: true, b: 2 },
          { tu: 'b2', den: 'b3', chay: true, b: 3 },
        ]} />
        <Buoc n={3}>
          <Nho>Mỗi NFR viết ra <Thi>bắt buộc phải kèm con số hoặc tiêu chuẩn đo được</Thi> (giây, %, số người đồng thời, thuật toán mã hóa, chuẩn trình duyệt).</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'bai-mau-nfr',
      ten: 'Nêu ít nhất 3 yêu cầu phi chức năng cho hệ thống trong đề thi',
      tomTat: 'Cách viết 3 yêu cầu phi chức năng có số đo cụ thể',
      nguon: 'Bài 4, trang 19–24 · Bổ sung',
      thi: thiNfr,
      buoc: 2,
      noiDung: <>
        <p className="yc-gon">Đề 23h2/II.1a (UPI) và 24h1/II.1c (ngân hàng số) yêu cầu nêu ít nhất 3 NFR. Chọn 3–4 chiều có số đo rõ và gắn ngữ cảnh đề.</p>
        <Buoc n={2}>
          <BaiMau>
            <ol className="yc-ol">
              <li><Thi>Hiệu năng (Performance)</Thi>: 95% giao dịch truy vấn số dư hoặc tạo yêu cầu thanh toán phản hồi trong tối đa 2 giây với 1.000 người dùng đồng thời.</li>
              <li><Thi>Bảo mật (Security)</Thi>: Truyền dữ liệu qua HTTPS/TLS 1.3; mật khẩu băm Bcrypt; chuyển tiền bắt buộc xác thực 2 lớp (PIN và OTP), tự khóa phiên sau 5 phút không thao tác.</li>
              <li><Thi>Độ sẵn sàng và khôi phục</Thi>: Hoạt động 24/7 với độ sẵn sàng tối thiểu 99,9%/tháng; khôi phục sau sự cố trong tối đa 5 phút và không làm sai số dư.</li>
              <li><Thi>Khả năng sử dụng (Usability)</Thi>: Người dùng mới hoàn tất quét QR thanh toán trong tối đa 2 phút không cần hướng dẫn; thông báo lỗi rõ bằng tiếng Việt.</li>
            </ol>
          </BaiMau>
        </Buoc>
      </>,
    },
    {
      id: 'bai-mau-fr-nfr',
      ten: 'Liệt kê ít nhất 7 FR và 3 NFR cho ứng dụng hội họp trực tuyến',
      tomTat: 'Liệt kê 7 FR và 3 NFR cho ứng dụng hội họp trực tuyến',
      nguon: 'Bài 4, trang 12–24 · Bổ sung',
      thi: ['23h1/II.1a'],
      buoc: 2,
      noiDung: <>
        <BaiMau>
          <div className="yc-hai">
            <div>
              <h3>7 yêu cầu chức năng (FR)</h3>
              <ol className="yc-ol">
                <li><Thi>Đăng nhập, quản lý tài khoản</Thi> (người tổ chức và tham gia).</li>
                <li><Thi>Tạo phòng, sinh mã mời</Thi>, lên lịch họp định kỳ (tổ chức).</li>
                <li><Thi>Duyệt phòng chờ</Thi> và cấp quyền đồng chủ trì (tổ chức).</li>
                <li><Thi>Tắt micro, mời người vi phạm ra</Thi>, khóa phòng (tổ chức).</li>
                <li><Thi>Ghi hình cuộc họp</Thi> và tải tệp lưu trữ (tổ chức).</li>
                <li><Thi>Vào phòng bằng mã</Thi>, bật/tắt mic, camera, giơ tay (tham gia).</li>
                <li><Thi>Chia sẻ màn hình, nhắn tin</Thi> và gửi tệp trong phòng (tham gia).</li>
              </ol>
            </div>
            <Buoc n={2}>
              <div>
                <h3>3 yêu cầu phi chức năng (NFR)</h3>
                <ol className="yc-ol" start={8}>
                  <li><Thi>Hiệu năng</Thi>: Độ trễ âm thanh và hình ảnh dưới 300 ms với phòng 100 người đồng thời.</li>
                  <li><Thi>Bảo mật</Thi>: Mã hóa đầu cuối luồng gọi, mật khẩu phòng băm an toàn, khóa sau 5 lần sai.</li>
                  <li><Thi>Khả chuyển &amp; sẵn sàng</Thi>: Chạy trên 2 bản mới nhất của Chrome, Edge, Safari, di động; sẵn sàng tối thiểu 99,9%/tháng.</li>
                </ol>
              </div>
            </Buoc>
          </div>
        </BaiMau>
      </>,
    },
    {
      id: 'bai-mau-fr-ngan-hang',
      ten: 'Đóng vai BA, liệt kê các tính năng chính của ứng dụng ngân hàng số',
      tomTat: 'Liệt kê các tính năng chính của ngân hàng số (vai trò người dùng)',
      nguon: 'Bài 4, trang 12–16 · Bổ sung',
      thi: ['24h1/II.1a'],
      buoc: 2,
      noiDung: <>
        <p className="yc-gon">Đề 24h1/II.1a hỏi các tính năng chính của ứng dụng ngân hàng số ở vai trò khách hàng cá nhân.</p>
        <Buoc n={2}>
          <BaiMau>
            <ol className="yc-ol">
              <li><Thi>Đăng nhập và xác thực</Thi>: Đăng ký, đăng nhập bằng mật khẩu hoặc sinh trắc học, đổi mật khẩu và xác thực OTP cho giao dịch.</li>
              <li><Thi>Xem số dư và lịch sử giao dịch</Thi>: Tra cứu số dư các tài khoản thanh toán, lọc và xuất sao kê giao dịch theo thời gian.</li>
              <li><Thi>Chuyển tiền</Thi>: Chuyển tiền nội bộ hoặc liên ngân hàng 24/7 theo số tài khoản, số thẻ hoặc danh bạ đã lưu.</li>
              <li><Thi>Thanh toán QR</Thi>: Quét mã QR tại điểm bán hoặc chọn ảnh QR từ máy để thanh toán nhanh.</li>
              <li><Thi>Thanh toán hóa đơn</Thi>: Nạp tiền điện thoại, thanh toán điện, nước, internet và lưu mẫu hóa đơn định kỳ.</li>
              <li><Thi>Quản lý thẻ</Thi>: Xem thông tin thẻ, khóa hoặc mở khóa thẻ tạm thời, đổi PIN và đặt hạn mức chi tiêu.</li>
              <li><Thi>Tiết kiệm và thông báo</Thi>: Mở hoặc tất toán sổ tiết kiệm trực tuyến và nhận thông báo biến động số dư tức thời.</li>
            </ol>
          </BaiMau>
        </Buoc>
      </>,
    },
    {
      id: 'dac-ta-tu-nhien',
      ten: 'Năm cách đặc tả và bốn quy tắc viết ngôn ngữ tự nhiên',
      nguon: 'Bài 4, trang 26–30',
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Năm cách đặc tả: ngôn ngữ tự nhiên, ngôn ngữ có cấu trúc, ngôn ngữ mô tả thiết kế, đồ họa và toán học.</p>
        <Buoc n={2}>
          <div className="yc-luoi2 yc-buoc">
            <div className="yc-o">
              <strong>1. Chọn một khuôn chuẩn</strong>
              Mọi câu yêu cầu dùng chung một mẫu trình bày để người đọc dễ dò.
            </div>
            <div className="yc-o">
              <strong>2. Nhất quán "phải/sẽ" và "nên"</strong>
              Dùng "phải/sẽ" cho yêu cầu bắt buộc, dùng "nên" cho yêu cầu mong muốn.
            </div>
            <div className="yc-o">
              <strong>3. Đánh dấu ý chính, tránh thuật ngữ khó</strong>
              In đậm phần cốt lõi, viết sao cho khách không học CNTT vẫn hiểu.
            </div>
            <div className="yc-o">
              <strong>4. Giải thích lý do (rationale)</strong>
              Nêu vì sao cần yêu cầu (ví dụ bơm insulin đo 1 lần/phút để tránh đường tăng cao).
            </div>
          </div>
        </Buoc>
        <Buoc n={3}>
          <Nho>Ngôn ngữ tự nhiên dễ hiểu nhất nhưng dễ nhập nhằng nếu bỏ qua bốn quy tắc trên.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'dac-ta-cau-truc-bang',
      ten: 'Form chuẩn và User Story giúp viết yêu cầu bớt mơ hồ',
      nguon: 'Bài 4, trang 31–33 · Quản lý yêu cầu, trang 8',
      buoc: 3,
      noiDung: <>
        <p>Khi ngôn ngữ tự nhiên chưa đủ chặt, kỹ sư dùng biểu mẫu cố định (structured specification) để mọi yêu cầu đi theo đúng một khung.</p>
        <Buoc n={2}>
          <div className="yc-luoi2 yc-buoc">
            <div className="yc-o">
              <strong>7 mục của Form chuẩn (máy bơm insulin)</strong>
              Gồm: Tên hàm, Mô tả, Đầu vào và nguồn, Đầu ra và đích, Dữ liệu phụ cần dùng, Hành động cần làm, Tiền điều kiện, Hậu điều kiện và Hiệu ứng phụ.
            </div>
            <div className="yc-o">
              <strong>User Story (Agile)</strong>
              Mẫu: "Là [Vai trò], tôi muốn [làm gì] để [lợi ích]." Ví dụ SCB: Là khách hàng, tôi muốn xem trước tổng tiền và cọc để kiểm tra trước khi đặt.
            </div>
          </div>
        </Buoc>
        <Buoc n={3}>
          <Nho>Form chuẩn hợp với hệ thống có logic tính toán chặt; User Story hợp với nhóm Agile trao đổi nhanh với khách hàng.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'bang-quyet-dinh',
      ten: 'Bảng quyết định tách rõ từng nhánh điều kiện và công thức tính',
      nguon: 'Bài 4, trang 33–35 · SCB QĐ5',
      buoc: 3,
      noiDung: <>
        <div className="yc-bang">
          <SoSanh cot={['Điều kiện (QĐ5 hoàn cọc SCB)', 'Hành động của hệ thống']} hang={[
            ['Hủy trước giờ chơi từ 24 giờ trở lên', 'Hoàn 80% tiền cọc về ví khách, 20% về ví chủ sân.'],
            { b: 2, o: ['Hủy từ 12 giờ đến dưới 24 giờ', 'Hoàn 50% tiền cọc về ví khách, 50% về ví chủ sân.'] },
            { b: 2, o: ['Hủy dưới 12 giờ trước giờ chơi', 'Hoàn 0%, chuyển 100% tiền cọc về ví chủ sân.'] },
          ]} />
        </div>
        <Buoc n={3}>
          <ViDu ten="Công thức tính liều máy bơm insulin (Bài 4, trang 33–35)">
            Đường huyết giảm, ổn định hoặc tăng chậm dần thì CompDose bằng 0. Nếu tăng đều hoặc nhanh dần thì làm tròn (r2 − r1)/4; kết quả làm tròn bằng 0 thì dùng MinimumDose.
          </ViDu>
        </Buoc>
      </>,
    },
    {
      id: 'quy-trinh-re',
      ten: 'Kỹ thuật yêu cầu lặp lại qua năm hoạt động trong suốt dự án',
      nguon: 'Bài 4, trang 37–39',
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Quy trình kỹ thuật yêu cầu (RE process) gồm năm hoạt động cốt lõi đan xen và lặp lại suốt dự án.</p>
        <SoDo w={920} h={204} ten="Năm hoạt động của quy trình kỹ thuật yêu cầu" nut={{
          kt: { x: 16, y: 12, w: 152, h: 76, ten: '1. Nghiên cứu khả thi' },
          tt: { x: 204, y: 12, w: 152, h: 76, ten: '2. Thu thập yêu cầu', b: 2 },
          pt: { x: 392, y: 12, w: 152, h: 76, ten: '3. Phân tích và đặc tả', loai: 'nhan', b: 2 },
          td: { x: 580, y: 12, w: 152, h: 76, ten: '4. Thẩm định yêu cầu', b: 3 },
          qt: { x: 768, y: 12, w: 140, h: 76, ten: '5. Quản trị thay đổi', b: 3 },
          srs: { x: 344, y: 136, w: 248, h: 52, ten: 'Tài liệu yêu cầu (SRS)', b: 3 },
        }} noi={[
          { tu: 'kt', den: 'tt', b: 2 },
          { tu: 'tt', den: 'pt', chay: true, b: 2 },
          { tu: 'pt', den: 'td', chay: true, b: 3 },
          { tu: 'td', den: 'qt', b: 3 },
          { tu: 'pt', den: 'srs', b: 3 },
          { tu: 'td', den: 'tt', tuCanh: 'duoi', denCanh: 'duoi', qua: [[656, 116], [280, 116]], nhan: 'Sửa lại nếu sai', net: true, b: 3 },
        ]} />
        <Buoc n={3}>
          <Nho>Từ góc nhìn quy trình phần mềm, RE bắt đầu ngay lúc giao tiếp với khách và kéo dài sang cả giai đoạn mô hình hóa.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'nghien-cuu-kha-thi',
      ten: 'Nghiên cứu khả thi trả lời ba câu hỏi trước khi đổ tiền làm dự án',
      nguon: 'Bài 4, trang 40',
      buoc: 3,
      noiDung: <>
        <p>Nghiên cứu khả thi (feasibility study) là khảo sát ngắn và tập trung để quyết định có nên triển khai hệ thống hay không, tránh làm nửa chừng mới phát hiện bất khả thi.</p>
        <div className="yc-luoi3">
          <div className="yc-o">
            <strong>1. Mục tiêu tổ chức</strong>
            Hệ thống có thật sự giải quyết bài toán kinh doanh không? Với SCB: có giảm trùng lịch và tăng tỉ lệ lấp đầy sân không?
          </div>
          <Buoc n={2}>
            <div className="yc-o yc-buoc">
              <strong>2. Công nghệ và ngân sách</strong>
              Nhóm có làm kịp bằng công nghệ hiện có và chi phí cho phép không? Nhóm Hậu chọn React, FastAPI và MariaDB vì cả nhóm đã quen tay.
            </div>
          </Buoc>
          <Buoc n={3}>
            <div className="yc-o yc-buoc">
              <strong>3. Tích hợp hệ thống sẵn có</strong>
              Hệ thống có nối được với dịch vụ đang dùng không? SCB tích hợp được Brevo gửi OTP và OpenStreetMap miễn phí, chưa tích hợp cổng ngân hàng thật nên dùng ví nội bộ.
            </div>
          </Buoc>
        </div>
      </>,
    },
    {
      id: 'thu-thap-kho-khan',
      ten: 'Thu thập yêu cầu đi theo vòng xoắn bốn bước và gặp năm trở ngại',
      nguon: 'Bài 4, trang 42–45',
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Kỹ sư làm việc với stakeholder, tài liệu và hệ thống tương tự qua bốn bước lặp lại để phát hiện yêu cầu thật.</p>
        <SoDo w={920} h={116} ten="Vòng xoắn bốn bước thu thập và phân tích yêu cầu" nut={{
          s1: { x: 16, y: 12, w: 196, h: 88, ten: '1. Nhận diện', phu: 'Hỏi stakeholder, đọc tài liệu' },
          s2: { x: 248, y: 12, w: 196, h: 88, ten: '2. Phân loại', phu: 'Gom nhóm liên quan', b: 2 },
          s3: { x: 480, y: 12, w: 196, h: 88, ten: '3. Ưu tiên', phu: 'Thương lượng xung đột', b: 2 },
          s4: { x: 712, y: 12, w: 192, h: 88, ten: '4. Đặc tả', phu: 'Viết tài liệu rồi lặp tiếp', loai: 'nhan', b: 2 },
        }} noi={[
          { tu: 's1', den: 's2', b: 2 },
          { tu: 's2', den: 's3', b: 2 },
          { tu: 's3', den: 's4', b: 2 },
        ]} />
        <Buoc n={3}>
          <ViDu ten="Năm khó khăn hay gặp">
            (1) Stakeholder không biết mình cần gì; (2) dùng thuật ngữ riêng; (3) yêu cầu xung đột giữa các bên (khách muốn hủy sát giờ vẫn hoàn tiền, chủ sân muốn giữ cọc); (4) yếu tố tổ chức, chính trị; (5) yêu cầu đổi ngay lúc đang phân tích.
          </ViDu>
        </Buoc>
      </>,
    },
    {
      id: 'phuong-phap-phong-van',
      ten: 'Bảy phương pháp nhận diện yêu cầu và giới hạn của phỏng vấn',
      nguon: 'Bài 4, trang 46–48',
      buoc: 3,
      noiDung: <>
        <p>Kỹ sư phần mềm có bảy công cụ chính để khai thác yêu cầu từ người dùng và hiện trường.</p>
        <div className="yc-chip">
          <span className="yc-chinh">Phỏng vấn</span>
          <span>Quan sát</span>
          <span>Bảng câu hỏi</span>
          <span>Nghiên cứu tài liệu</span>
          <span>Hội thảo JAD</span>
          <span>Làm bản mẫu</span>
          <span>Mô hình đồ họa</span>
        </div>
        <Buoc n={2}>
          <div className="yc-hai yc-buoc">
            <div className="yc-the">
              <h3>Phỏng vấn đóng và mở</h3>
              <p>Phỏng vấn đóng đi theo bộ câu hỏi soạn sẵn. Phỏng vấn mở để stakeholder nói tự do nhằm phát hiện vấn đề mới. Thực tế nên kết hợp cả hai, giữ tâm thế cởi mở và dùng bản mẫu để gợi chuyện.</p>
            </div>
            <Buoc n={3}>
              <div className="yc-the yc-loi yc-buoc">
                <h3>Nhược điểm cần bù bằng quan sát</h3>
                <p>Phỏng vấn giúp hiểu tổng quan nhưng kém trong việc lấy kiến thức miền: kỹ sư không hiểu hết thuật ngữ ngành, còn stakeholder bỏ qua những bước họ làm quen tay mỗi ngày.</p>
              </div>
            </Buoc>
          </div>
        </Buoc>
      </>,
    },
    {
      id: 'story-scenario-usecase',
      ten: 'Đi từ câu chuyện người dùng sang kịch bản rồi sang Use Case',
      nguon: 'Bài 4, trang 49–55 · Quản lý yêu cầu, trang 9',
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Khách hàng dễ góp ý khi nhìn tình huống thực tế (story, scenario) hơn là đọc đặc tả khô khan.</p>
        <SoDo w={920} h={156} ten="Từ User Story sang Scenario và Use Case" nut={{
          st: { x: 8, y: 16, w: 228, h: 124, ten: 'User Story', phu: 'Thu ngân tạo QR MoMo, khách quét' },
          sc: { x: 356, y: 16, w: 228, h: 124, ten: 'Scenario (5 phần)', phu: 'Ban đầu, luồng chính, trục trặc, đồng thời, kết thúc', loai: 'nhan', b: 2 },
          uc: { x: 704, y: 16, w: 208, h: 124, ten: 'Use Case (UML)', phu: 'Vẽ actor và tương tác (Bài 5)', b: 3 },
        }} noi={[
          { tu: 'st', den: 'sc', nhan: 'Cấu trúc hóa', chay: true, b: 2 },
          { tu: 'sc', den: 'uc', nhan: 'Mô hình hóa', chay: true, b: 3 },
        ]} />
        <Buoc n={2}>
          <ViDu ten="Kịch bản QR MoMo và iLearn tải ảnh">
            MoMo: POS chờ thanh toán, thu ngân tạo QR, khách quét và xác nhận trong 3 giây rồi in hóa đơn (quá 60 giây báo hết hạn, mất mạng chuyển tiền mặt). Với iLearn: người dùng tải ảnh, hệ thống báo người duyệt, xử lý trùng tên và đặt ảnh ở trạng thái chờ duyệt.
          </ViDu>
        </Buoc>
      </>,
    },
    {
      id: 'hoi-nhanh-2',
      ten: 'Chọn kỹ thuật thu thập phù hợp khi gặp quy trình quen tay',
      nguon: 'Bài 4, trang 46–53',
      noiDung: <>
        <HoiNhanh
          hoi='Chủ sân trả lời phỏng vấn rất chung chung vì nhiều thao tác ghi sổ họ làm theo thói quen mỗi tối. Hậu nên bổ sung kỹ thuật nào để phát hiện các quy tắc ẩn?'
          luaChon={[
            'A. Gửi thêm bảng câu hỏi trắc nghiệm qua email.',
            'B. Đến trực tiếp quầy thu ngân quan sát một buổi tối đông khách và dựng bản mẫu cho chủ sân thử.',
            'C. Viết đặc tả toán học ngay từ đầu.',
            'D. Chỉ đọc sách giáo khoa về thể thao.',
          ]}
          dapAn='Đáp án B. Phỏng vấn yếu ở chỗ stakeholder quên kể các thói quen hiển nhiên. Quan sát trực tiếp (ethnography/observation) kết hợp bản mẫu giúp lộ ra các quy tắc thực tế như xử lý khách đổi giờ sát nút.'
        />
      </>,
    },
    {
      id: 'tham-dinh-tieu-chi',
      ten: 'Thẩm định yêu cầu sớm vì sửa sau bàn giao có thể tốn gấp 100 lần',
      nguon: 'Bài 4, trang 57–58',
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">Thẩm định yêu cầu (validation) kiểm tra bộ yêu cầu có đúng nhu cầu khách hàng không. Sửa lỗi yêu cầu sau bàn giao có thể tốn gấp 100 lần sửa lỗi cài đặt.</p>
        <BieuDoChiPhiSuaLoi />
        <Buoc n={3}>
          <div className="yc-chip yc-buoc">
            <span className="yc-chinh">Hợp lệ (Validity)</span>
            <span>Nhất quán (Consistency)</span>
            <span>Đầy đủ (Completeness)</span>
            <span>Thực tế (Realism)</span>
            <span>Kiểm định được (Verifiability)</span>
          </div>
        </Buoc>
      </>,
    },
    {
      id: 'ky-thuat-tham-dinh',
      ten: 'Ba kỹ thuật thẩm định và bốn tiêu chí khi duyệt yêu cầu',
      nguon: 'Bài 4, trang 59–61',
      buoc: 3,
      noiDung: <>
        <p>Để kiểm tra tài liệu yêu cầu trước khi chuyển sang thiết kế, nhóm kết hợp ba kỹ thuật thẩm định sau.</p>
        <div className="yc-luoi3">
          <div className="yc-o">
            <strong>1. Duyệt yêu cầu (Reviews)</strong>
            Khách hàng và đội phát triển cùng đọc rà soát từng mục định kỳ, có thể hình thức hoặc trao đổi trực tiếp.
          </div>
          <Buoc n={2}>
            <div className="yc-o yc-buoc">
              <strong>2. Bản mẫu (Prototyping)</strong>
              Dựng bản chạy thử giao diện đặt sân để chủ sân bấm thử và phát hiện ngay chỗ bất hợp lý.
            </div>
          </Buoc>
          <Buoc n={2}>
            <div className="yc-o yc-buoc">
              <strong>3. Sinh test-case</strong>
              Thử viết ca kiểm thử từ yêu cầu. Nếu một yêu cầu không viết nổi test-case thì yêu cầu đó đang mơ hồ.
            </div>
          </Buoc>
        </div>
        <Buoc n={3}>
          <Nho>Khi duyệt yêu cầu, kiểm bốn điểm: <strong>Kiểm định được (Verifiability)</strong>, <strong>Dễ hiểu (Comprehensibility)</strong>, <strong>Lần vết được nguồn gốc (Traceability)</strong> và <strong>Thích ứng khi sửa đổi (Adaptability)</strong>.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'quan-tri-thay-doi',
      ten: 'Yêu cầu luôn đổi nên cần kế hoạch lần vết và quy trình duyệt thay đổi',
      nguon: 'Bài 4, trang 63–67',
      buoc: 3,
      noiDung: <>
        <p>Yêu cầu thay đổi vì ba lý do: môi trường kinh doanh và công nghệ thay đổi, người trả tiền hiếm khi là người dùng trực tiếp, và cộng đồng người dùng đa dạng có nhu cầu khác nhau.</p>
        <SoDo w={920} h={168} ten="Quy trình quản lý thay đổi yêu cầu" nut={{
          vd: { x: 16, y: 24, w: 184, h: 112, ten: 'Vấn đề hoặc đề nghị mới', phu: 'Ví dụ: thêm tính năng ghép đội' },
          pt: { x: 248, y: 24, w: 196, h: 112, ten: '1. Phân tích vấn đề', phu: 'Kiểm tính hợp lệ, đặc tả thay đổi', b: 2 },
          ul: { x: 492, y: 24, w: 196, h: 112, ten: '2. Ước lượng', phu: 'Lần vết ảnh hưởng, chi phí', loai: 'nhan', b: 2 },
          cd: { x: 736, y: 24, w: 168, h: 112, ten: '3. Cài đặt thay đổi', phu: 'Sửa SRS, thiết kế, mã', b: 3 },
        }} noi={[
          { tu: 'vd', den: 'pt', b: 2 },
          { tu: 'pt', den: 'ul', chay: true, b: 2 },
          { tu: 'ul', den: 'cd', chay: true, b: 3 },
        ]} />
        <Buoc n={3}>
          <Nho>Kế hoạch quản lý yêu cầu phải có 4 thứ: mã định danh duy nhất (FR-01, U014), quy trình đổi, chính sách lần vết (yêu cầu nối thiết kế và test) và công cụ quản lý.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'hoi-nhanh-3',
      ten: 'Xử lý tình huống chủ sân đột ngột đòi đổi luật hoàn cọc',
      nguon: 'Bài 4, trang 63–67',
      noiDung: <>
        <HoiNhanh
          hoi='Khi SCB đã code gần xong, chủ sân muốn đổi mốc hoàn cọc 80% từ 24 giờ xuống 48 giờ. Theo quy trình quản trị thay đổi yêu cầu, Hậu nên làm bước nào trước tiên?'
          luaChon={[
            'A. Bảo Tuân sửa thẳng số 24 thành 48 trong code ngay lập tức.',
            'B. Từ chối thẳng vì đã chốt tài liệu SRS từ tuần 2.',
            'C. Ghi nhận đề nghị, kiểm tra tính hợp lệ, rồi lần vết xem thay đổi ảnh hưởng những tài liệu, hàm và test-case nào cùng chi phí sửa.',
            'D. Xóa toàn bộ tài liệu yêu cầu cũ để viết lại từ đầu.',
          ]}
          dapAn='Đáp án C. Sửa thẳng trong code sẽ làm lệch tài liệu SRS, giao diện thông báo và bộ test-case. Phải phân tích tác động và chi phí trước khi quyết định chấp nhận hay trì hoãn.'
        />
      </>,
    },
    {
      id: 'tai-lieu-srs',
      ten: 'Tài liệu SRS chốt hệ thống phải làm gì, không bàn cách cài đặt',
      nguon: 'Bài 4, trang 69–73',
      buoc: 3,
      noiDung: <>
        <p className="yc-gon">SRS là phát biểu chính thức gồm yêu cầu người dùng và yêu cầu hệ thống. Năm nhóm đọc: khách hàng, quản lý, kỹ sư hệ thống, kiểm thử và bảo trì.</p>
        <div className="yc-bang">
          <SoSanh cot={['Phần trong cấu trúc SRS (IEEE / Sommerville)', 'Nội dung chính']} hang={[
            ['Lời mở đầu, Giới thiệu, Thuật ngữ', 'Đối tượng đọc, lịch sử phiên bản, mục tiêu và giải nghĩa từ chuyên ngành.'],
            ['Yêu cầu người dùng & Kiến trúc tổng quan', 'Dịch vụ cho khách, NFR chính và phân bổ chức năng mức cao.'],
            { b: 2, o: ['Đặc tả yêu cầu hệ thống & Mô hình', 'Chi tiết FR, NFR, giao tiếp ngoài cùng biểu đồ đối tượng, luồng dữ liệu.'] },
            { b: 3, o: ['Tiến hóa, Phụ lục, Chỉ mục', 'Giả định thay đổi tương lai, cấu hình phần cứng và cấu trúc dữ liệu.'] },
          ]} />
        </div>
      </>,
    },
    {
      id: 'tong-ket-yeu-cau',
      ten: 'Bốn ý cốt lõi của bài Kỹ thuật yêu cầu cần nhớ',
      nguon: 'Bài 4, trang 1–73',
      thi: thiYeuCau,
      noiDung: <>
        <div className="yc-luoi2">
          <div className="yc-o">
            <strong>1. Phân biệt rõ 3 loại yêu cầu</strong>
            FR là chức năng; NFR là chất lượng và ràng buộc (Product, Organizational, External); Domain là luật chuyên ngành.
          </div>
          <div className="yc-o">
            <strong>2. NFR phải có con số đo được</strong>
            Bỏ chữ "nhanh, đẹp, an toàn". Ghi rõ giây, %, số người đồng thời, thuật toán mã hóa hoặc chuẩn tuân thủ.
          </div>
          <div className="yc-o">
            <strong>3. Công thức liệt kê đề thi</strong>
            Soi đủ vai trò → nhặt động từ viết FR → quét 6 chiều NFR (hiệu năng, bảo mật, sẵn sàng, dễ dùng, tương thích, pháp lý).
          </div>
          <div className="yc-o">
            <strong>4. Quy trình RE là vòng lặp</strong>
            Khả thi → Thu thập → Phân tích &amp; SRS → Thẩm định (sửa muộn có thể tốn gấp 100 lần) → Quản trị thay đổi có lần vết.
          </div>
        </div>
        <Nho>Sang Bài 5, bạn chuyển yêu cầu chữ thành sơ đồ Use Case, đặc tả Use Case và Class Diagram.</Nho>
      </>,
    },
  ],
}
