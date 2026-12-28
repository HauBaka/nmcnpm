import { Buoc, Nho, ViDu, Thi, SoSanh, SoDo, HoiNhanh, BaiMau } from '../../khung'
import {
  KQ_CPM,
  TamGiacDuAn,
  CoCauChiPhi,
  NonBatDinhVaPoker,
  CongThucCOCOMO,
  MangCongViec12,
  BieuDoGantt12,
  ThapMaslow,
  GanttSoTayTriThuc,
} from './hinh'

const pmViec = '25h1/I.1a'
const pmThanhPham = '25h1/I.1b'
const keHoachSoTay = '25h1/II.1'

const khongGang = KQ_CPM.viec.filter(v => !v.gang)

export default {
  id: 'quan-ly',
  so: 3,
  ten: 'Quản lý dự án',
  tomTat: 'Lập kế hoạch, định giá, lập lịch đường găng (CPM), quản lý rủi ro, con người và làm việc nhóm.',
  slides: [
    {
      id: 'mo-dau',
      ten: 'Năm sinh viên, chín tuần: không quản lý thì chắc chắn trễ hạn',
      nguon: 'Bài 3, trang 1–3 · SCB Project Proposal, mục 4–5',
      buoc: 3,
      noiDung: (
        <div className="ql-mo">
          <div>
            <p>Nhóm SCB có chín tuần để làm xong web đặt sân, đúng lúc cả năm thành viên đều vướng lịch thi giữa kỳ. Nếu không chia mốc kiểm tra và dự trù rủi ro, đến tuần cuối nhóm sẽ vừa thiếu giao diện vừa chưa kịp kiểm thử.</p>
            <Buoc n={2}>
              <ViDu ten="Quản trị dự án phần mềm (Software Project Management)">
                Gồm các hoạt động bảo đảm phần mềm được bàn giao đúng hạn, trong ngân sách cho phép và đáp ứng yêu cầu của cả tổ chức phát triển lẫn khách hàng.
              </ViDu>
            </Buoc>
            <Buoc n={3}>
              <Nho>Quản trị dự án cần thiết vì mọi dự án phần mềm đều bị ràng buộc bởi tài chính và lịch trình.</Nho>
            </Buoc>
          </div>
          <svg className="ql-hinh" width="376" height="256" viewBox="0 0 376 256" role="img" aria-label="Bản đồ năm sprint của đồ án SCB trong chín tuần">
            <rect x="8" y="8" width="360" height="240" rx="8" fill="var(--nhat)" stroke="var(--xanh)" strokeWidth="2" />
            <text x="188" y="36" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--xanh)">Lộ trình 9 tuần · 5 Sprint của SCB</text>
            {[
              ['Sprint 1 (T1–2)', 'Phân tích, CSDL, khung dự án'],
              ['Sprint 2 (T3–4)', 'Đăng nhập, chủ sân tạo sân & giá'],
              ['Sprint 3 (T5–6)', 'Tìm sân, đặt sân, ví & đặt cọc'],
              ['Sprint 4 (T7–8)', 'Hủy, hoàn cọc tự động, ghép đội'],
              ['Sprint 5 (T9)', 'Kiểm thử toàn hệ thống, triển khai'],
            ].map(([sp, nd], i) => (
              <g key={sp} transform={`translate(20 ${50 + i * 38})`}>
                <rect width="336" height="30" rx="5" fill="var(--giay)" stroke="var(--ke)" strokeWidth="1" />
                <text x="10" y="20" fontSize="13" fontWeight="700" fill="var(--xanh)">{sp}</text>
                <text x="124" y="20" fontSize="13" fill="currentColor">{nd}</text>
              </g>
            ))}
          </svg>
        </div>
      ),
    },
    {
      id: 'tieu-chi-va-dac-thu',
      ten: 'Bốn tiêu chí thành công và ba đặc thù khiến phần mềm khó quản lý',
      nguon: 'Bài 3, trang 4–5',
      buoc: 2,
      noiDung: (
        <div className="ql-hai">
          <div style={{ display: 'grid', gap: 10 }}>
            <p><strong>Bốn tiêu chí dự án thành công:</strong></p>
            <div className="ql-the"><strong>1. Đúng thời gian</strong>Bàn giao phần mềm đúng hạn đã thỏa thuận với khách hàng.</div>
            <div className="ql-the"><strong>2. Trong ngân sách</strong>Tổng chi phí thực tế nằm trong mức cho phép.</div>
            <div className="ql-the"><strong>3. Đúng mong đợi</strong>Phần mềm đáp ứng yêu cầu và nhu cầu thật của khách.</div>
            <div className="ql-the"><strong>4. Nhóm làm việc tốt</strong>Duy trì đội ngũ vui vẻ, gắn kết và làm việc hiệu quả.</div>
          </div>
          <Buoc n={2}>
            <ViDu ten="Ba đặc thù của quản lý phần mềm">
              <ol className="ql-ds">
                <li><strong>Sản phẩm vô hình:</strong> không nhìn thấy tường gạch xây cao dần như công trình, nên PM phải đo tiến độ qua tài liệu và bản chạy thử.</li>
                <li><strong>Dự án "one-off":</strong> nhiều hệ thống làm mới lần đầu, ít mẫu lặp lại y hệt để áp kinh nghiệm cũ.</li>
                <li><strong>Quy trình hay đổi:</strong> mỗi công ty dùng một quy trình riêng và thay đổi nhanh theo công nghệ mới.</li>
              </ol>
            </ViDu>
          </Buoc>
        </div>
      ),
    },
    {
      id: 'tam-giac-du-an',
      ten: 'Ép thời gian và chi phí mà giữ nguyên phạm vi sẽ bóp méo chất lượng',
      nguon: 'Quản lý dự án, trang 2 · SCB Project Proposal, mục 4',
      buoc: 2,
      noiDung: (
        <>
          <p>Tam giác quản lý dự án (Project Management Triangle) ràng buộc ba cạnh: Thời gian, Chi phí và Phạm vi, với Chất lượng nằm ở chính giữa. Thay đổi một cạnh luôn kéo theo điều chỉnh ít nhất một yếu tố khác.</p>
          <TamGiacDuAn />
        </>
      ),
    },
    {
      id: 'nam-hoat-dong-pm',
      ten: 'Năm hoạt động chính mà trưởng dự án phải đảm nhận',
      nguon: 'Bài 3, trang 6–7',
      thi: [pmViec],
      buoc: 2,
      noiDung: (
        <>
          <p>Trưởng dự án (Project Manager, PM) là người giữ nhịp cho cả đội. Năm nhóm việc dưới đây thường xuất hiện trực tiếp trong đề thi lý thuyết.</p>
          <SoDo
            w={984}
            h={144}
            ten="Năm hoạt động quản trị dự án phần mềm"
            nut={{
              dx: { x: 8, y: 8, w: 172, h: 124, ten: '1. Đề xuất', phu: 'Viết proposal\ngiành hợp đồng' },
              kh: { x: 208, y: 8, w: 172, h: 124, ten: '2. Kế hoạch', phu: 'Ước lượng, lịch,\nphân công việc', loai: 'nhan' },
              rr: { x: 408, y: 8, w: 172, h: 124, ten: '3. Rủi ro', phu: 'Đánh giá, xử lý\nsự cố phát sinh', b: 2 },
              cn: { x: 608, y: 8, w: 172, h: 124, ten: '4. Con người', phu: 'Tổ chức nhóm,\ntạo động lực', b: 2 },
              bc: { x: 808, y: 8, w: 168, h: 124, ten: '5. Báo cáo', phu: 'Báo tiến độ cho\nkhách & cấp trên', b: 2 },
            }}
            noi={[
              { tu: 'dx', den: 'kh' },
              { tu: 'kh', den: 'rr', b: 2 },
              { tu: 'rr', den: 'cn', b: 2 },
              { tu: 'cn', den: 'bc', chay: true, b: 2 },
            ]}
          />
          <Buoc n={2}>
            <Nho>Nhớ đủ năm mảng: <Thi>Viết đề xuất, Lập kế hoạch, Quản lý rủi ro, Quản trị con người và Viết báo cáo</Thi>.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'lap-ke-hoach-3-giai-doan',
      ten: 'Kế hoạch dự án không viết một lần rồi cất tủ mà cập nhật qua ba giai đoạn',
      nguon: 'Bài 3, trang 9–14',
      buoc: 3,
      noiDung: (
        <>
          <p>Bản kế hoạch giúp giao tiếp với nhóm và khách hàng về cách làm việc và đo tiến độ. Quy trình lập kế hoạch là một vòng lặp liên tục: xác định ràng buộc và rủi ro → lập lịch và milestone → làm việc → theo dõi → xử lý rủi ro hoặc lập lại kế hoạch.</p>
          <SoDo
            w={960}
            h={164}
            ten="Ba giai đoạn lập kế hoạch dự án"
            nut={{
              g1: { x: 8, y: 8, w: 288, h: 148, ten: '1. Đề xuất', phu: 'Mới có yêu cầu phác thảo.\nĐịnh giá đấu thầu hợp đồng\n(nhân lực, hạ tầng, phần mềm).' },
              g2: { x: 336, y: 8, w: 288, h: 148, ten: '2. Khởi động', phu: 'Rõ yêu cầu hơn.\nPhân bổ ngân sách, nhân lực,\ncơ chế kiểm soát (cả Agile).', loai: 'nhan', b: 2 },
              g3: { x: 664, y: 8, w: 288, h: 148, ten: '3. Định kỳ', phu: 'Cập nhật thường xuyên lịch,\nchi phí và rủi ro khi có thêm\nthông tin thực tế.', b: 3 },
            }}
            noi={[
              { tu: 'g1', den: 'g2', b: 2 },
              { tu: 'g2', den: 'g3', chay: true, b: 3 },
            ]}
          />
        </>
      ),
    },
    {
      id: 'dinh-gia-du-an',
      ten: 'Chọn Fixed Price hay Time & Materials tùy độ rõ của yêu cầu ban đầu',
      nguon: 'Quản lý dự án, trang 3',
      buoc: 2,
      noiDung: (
        <div className="ql-bang">
          <p style={{ marginBottom: 12 }}>Khi báo giá với khách hàng ở giai đoạn đề xuất, công ty phần mềm thường dùng một trong hai mô hình hợp đồng sau:</p>
          <SoSanh
            cot={['Tiêu chí', 'Fixed Price (Trọn gói)', 'Time & Materials / Dedicated Team']}
            hang={[
              ['Khi nào áp dụng', 'Phạm vi yêu cầu (SRS) đã chốt rõ ràng ngay từ đầu.', 'Yêu cầu còn biến động, phát triển theo Agile/Scrum.'],
              ['Cách tính tiền', 'Ấn định một mức giá cố định cho toàn bộ dự án.', 'Tính theo thời gian làm việc và số nhân sự thực tế (man-month).'],
              { b: 2, o: ['Rủi ro thay đổi', 'Rủi ro đổi phạm vi thấp; nếu khách đổi nhiều phải ký phụ lục.', 'Linh hoạt thêm bớt tính năng theo từng Sprint mà không cần ký lại hợp đồng.'] },
              { b: 2, o: ['Ví dụ gắn SCB', 'Chủ sân ký trọn gói làm web chỉ có đặt sân cơ bản theo SRS cố định.', 'Nhóm mở rộng dần thêm ghép đội, ví điện tử, bảng giá động theo phản hồi.'] },
            ]}
          />
        </div>
      ),
    },
    {
      id: 'cac-khoan-chi-phi',
      ten: 'Chi phí dự án gồm sáu khoản, đừng quên dự phòng và bảo hành',
      nguon: 'Quản lý dự án, trang 4–7 · SCB Project Proposal, mục 5.2',
      buoc: 3,
      noiDung: (
        <>
          <p>Sinh viên hay chỉ tính tiền lương lập trình mà quên chi phí hạ tầng, API ngoài và quỹ dự phòng. Dự án thật tính đủ sáu khoản dưới đây (đồ án SCB tận dụng gói miễn phí nên chỉ dự phòng 200.000đ).</p>
          <CoCauChiPhi />
        </>
      ),
    },
    {
      id: 'lap-lich-va-milestone',
      ten: 'Thêm người vào dự án đang trễ chỉ làm dự án trễ hơn',
      nguon: 'Bài 3, trang 16–24',
      buoc: 2,
      noiDung: (
        <div className="ql-hai">
          <div style={{ display: 'grid', gap: 10 }}>
            <p><strong>Quy trình lập lịch:</strong> xác định tác vụ (nên dài 1–2 tuần) → tìm phụ thuộc → ước lượng tài nguyên → phân công người → vẽ biểu đồ Gantt và mạng công việc.</p>
            <div className="ql-the">
              <strong>Bốn vấn đề khi lập lịch</strong>
              Độ khó ước lượng sai kéo lệch chi phí; năng suất không tăng tỉ lệ thuận theo số người; thêm người vào dự án trễ làm trễ thêm (Định luật Brooks); bất ngờ luôn xảy ra nên phải có dự phòng.
            </div>
          </div>
          <Buoc n={2}>
            <div style={{ display: 'grid', gap: 10 }}>
              <div className="ql-the">
                <strong>Milestone (Cột mốc)</strong>
                Điểm kiểm tra tiến độ nội bộ trong dự án (ví dụ: chốt xong lược đồ CSDL, chạy qua toàn bộ unit test).
              </div>
              <div className="ql-the">
                <strong>Deliverable (Sản phẩm bàn giao)</strong>
                Kết quả cụ thể giao cho khách hàng (ví dụ: tài liệu đặc tả yêu cầu, bản dựng staging chạy được).
              </div>
              <p style={{ fontSize: '.92em', color: 'var(--mo)' }}>Mỗi tác vụ ghi rõ thời gian lịch (ngày/tuần), nỗ lực (person-day/month), deadline và điểm kết thúc rõ ràng.</p>
            </div>
          </Buoc>
        </div>
      ),
    },
    {
      id: 'hoi-nhanh-1',
      ten: 'Kiểm tra nhanh: định giá, chi phí và lập lịch',
      nguon: 'Bài 3, trang 18–21 · Quản lý dự án, trang 2–7',
      noiDung: (
        <div className="ql-hoi">
          <HoiNhanh
            hoi="1. Khách hàng chưa chốt hết yêu cầu và muốn đổi tính năng theo từng Sprint. Mô hình định giá nào hợp hơn?"
            luaChon={['Fixed Price (Trọn gói)', 'Time & Materials / Dedicated Team', 'Không cần ký hợp đồng']}
            dapAn="Time & Materials / Dedicated Team phù hợp khi yêu cầu biến động và làm theo Agile/Scrum."
          />
          <HoiNhanh
            hoi="2. Trong cơ cấu chi phí dự án, mức dự phòng rủi ro (Risk Buffer) và bảo hành (Warranty) thường chiếm bao nhiêu?"
            luaChon={['Dự phòng 1–2%, bảo hành 5%', 'Dự phòng 10–20%, bảo hành 10–15%', 'Cả hai đều 50%']}
            dapAn="Dự phòng rủi ro thường chiếm 10%–20% chi phí phát triển; bảo hành và bảo trì 3–6 tháng sau Go-live thường chiếm 10%–15% giá trị hợp đồng."
          />
        </div>
      ),
    },
    {
      id: 'uoc-luong-va-poker',
      ten: 'Ước lượng sớm luôn sai số lớn; nhóm Agile dùng Planning Poker để thống nhất',
      nguon: 'Bài 3, trang 25–26 · Quản lý dự án, trang 12',
      buoc: 2,
      noiDung: (
        <>
          <p>Ở giai đoạn khả thi, ước lượng công sức (effort) có thể lệch từ 0,25x đến 4x so với thực tế. Để giảm thiên kiến khi ước lượng dựa vào kinh nghiệm, nhóm Scrum dùng Planning Poker trong buổi Sprint Planning.</p>
          <NonBatDinhVaPoker />
        </>
      ),
    },
    {
      id: 'cocomo',
      ten: 'Mô hình COCOMO ước lượng nỗ lực bằng công thức E = A × Sᵇ × F',
      nguon: 'Bài 3, trang 25 · Quản lý dự án, trang 13–14',
      buoc: 2,
      noiDung: (
        <>
          <p>Bên cạnh kinh nghiệm, PM dùng mô hình chi phí dựa vào thuật toán (algorithmic cost modelling) như COCOMO để tính nỗ lực dự án từ kích thước phần mềm và các yếu tố đội ngũ.</p>
          <CongThucCOCOMO />
          <Buoc n={2}>
            <Nho>Vì số mũ b luôn lớn hơn 1, phần mềm lớn gấp đôi thường tốn nhiều hơn gấp đôi công sức do chi phí giao tiếp và tích hợp tăng nhanh.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'bai-tap-cpm-mang',
      ten: 'Bài tập lập lịch 12 việc: tìm đường găng và thời gian sớm nhất 37 ngày',
      nguon: 'Bài tập lập lịch · Quản lý dự án, trang 10–11',
      buoc: 3,
      noiDung: (
        <>
          <p>Dữ liệu đề bài (việc: phụ thuộc, ngày): A(–,3), B(–,2), C(A,4), D(A,2), G(C,3), H(B·D·G,6), F(C,9), I(H,5), K(I,6), L(I,5), M(F·K·L,7), N(F·K,10). Số liệu trên hình được tính trực tiếp bằng hàm <code>tinhCPM</code>.</p>
          <MangCongViec12 />
        </>
      ),
    },
    {
      id: 'bai-tap-cpm-gantt',
      ten: 'Biểu đồ Gantt 37 ngày cho thấy 7 việc găng và khoảng trống của 5 việc còn lại',
      nguon: 'Bài tập lập lịch · Quản lý dự án, trang 9–11',
      buoc: 2,
      noiDung: (
        <>
          <p>Bảy công việc găng (A, C, G, H, I, K, N) nối tiếp nhau kín lịch từ ngày 0 đến ngày 37: chỉ cần một việc trong số đó trễ 1 ngày, toàn dự án sẽ trễ 1 ngày.</p>
          <BieuDoGantt12 />
        </>
      ),
    },
    {
      id: 'bai-tap-cpm-du-tru',
      ten: 'Phân biệt dự trữ toàn phần, dự trữ tự do và dự trữ độc lập cho 5 việc không găng',
      nguon: 'Bài tập lập lịch · Bổ sung',
      buoc: 2,
      noiDung: (
        <div className="ql-bang">
          <div className="ql-ba" style={{ marginBottom: 10 }}>
            <div className="ql-the"><strong>Toàn phần (TF = LS − ES)</strong>Trễ tối đa mà không làm trễ hạn chung 37 ngày.</div>
            <div className="ql-the"><strong>Tự do (FF = min ES sau − EF)</strong>Trễ tối đa mà không đẩy lùi ES của việc liền sau.</div>
            <div className="ql-the"><strong>Độc lập (IF = max(0, min ES sau − max LF trước − d))</strong>Dự trữ riêng ngay cả khi việc trước xong muộn nhất và việc sau làm sớm nhất.</div>
          </div>
          <Buoc n={2}>
            <SoSanh
              cot={['Việc (d)', 'Trước → Sau', 'Sớm (ES–EF)', 'Muộn (LS–LF)', 'Toàn phần (TF)', 'Tự do (FF)', 'Độc lập (IF)']}
              hang={khongGang.map(v => [
                `${v.id} (${v.ngay}d)`,
                `${v.truoc.join(',') || '–'} → ${v.sau.join(',') || 'Cuối'}`,
                `${v.es}–${v.ef}`,
                `${v.ls}–${v.lf}`,
                `${v.duTruToanPhan} ngày`,
                `${v.duTruTuDo} ngày`,
                `${v.duTruDocLap} ngày`,
              ])}
            />
          </Buoc>
          <Buoc n={2}>
            <p style={{ marginTop: 8, color: 'var(--mo)' }}>Chú ý: L có TF = 4 nhưng FF = 1 vì M có ES = 27 (chỉ cách EF của L là 26 đúng 1 ngày). M có FF = 3 nhưng IF = 0 vì việc trước L có LF = 30, nên 37 − 30 − 7 = 0.</p>
          </Buoc>
        </div>
      ),
    },
    {
      id: 'quan-ly-rui-ro',
      ten: 'Quản lý rủi ro đi theo vòng bốn bước từ nhận diện đến giám sát',
      nguon: 'Bài 3, trang 28–35',
      buoc: 3,
      noiDung: (
        <>
          <p>Rủi ro là xác suất một tình huống bất lợi xảy ra, gồm ba loại ảnh hưởng: rủi ro dự án (lịch, nhân sự), rủi ro sản phẩm (chất lượng, hiệu năng) và rủi ro thương mại (đối thủ, công nghệ đổi). Sáu nguồn hay gặp: công nghệ, con người, tổ chức, công cụ, yêu cầu và ước lượng.</p>
          <SoDo
            w={984}
            h={148}
            ten="Quy trình bốn bước quản lý rủi ro"
            nut={{
              nd: { x: 8, y: 12, w: 216, h: 120, ten: '1. Nhận diện', phu: 'Lập danh sách rủi ro\ntừ nhóm và kinh nghiệm' },
              pt: { x: 260, y: 12, w: 216, h: 120, ten: '2. Phân tích', phu: 'Xếp ưu tiên theo xác suất\n(<10%..>75%) × hậu quả', b: 2 },
              kh: { x: 512, y: 12, w: 216, h: 120, ten: '3. Lập kế hoạch', phu: 'Chọn cách tránh,\ngiảm thiểu hoặc dự phòng', loai: 'nhan', b: 2 },
              gs: { x: 764, y: 12, w: 212, h: 120, ten: '4. Giám sát', phu: 'Theo dõi chỉ số rủi ro\ntrong mỗi buổi họp', b: 3 },
            }}
            noi={[
              { tu: 'nd', den: 'pt', b: 2 },
              { tu: 'pt', den: 'kh', b: 2 },
              { tu: 'kh', den: 'gs', chay: true, b: 3 },
            ]}
          />
        </>
      ),
    },
    {
      id: 'chien-luoc-rui-ro',
      ten: 'Ba chiến lược xử lý rủi ro áp dụng vào dự án SCB',
      nguon: 'Bài 3, trang 36–40 · SCB Project Proposal, mục 5.1',
      buoc: 2,
      noiDung: (
        <div className="ql-bang">
          <div className="ql-ba" style={{ marginBottom: 12 }}>
            <div className="ql-the"><strong>1. Chiến lược tránh (Avoidance)</strong>Giảm xác suất xảy ra rủi ro ngay từ đầu.</div>
            <div className="ql-the"><strong>2. Giảm thiểu (Minimization)</strong>Giảm mức độ thiệt hại nếu rủi ro xảy ra.</div>
            <div className="ql-the"><strong>3. Kế hoạch dự phòng (Contingency)</strong>Phương án ứng phó sẵn khi sự cố đã nổ ra.</div>
          </div>
          <Buoc n={2}>
            <SoSanh
              cot={['Rủi ro thật ở SCB', 'Dấu hiệu sớm (Indicator)', 'Phòng ngừa & xử lý']}
              hang={[
                ['Frontend dồn vào 1 người (Đăng)', 'Hơn 2 subtask FE chạy song song hoặc trễ > 2 ngày.', 'Chia bớt phần FE cho Backend/CSDL ngay lúc Sprint Planning; chuyển task chưa làm khi kẹt.'],
                ['Kiểm thử dồn vào Hậu', 'Hơn 3 task chờ kiểm thử cùng lúc.', 'Chạy unit test tự động qua CI; Bảo hỗ trợ test từ Sprint 3; không tự test mã của mình.'],
                ['Trễ tiến độ do lịch thi', 'Giữa sprint còn hơn nửa task chưa sang In Review.', 'Chỉ lên lịch 70% quỹ giờ rảnh; nếu trễ thì cắt tính năng 5 rồi tính năng 4, giữ luồng chính.'],
              ]}
            />
          </Buoc>
        </div>
      ),
    },
    {
      id: 'hoi-nhanh-2',
      ten: 'Kiểm tra nhanh: đường găng, dự trữ độc lập và rủi ro',
      nguon: 'Bài 3, trang 28–38 · Bài tập lập lịch',
      noiDung: (
        <div className="ql-hoi">
          <HoiNhanh
            hoi="1. Trong bài tập 12 việc (tổng 37 ngày), nếu công việc C (nằm trên đường găng) bị trễ 2 ngày thì dự án hoàn thành sớm nhất sau bao nhiêu ngày?"
            luaChon={['Vẫn 37 ngày', '39 ngày', '35 ngày']}
            dapAn="39 ngày. Công việc trên đường găng có dự trữ toàn phần bằng 0 nên trễ bao nhiêu ngày thì hạn chót dự án lùi bấy nhiêu ngày."
          />
          <HoiNhanh
            hoi="2. Thay thế một thư viện hay lỗi bằng thư viện trả phí tin cậy hơn thuộc chiến lược quản lý rủi ro nào?"
            luaChon={['Chiến lược tránh (giảm xác suất)', 'Chiến lược giảm thiểu (giảm hậu quả)', 'Bỏ qua rủi ro']}
            dapAn="Chiến lược tránh (Avoidance): loại bỏ nguồn gây lỗi để giảm mạnh xác suất rủi ro xảy ra."
          />
        </div>
      ),
    },
    {
      id: 'quan-ly-con-nguoi',
      ten: 'Con người là tài sản quan trọng nhất: bốn nhân tố quản trị và tháp Maslow',
      nguon: 'Bài 3, trang 42–46',
      buoc: 2,
      noiDung: (
        <>
          <p>Quản lý nhân sự kém là nguyên nhân phổ biến khiến dự án thất bại. PM cần giữ bốn nhân tố: <strong>nhất quán</strong> (đối xử công bằng), <strong>tôn trọng</strong> (khác biệt kỹ năng), <strong>bao hàm</strong> (lắng nghe mọi ý kiến) và <strong>trung thực</strong> (nói thẳng tình hình tốt lẫn xấu).</p>
          <ThapMaslow />
        </>
      ),
    },
    {
      id: 'ca-tinh-va-lam-viec-nhom',
      ten: 'Nhóm phần mềm hiệu quả cần cân bằng ba loại cá tính và giữ giao tiếp thoáng',
      nguon: 'Bài 3, trang 47–59',
      buoc: 2,
      noiDung: (
        <div className="ql-hai">
          <div style={{ display: 'grid', gap: 10 }}>
            <p><strong>Ba loại cá tính động lực:</strong></p>
            <div className="ql-the"><strong>Hướng tác vụ (Task-oriented)</strong>Lấy động lực từ chính bài toán kỹ thuật; nhóm toàn kiểu này ai cũng muốn làm theo ý mình.</div>
            <div className="ql-the"><strong>Hướng bản thân (Self-oriented)</strong>Xem công việc là phương tiện cho mục tiêu riêng; nhiều người cùng kiểu dễ tranh làm chủ.</div>
            <div className="ql-the"><strong>Hướng tương tác (Interaction-oriented)</strong>Thích giao tiếp với đồng nghiệp; quá nhiều thì làm chậm, nhưng rất cần để xoa dịu căng thẳng.</div>
          </div>
          <Buoc n={2}>
            <ViDu ten="Nhóm gắn kết & giao tiếp nhóm">
              <p style={{ fontSize: '.9em' }}>Nhóm gắn kết (cohesive) đặt mục tiêu chung lên trên cá nhân: dễ xây chuẩn chất lượng, chia sẻ kiến thức để không đứt gãy khi có người rời nhóm.</p>
              <p style={{ fontSize: '.9em', marginTop: 8 }}>Nhóm nhỏ và Agile thường tổ chức phi hình thức (informal); dự án lớn mới phân cấp. Giao tiếp phụ thuộc 5 yếu tố: kích thước nhóm, cấu trúc, sự cân bằng cá tính và giới tính, không gian làm việc và kênh trao đổi.</p>
            </ViDu>
          </Buoc>
        </div>
      ),
    },
    {
      id: 'bai-mau-pm-viec',
      ten: 'Trưởng dự án (Project Manager) phải thực hiện những công việc nào?',
      tomTat: 'Công việc của Project Manager',
      nguon: 'Bài 3, trang 6–7 (ôn thi 25h1/I.1a)',
      thi: [pmViec],
      buoc: 2,
      noiDung: (
        <>
          <p>Câu thi 25h1/I.1a: nêu đủ năm nhóm công việc chính của PM, mỗi ý kèm giải thích ngắn để lấy trọn điểm.</p>
          <Buoc n={2}>
            <BaiMau>
              <ol className="ql-ds">
                <li><Thi>Viết đề xuất dự án (Proposal writing):</Thi> mô tả mục tiêu, phạm vi, phương án thực hiện và ước lượng sơ bộ để giành hợp đồng hoặc thuyết phục phê duyệt dự án.</li>
                <li><Thi>Lập kế hoạch và lập lịch dự án (Project planning &amp; scheduling):</Thi> phân rã công việc, ước lượng chi phí và công sức, sắp xếp lịch trình, xác định cột mốc (milestone) và phân công cho từng thành viên.</li>
                <li><Thi>Quản lý rủi ro (Risk management):</Thi> nhận diện rủi ro về lịch, kỹ thuật, nhân sự; đánh giá xác suất và hậu quả; lập phương án phòng ngừa và theo dõi suốt dự án.</li>
                <li><Thi>Quản trị con người và điều phối nhóm (People management):</Thi> chọn người phù hợp, thiết lập cách làm việc và giao tiếp hiệu quả, tạo động lực và gỡ vướng mắc cho đội ngũ.</li>
                <li><Thi>Theo dõi tiến độ và viết báo cáo (Monitoring &amp; reporting):</Thi> đối chiếu tiến độ, chi phí thực tế với kế hoạch; viết báo cáo định kỳ cho khách hàng và lãnh đạo công ty.</li>
              </ol>
            </BaiMau>
          </Buoc>
        </>
      ),
    },
    {
      id: 'bai-mau-pm-thanh-pham',
      ten: 'Trưởng dự án (Project Manager) tạo ra những thành phẩm (artifact) nào?',
      tomTat: 'Thành phẩm của Project Manager',
      nguon: 'Bài 3, trang 6–24, 30 (ôn thi 25h1/I.1b)',
      thi: [pmThanhPham],
      buoc: 2,
      noiDung: (
        <>
          <p>Câu thi 25h1/I.1b: mỗi công việc của PM tương ứng với các tài liệu/bảng biểu cụ thể lưu lại trong suốt dự án.</p>
          <Buoc n={2}>
            <BaiMau>
              <ol className="ql-ds">
                <li><Thi>Tài liệu đề xuất dự án (Project Proposal):</Thi> trình bày bài toán, mục tiêu, giải pháp đề xuất và dự toán chi phí ban đầu.</li>
                <li><Thi>Bản kế hoạch dự án (Project Plan) và cấu trúc phân rã công việc (WBS):</Thi> liệt kê phạm vi, nguồn lực, cơ chế kiểm soát và các mốc bàn giao (milestones, deliverables).</li>
                <li><Thi>Lịch biểu dự án (Project Schedule):</Thi> biểu đồ Gantt, mạng công việc (Activity Network) xác định đường găng và bảng phân bổ nhân lực.</li>
                <li><Thi>Sổ đăng ký và kế hoạch quản lý rủi ro (Risk Register / Risk Management Plan):</Thi> danh sách rủi ro xếp theo ưu tiên, chỉ số cảnh báo và phương án xử lý.</li>
                <li><Thi>Báo cáo tiến độ và biên bản họp (Progress Reports, Meeting Minutes):</Thi> tổng hợp phần việc đã xong, chi phí thực tế, độ lệch tiến độ và hành động điều chỉnh gửi khách hàng, cấp trên.</li>
              </ol>
            </BaiMau>
          </Buoc>
        </>
      ),
    },
    {
      id: 'bai-mau-ke-hoach-1',
      ten: 'Đề 25h1/II.1 (Phần 1): Kế hoạch nhân sự và thời gian cho Sổ tay tri thức',
      tomTat: 'Kế hoạch nhân sự và thời gian Sổ tay tri thức',
      nguon: 'Đề thi 25h1/II.1 · Bổ sung',
      thi: [keHoachSoTay],
      buoc: 2,
      noiDung: (
        <div className="ql-bang">
          <p style={{ marginBottom: 8 }}>Bài toán: Web quản lý sổ tay tri thức (nạp web, YouTube, PDF/DOC, văn bản), kết nối LLM Google để tóm tắt, hỏi đáp dạng chat, lưu/chia sẻ phản hồi và mời bạn bè (xác nhận trong 3 ngày).</p>
          <Buoc n={2}>
            <BaiMau>
              <SoSanh
                cot={['Vai trò (5 người)', 'Số lượng', 'Nhiệm vụ chính trong 12 tuần (3 tháng)']}
                hang={[
                  [<Thi>PM kiêm BA</Thi>, '1', 'Lập kế hoạch, chốt yêu cầu, viết đặc tả use case, quản lý rủi ro và báo cáo tiến độ.'],
                  [<Thi>Backend &amp; tích hợp AI</Thi>, '2', 'Xây dựng API, quản lý sổ tay/thành viên, xử lý tệp nguồn, kết nối LLM Google.'],
                  [<Thi>Frontend</Thi>, '1', 'Thiết kế và cài đặt giao diện quản lý sổ tay, khung chat hỏi đáp, màn hình thống kê.'],
                  [<Thi>Tester (QA)</Thi>, '1', 'Lập Test Plan, viết và chạy Test Case chức năng/tích hợp, kiểm thử hồi quy, log bug.'],
                ]}
              />
              <div style={{ marginTop: 8 }}>
                <GanttSoTayTriThuc />
              </div>
            </BaiMau>
          </Buoc>
        </div>
      ),
    },
    {
      id: 'bai-mau-ke-hoach-2',
      ten: 'Đề 25h1/II.1 (Phần 2): Bảng dự toán chi phí theo man-month',
      tomTat: 'Dự toán chi phí Sổ tay tri thức',
      nguon: 'Đề thi 25h1/II.1 · Quản lý dự án, trang 4–7',
      thi: [keHoachSoTay],
      buoc: 2,
      noiDung: (
        <div className="ql-bang">
          <p style={{ marginBottom: 8 }}>Tính chi phí theo công sức người-tháng (man-month) cho nhóm 5 người làm trong 3 tháng (12 tuần). <strong>Ghi chú:</strong> đơn giá dưới đây là mức giả định hợp lý để minh họa cách lập bảng trong bài thi.</p>
          <Buoc n={2}>
            <BaiMau>
              <SoSanh
                cot={['Khoản mục chi phí', 'Khối lượng', 'Đơn giá (giả định)', 'Thành tiền']}
                hang={[
                  [<Thi>PM / BA</Thi>, '3 man-month', '25 triệu/tháng', '75 triệu'],
                  [<Thi>Backend &amp; AI (2 người)</Thi>, '6 man-month', '22 triệu/tháng', '132 triệu'],
                  [<Thi>Frontend (1 người)</Thi>, '3 man-month', '20 triệu/tháng', '60 triệu'],
                  [<Thi>Tester (1 người)</Thi>, '3 man-month', '18 triệu/tháng', '54 triệu'],
                  ['Hạ tầng Cloud, tên miền, SSL &amp; API LLM Google', '3 tháng', 'Trọn gói dự kiến', '19 triệu'],
                  [<Thi>Dự phòng rủi ro (15% trên 340 triệu)</Thi>, '15%', 'Risk Buffer (10–20%)', '51 triệu'],
                  [<strong>Tổng chi phí dự kiến</strong>, <strong>15 man-month</strong>, <strong>Chưa gồm bảo hành sau Go-live</strong>, <strong>391 triệu</strong>],
                ]}
              />
            </BaiMau>
          </Buoc>
        </div>
      ),
    },
    {
      id: 'hoi-nhanh-3',
      ten: 'Kiểm tra nhanh: quản trị con người và thành phẩm của PM',
      nguon: 'Bài 3, trang 6–7, 45–56',
      noiDung: (
        <div className="ql-hoi">
          <HoiNhanh
            hoi="1. Trong nhóm phần mềm, khi lương và môi trường làm việc đã ổn định, PM tập trung thúc đẩy nhóm ở những tầng nào của tháp Maslow?"
            luaChon={['Sinh lý và An toàn', 'Xã hội, Tự trọng và Tự thực hiện', 'Chỉ tầng Sinh lý']}
            dapAn="Tập trung vào 3 tầng trên: Xã hội (giao tiếp nhóm), Tự trọng (công nhận, thưởng) và Tự thực hiện (đào tạo, trao trách nhiệm)."
          />
          <HoiNhanh
            hoi="2. Trong câu thi về thành phẩm (artifact) của PM, mục nào dưới đây là thành phẩm đúng?"
            luaChon={['Sổ rủi ro (Risk Register) và biểu đồ Gantt', 'Tổ chức họp giữa sprint', 'Viết mã nguồn API']}
            dapAn="Sổ rủi ro và biểu đồ Gantt là thành phẩm của PM. Tổ chức họp là công việc (hành động), còn viết mã API là việc của Developer."
          />
        </div>
      ),
    },
    {
      id: 'tong-ket',
      ten: 'Tóm tắt bài 3: bốn cụm ý cần mang vào phòng thi',
      nguon: 'Bài 3 · Quản lý dự án · Bài tập lập lịch',
      noiDung: (
        <div className="ql-luoi-2">
          <div className="ql-the">
            <strong>1. Kế hoạch &amp; định giá</strong>
            Tam giác Thời gian–Chi phí–Phạm vi (Chất lượng ở giữa); 3 giai đoạn kế hoạch; Fixed Price vs Time &amp; Materials; đủ 6 khoản chi phí (dự phòng 10–20%, bảo hành 10–15%).
          </div>
          <div className="ql-the">
            <strong>2. Lập lịch &amp; ước lượng</strong>
            Milestone (nội bộ) vs Deliverable (giao khách); Planning Poker; COCOMO E = A × Sᵇ × F; mạng CPM tính ES/EF, LS/LF, đường găng (TF = 0) và phân biệt TF, FF, IF.
          </div>
          <div className="ql-the">
            <strong>3. Rủi ro &amp; con người</strong>
            4 bước rủi ro (Nhận diện → Phân tích → Lập kế hoạch → Giám sát) và 3 chiến lược (Tránh, Giảm thiểu, Dự phòng); tháp Maslow, 3 loại cá tính và nhóm gắn kết.
          </div>
          <div className="ql-the">
            <strong>4. Câu thi trọng tâm</strong>
            Thuộc 5 công việc và 5 thành phẩm của PM (25h1/I.1a,b) và khung 3 bảng Nhân sự – Thời gian (Gantt) – Chi phí man-month (25h1/II.1).
          </div>
        </div>
      ),
    },
  ],
}
