import { Buoc, Nho, ViDu, Thi, SoSanh, SoDo, HoiNhanh, BaiMau } from '../../khung'
import {
  VongRuiRo,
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
            <p>Nhóm chia việc thành các tác vụ dài khoảng 1–2 tuần, xác định quan hệ phụ thuộc, ước lượng nguồn lực rồi phân công.</p>
            <p>Gantt cho biết khi nào từng việc diễn ra. Mạng công việc cho biết việc nào phải xong trước. Bản đồ nhân lực cho biết ai đang làm gì để nhóm phát hiện người quá tải.</p>
            <div className="ql-the">
              <strong>Bốn vấn đề khi lập lịch</strong>
              Ước lượng sai độ khó làm lệch chi phí. Năng suất không tăng theo tỷ lệ số người. Thêm người vào dự án trễ có thể khiến dự án trễ hơn (định luật Brooks). Nhóm cần dự phòng cho việc bất ngờ.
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
      nguon: 'Bài 3, trang 25 · Quản lý dự án, trang 13',
      buoc: 2,
      noiDung: (
        <>
          <p>Để dự tính công sức, nhóm có thể dùng mô hình chi phí theo thuật toán (algorithmic cost modelling). Trong COCOMO, nhóm chọn hai hệ số thực nghiệm A và b theo loại dự án.</p>
          <CongThucCOCOMO />
          <Buoc n={2}>
            <Nho>S là kích thước tính bằng nghìn dòng mã hoặc điểm chức năng. F điều chỉnh theo môi trường. Khi b lớn hơn 1 và A, F giữ nguyên, kích thước tăng gấp đôi thì công sức tăng hơn gấp đôi.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'bai-tap-cpm-mang',
      ten: 'Dự án cần ít nhất 37 ngày vì H phải đợi cả B, D và G',
      nguon: 'Bài tập lập lịch · Quản lý dự án, trang 10–11',
      buoc: 3,
      noiDung: (
        <>
          <div className="ql-cpm">
            <p>ES và EF là lúc bắt đầu và kết thúc sớm nhất. LS và LF là hai mốc muộn nhất vẫn kịp hạn dự án. Mỗi việc kéo dài d ngày.</p>
            <Buoc n={2}><p>Lượt đi, lấy ES bằng EF lớn nhất của các việc ngay trước, rồi tính EF = ES + d. H bắt đầu ở max(2, 5, 10) = 10 và kết thúc ở ngày 16.</p></Buoc>
            <Buoc n={3}><p>Lượt về, lấy LF bằng LS nhỏ nhất của các việc ngay sau, rồi tính LS = LF − d. Các việc cuối có LF = 37.</p></Buoc>
          </div>
          <MangCongViec12 />
        </>
      ),
    },
    {
      id: 'bai-tap-cpm-gantt',
      ten: 'Bảy việc trên đường găng nối tiếp nhau suốt 37 ngày',
      nguon: 'Bài tập lập lịch · Quản lý dự án, trang 9–11',
      buoc: 2,
      noiDung: (
        <>
          <p>Trên biểu đồ Gantt, mỗi thanh bắt đầu ở ngày sớm nhất có thể. Nếu một việc trên đường găng trễ một ngày, dự án cũng trễ một ngày. Năm việc còn lại có thể lùi trong khoảng dự trữ ghi bên phải mỗi thanh.</p>
          <BieuDoGantt12 />
        </>
      ),
    },
    {
      id: 'bai-tap-cpm-du-tru',
      ten: 'Một việc có thể lùi bao lâu mà không làm trễ việc khác?',
      nguon: 'Bài tập lập lịch · Bổ sung',
      buoc: 2,
      noiDung: (
        <div className="ql-bang">
          <p>ES và EF là thời điểm bắt đầu và kết thúc sớm nhất. LS và LF là các mốc tương ứng muộn nhất vẫn kịp hạn dự án. Mỗi việc kéo dài d ngày.</p>
          <div className="ql-ba" style={{ marginBlock: 10 }}>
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
      nguon: 'Bài 3, trang 28–35, 39–40',
      buoc: 3,
      noiDung: (
        <>
          <p>Rủi ro là khả năng xảy ra sự việc bất lợi cho dự án (trễ lịch), sản phẩm (chạy chậm) hoặc hoạt động kinh doanh (mất khách). Khi nhận diện, nhóm xem xét công nghệ, con người, tổ chức, công cụ, yêu cầu và ước lượng.</p>
          <VongRuiRo />
          <Buoc n={2}><div className="ql-the">Nhóm xếp xác suất theo năm mức từ rất thấp đến rất cao (dưới 10%, 10–25%, 25–50%, 50–75%, trên 75%). Để xếp ưu tiên, nhóm còn xét hậu quả từ không đáng kể đến rất trầm trọng.</div></Buoc>
          <Buoc n={3}><p>Mỗi cuộc họp tiến độ, nhóm xem lại xác suất và hậu quả của từng rủi ro chính rồi điều chỉnh phương án xử lý.</p></Buoc>
        </>
      ),
    },
    {
      id: 'chien-luoc-rui-ro',
      ten: 'Ba chiến lược xử lý rủi ro áp dụng vào dự án SCB',
      nguon: 'Bài 3, trang 36–40 · SCB Project Proposal, mục 4, 5.1',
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
                ['Trễ tiến độ do lịch thi', 'Giữa sprint, hơn nửa số việc chưa được đưa ra rà soát.', 'Nhóm chỉ xếp việc vào 70% giờ rảnh. Nếu trễ, nhóm bỏ chức năng 5 trước, sau đó đơn giản hóa chức năng 4. Nhóm giữ nguyên luồng đặt sân, cọc và hủy hoàn cọc.'],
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
      ten: 'Hiểu nhu cầu của từng người giúp nhóm giao việc phù hợp',
      nguon: 'Bài 3, trang 42–46',
      buoc: 2,
      noiDung: (
        <>
          <p>Khi một thành viên muốn học kỹ năng mới, PM có thể giao thêm trách nhiệm kèm hướng dẫn. PM cần nhất quán khi đối xử với mọi người, tôn trọng khác biệt, lắng nghe cả nhóm (tính bao hàm) và trung thực về tình hình dự án.</p>
          <ThapMaslow />
        </>
      ),
    },
    {
      id: 'ca-tinh-va-lam-viec-nhom',
      ten: 'Động lực làm việc thay đổi theo hoàn cảnh và văn hóa nhóm',
      nguon: 'Bài 3, trang 47–59',
      buoc: 2,
      noiDung: (
        <div className="ql-hai">
          <div style={{ display: 'grid', gap: 10 }}>
            <p>Khi tuyển người, PM cân nhắc kỹ năng, cá tính, ngân sách, nhân sự sẵn có và nhu cầu đào tạo.</p>
            <div className="ql-the"><strong>Hướng tác vụ (Task-oriented)</strong>Người thích giải bài toán kỹ thuật dễ bất đồng khi ai cũng muốn làm theo cách riêng.</div>
            <div className="ql-the"><strong>Hướng bản thân (Self-oriented)</strong>Người theo đuổi mục tiêu riêng có thể tranh quyền quyết định.</div>
            <div className="ql-the"><strong>Hướng tương tác (Interaction-oriented)</strong>Người thích giao tiếp giúp giải tỏa căng thẳng. Trao đổi quá lâu có thể làm chậm việc.</div>
          </div>
          <Buoc n={2}>
            <ViDu ten="Nhóm gắn kết & giao tiếp nhóm">
              <p>Nhóm gắn kết (cohesive) ưu tiên mục tiêu chung, thống nhất chuẩn chất lượng và chia sẻ kiến thức để công việc tiếp tục khi có người rời nhóm.</p>
              <p>Nhóm nhỏ làm Agile thường tổ chức phi hình thức (informal). Cả nhóm bàn bạc, thống nhất quyết định và chia việc theo năng lực, kinh nghiệm. Trưởng nhóm đại diện khi trao đổi với bên ngoài.</p>
              <p>Dự án lớn thường phân cấp. Giao tiếp phụ thuộc vào quy mô, cơ cấu nhóm, sự cân bằng cá tính và giới tính, chỗ làm và kênh trao đổi.</p>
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
      ten: 'Sổ tay tri thức cần bao nhiêu người và bao lâu?',
      tomTat: 'Kế hoạch nhân sự và thời gian Sổ tay tri thức',
      nguon: 'Đề thi 25h1/II.1 · Bài 3, trang 24 · Bổ sung',
      thi: [keHoachSoTay],
      buoc: 2,
      noiDung: (
        <div className="ql-bang ql-ke-hoach">
          <BaiMau>
            <SoSanh
              cot={['Vai trò (5 người)', 'Số lượng', 'Nhiệm vụ chính trong 12 tuần (3 tháng)']}
              hang={[
                [<Thi>PM kiêm BA</Thi>, '1', 'Chốt yêu cầu, viết đặc tả, lập lịch, theo dõi tiến độ và rủi ro.'],
                [<Thi>Backend</Thi>, '2', 'Nạp web, YouTube, PDF, DOC, văn bản và kết nối LLM Google để tóm tắt, hỏi đáp.'],
                [<Thi>Frontend</Thi>, '1', 'Làm màn hình tài khoản, quản lý sổ tay, hỏi đáp và thống kê.'],
                [<Thi>Tester (QA)</Thi>, '1', 'Lập kế hoạch, kiểm thử chức năng, tích hợp và hồi quy, báo lỗi.'],
              ]}
            />
            <Buoc n={2}>
              <GanttSoTayTriThuc />
              <p><Thi>Tuần 7</Thi>, một Backend hoàn tất nạp nguồn, một Backend tích hợp LLM. Frontend chia thời gian giữa hai màn hình.</p>
              <p><Thi>Tuần 7–9</Thi>, nhóm hoàn thiện đánh giá, lưu, xóa và chia sẻ phản hồi. Người được mời có 3 ngày để xác nhận và được rời sổ tay. Chủ sổ được xóa nguồn, loại thành viên và xem thống kê.</p>
            </Buoc>
          </BaiMau>
        </div>
      ),
    },
    {
      id: 'bai-mau-ke-hoach-2',
      ten: 'Chi phí cho 5 người làm Sổ tay tri thức trong 12 tuần là bao nhiêu?',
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
                  ['Hạ tầng Cloud, tên miền, SSL và API LLM Google', '3 tháng', 'Trọn gói dự kiến', '19 triệu'],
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
