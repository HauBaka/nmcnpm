import { Buoc, Nho, ViDu, Thi, SoSanh, SoDo, HoiNhanh, BaiMau } from '../../khung'
import {
  MoBaiSCB,
  ThoiGianKySu,
  CongNghePhanTang,
  PhamViCNPM,
  ChiPhiVongDoi,
  SuCoAriane5,
  KhungHoangAI,
  TamNguyenTacDaoDuc,
} from './hinh'

const bonViec = '25h1-tn/I.1a'
const devTestTask = '23h1/I.1a'
const devTestArtifact = '23h1/I.1b'

export default {
  id: 'tong-quan',
  so: 1,
  ten: 'Tổng quan CNPM',
  tomTat: 'Vì sao viết mã chạy được vẫn chưa đủ để tạo ra phần mềm dùng lâu dài, và ai làm gì trong một dự án.',
  slides: [
    {
      id: 'mo-dau',
      ten: 'Viết mã chạy được chưa đủ để ra một phần mềm thật',
      nguon: 'Bài 1, trang 1–5 · SCB Project Proposal, mục 2',
      buoc: 3,
      noiDung: (
        <div className="tq-mo">
          <div>
            <p>Khách đặt sân cầu lông qua Zalo hay bị trùng lịch vì chủ sân quên ghi sổ, còn lúc hủy sân thì hoàn cọc tùy hứng. Nhóm năm sinh viên làm web SCB để giải quyết đúng chuyện đó.</p>
            <Buoc n={2}>
              <ViDu ten="SCB · Sport Court Booking">
                Tuân có thể viết hàm giữ sân trong một buổi tối, nhưng web thật cần chạy ổn định cho hàng trăm người đặt cùng lúc, giữ tiền cọc chính xác và dễ sửa khi đổi bảng giá.
              </ViDu>
            </Buoc>
            <Buoc n={3}>
              <Nho>Công nghệ phần mềm giúp cả nhóm biến ý tưởng thành sản phẩm tin cậy, đúng hạn và duy trì được lâu dài.</Nho>
            </Buoc>
          </div>
          <MoBaiSCB />
        </div>
      ),
    },
    {
      id: 'phan-mem-la-gi',
      ten: 'Phần mềm gồm cả chương trình máy tính và tài liệu đi kèm',
      nguon: 'Bài 1, trang 7–9',
      buoc: 2,
      noiDung: (
        <>
          <p>Phần mềm (software) gồm chương trình máy tính, dữ liệu cấu hình và tài liệu liên quan như đặc tả hay hướng dẫn sử dụng. Nếu thiếu tài liệu, người sau mở mã SCB lên sẽ rất ngại sửa luật hoàn cọc.</p>
          <SoDo
            w={960}
            h={148}
            ten="Cấu thành và vai trò của phần mềm"
            nut={{
              ma: { x: 8, y: 20, w: 224, h: 104, ten: 'Chương trình & dữ liệu', phu: 'Mã nguồn, CSDL, cấu hình' },
              tl: { x: 264, y: 20, w: 224, h: 104, ten: 'Tài liệu liên quan', phu: 'Đặc tả, thiết kế, hướng dẫn' },
              pm: { x: 544, y: 20, w: 176, h: 104, ten: 'Phần mềm', loai: 'nhan', phu: 'Gắn hệ thống cụ thể', b: 2 },
              kt: { x: 752, y: 20, w: 200, h: 104, ten: 'Kinh tế & đời sống', phu: 'Tỷ trọng lớn trong GNP', b: 2 },
            }}
            noi={[
              { tu: 'ma', den: 'pm', b: 2 },
              { tu: 'tl', den: 'pm', b: 2 },
              { tu: 'pm', den: 'kt', chay: true, b: 2 },
            ]}
          />
          <Buoc n={2}>
            <Nho>Nền kinh tế các nước phát triển phụ thuộc mạnh vào phần mềm; chi phí phần mềm chiếm tỷ trọng đáng kể trong GNP.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'huu-hinh-va-phan-mem',
      ten: 'Phần mềm không mòn vật lý như cây cầu nhưng vẫn lỗi thời',
      nguon: 'Bài 1, trang 6 · Bài 1 (Part 2), trang 2',
      buoc: 3,
      noiDung: (
        <div className="tq-bang">
          <p style={{ marginBottom: 10 }}>Một cây cầu làm bằng thép sẽ rỉ sét và chi phí xây cây cầu thứ hai gần bằng cây đầu. Phần mềm vận hành theo quy luật khác hẳn.</p>
          <SoSanh
            cot={['Tiêu chí', 'Vật hữu hình (cầu, ô tô, sách)', 'Phần mềm (Windows, Word, SCB)']}
            hang={[
              ['Bản chất & cấu tạo', 'Hữu hình, vật chất (gỗ, thép, nhựa).', 'Vô hình, gồm logic, mã lệnh, dữ liệu, tệp nhị phân.'],
              ['Hao mòn', 'Mòn vật lý do ma sát, oxy hóa.', 'Không mòn vật lý, nhưng lỗi thời hoặc lộ lỗi khi đổi môi trường.'],
              { b: 2, o: ['Chi phí nhân bản', 'Mỗi sản phẩm mới tốn nguyên liệu, nhân công.', 'Tốn chính ở phát triển đầu; tạo bản sao gần như 0 đồng.'] },
              { b: 2, o: ['Phân phối & khan hiếm', 'Vận chuyển vật lý; khan hiếm tự nhiên.', 'Truyền qua Internet tức thời; khan hiếm nhân tạo nhờ license.'] },
              { b: 3, o: ['Vòng đời', 'Thiết kế → Sản xuất → Sử dụng → Sửa → Thải bỏ.', 'Phân tích → Thiết kế → Lập trình → Kiểm thử → Bảo trì.'] },
            ]}
          />
        </div>
      ),
    },
    {
      id: 'phan-loai-san-pham',
      ten: 'Ai quyết định tính năng sẽ chia phần mềm thành hai loại',
      nguon: 'Bài 1, trang 10–11',
      buoc: 2,
      noiDung: (
        <>
          <p>Cùng là phần mềm, nhưng Microsoft Office và hệ thống điều khiển không lưu có cách chốt yêu cầu hoàn toàn khác nhau.</p>
          <SoDo
            w={960}
            h={192}
            ten="Hai loại sản phẩm phần mềm"
            nut={{
              goc: { x: 344, y: 4, w: 272, h: 48, ten: 'Sản phẩm phần mềm', loai: 'nhan' },
              chung: { x: 16, y: 72, w: 444, h: 116, ten: 'Dùng chung (Generic)', phu: 'Bán cho thị trường rộng (Office, SCB).\nNhà phát triển nắm đặc tả và đổi tính năng.' },
              dat: { x: 500, y: 72, w: 444, h: 116, ten: 'Đặt hàng (Customized)', phu: 'Làm riêng cho một khách (không lưu, nhúng).\nKhách hàng quyết đặc tả và yêu cầu thay đổi.', b: 2 },
            }}
            noi={[
              { tu: 'goc', den: 'chung', tuCanh: 'duoi', denCanh: 'tren' },
              { tu: 'goc', den: 'dat', tuCanh: 'duoi', denCanh: 'tren', b: 2 },
            ]}
          />
          <Buoc n={2}>
            <Nho>Khác biệt cốt lõi nằm ở quyền kiểm soát đặc tả: dùng chung do bên làm sản phẩm quyết, đặt hàng do khách hàng quyết.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'tieu-chi-phan-mem-tot',
      ten: 'Bốn tiêu chí để đánh giá một phần mềm tốt',
      nguon: 'Bài 1, trang 12',
      buoc: 2,
      noiDung: (
        <>
          <p>Nếu SCB chạy nhanh nhưng tháng sau chủ sân muốn thêm giá ngày lễ mà nhóm không sửa nổi, sản phẩm đó vẫn thất bại. Một phần mềm tốt cần đạt bốn thuộc tính chất lượng sau.</p>
          <div className="tq-luoi">
            <div className="tq-the">
              <strong>1. Bảo trì được (Maintainability)</strong>
              Phần mềm dễ cải tiến khi nhu cầu khách hàng đổi. Ở SCB, thêm quy tắc giá lễ không làm vỡ hàm tính tiền cũ.
            </div>
            <div className="tq-the">
              <strong>2. Tin cậy và bảo mật (Dependability &amp; security)</strong>
              Gồm độ tin cậy, an toàn và bảo mật. Hai khách đặt cùng khung giờ thì đúng một người được giữ chỗ; mật khẩu băm bằng Bcrypt.
            </div>
            <Buoc n={2}>
              <div className="tq-the tq-hien">
                <strong>3. Hiệu quả (Efficiency)</strong>
                Không lãng phí CPU, bộ nhớ hay mạng. Trang tìm sân SCB hiện kết quả trong 3 giây ở 95% lượt tải.
              </div>
            </Buoc>
            <Buoc n={2}>
              <div className="tq-the tq-hien">
                <strong>4. Chấp nhận được (Acceptability)</strong>
                Người dùng thật hiểu và dùng được. Khách mới tìm, đặt và cọc xong trong 5 phút mà không cần hướng dẫn.
              </div>
            </Buoc>
          </div>
        </>
      ),
    },
    {
      id: 'khung-hoang-1968',
      ten: 'Khủng hoảng 1968: viết mã chỉ chiếm chưa tới 10% công việc',
      nguon: 'Bài 1, trang 14–15, 17',
      buoc: 2,
      noiDung: (
        <>
          <p>Những năm 1960, nhiều dự án phần mềm lớn trễ hạn, đội vốn và đầy lỗi. Tại hội nghị NATO năm 1968, thuật ngữ Công nghệ phần mềm (Software Engineering) ra đời để giải quyết khủng hoảng phần mềm (software crisis), giúp giảm chi phí và tăng độ tin cậy.</p>
          <ThoiGianKySu />
          <Buoc n={2}>
            <Nho>Nếu cả nhóm chỉ lao vào gõ mã mà bỏ qua 90% việc phân tích, thiết kế, kiểm thử và trao đổi, dự án rất dễ vỡ tiến độ.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'khung-hoang-2-0',
      ten: 'Software Crisis 2.0: AI viết nhanh nhưng nợ kỹ thuật tăng nhanh',
      nguon: 'Bài 1 (Part 2), trang 9–10',
      buoc: 2,
      noiDung: (
        <>
          <p>AI sinh hàng trăm dòng mã trong vài giây, tạo ra làn sóng khó khăn mới mà thầy gọi là Software Crisis 2.0. Nếu lập trình viên rơi vào "Vibe Coding" (chấp nhận mã chạy được mà không hiểu cấu trúc), khâu review sẽ quá tải.</p>
          <KhungHoangAI />
        </>
      ),
    },
    {
      id: 'cnpm-va-phan-tang',
      ten: 'Công nghệ phần mềm gồm bốn tầng đặt trên nền chất lượng',
      nguon: 'Bài 1, trang 18, 20 · Bài 1 (Part 2), trang 11',
      buoc: 3,
      noiDung: (
        <>
          <p>Công nghệ phần mềm bao trùm toàn bộ quá trình sản xuất phần mềm từ đặc tả đến bảo trì trong ràng buộc tài chính và tổ chức, gồm cả kỹ thuật, quản trị dự án, phương pháp và công cụ.</p>
          <CongNghePhanTang />
        </>
      ),
    },
    {
      id: 'cnpm-khmt-he-thong',
      ten: 'CNPM khác Khoa học máy tính và nằm trong Công nghệ hệ thống',
      nguon: 'Bài 1, trang 21–22',
      buoc: 2,
      noiDung: (
        <>
          <p>Đề thi hay hỏi ranh giới giữa ba ngành gần nhau này. Bạn phân biệt theo ba lớp: lý thuyết nền, sản xuất phần mềm và cả hệ thống có phần cứng.</p>
          <PhamViCNPM />
          <Buoc n={2}>
            <Nho>Khoa học máy tính tạo nền lý thuyết; CNPM áp dụng vào sản xuất phần mềm; Công nghệ hệ thống ghép phần mềm với phần cứng và quy trình.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'chi-phi-phan-mem',
      ten: 'Chi phí bảo trì sau bàn giao thường lớn hơn cả lúc xây ban đầu',
      nguon: 'Bài 1, trang 19, 23–24, 27',
      buoc: 2,
      noiDung: (
        <>
          <p>Khi dự án SCB bàn giao xong, công việc mới đi được khoảng một phần ba tổng chi phí. Phần lớn tiền và công sức nằm ở khâu sửa lỗi và nâng cấp khi nhu cầu người dùng đổi.</p>
          <ChiPhiVongDoi />
          <Buoc n={2}>
            <Nho>Làm bài bản theo CNPM nghe có vẻ tốn bước đầu, nhưng tổng chi phí cả vòng đời rẻ hơn nhiều so với viết tự phát.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'ariane-5',
      ten: 'Một lỗi ép kiểu phá hủy tên lửa Ariane 5 trị giá hơn 370 triệu USD',
      nguon: 'Bài 1, trang 25–26, 32 · Bài 1 (Part 2), trang 13',
      buoc: 3,
      noiDung: (
        <>
          <p>Nhóm phát triển Ariane 5 dùng lại phần mềm dẫn đường của Ariane 4 mà không kiểm tra lại giới hạn vận tốc mới, khiến tên lửa tự hủy sau 37 giây. Gần đây hơn, kính AI của Meta cũng gặp lỗi ngay trên sân khấu demo Connect 2025.</p>
          <SuCoAriane5 />
          <Buoc n={3}>
            <Nho>Không có phương pháp CNPM tốt nhất cho mọi dự án: cách chọn kỹ thuật phụ thuộc loại hệ thống, yêu cầu khách hàng và kỹ năng đội ngũ.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'hoi-nhanh-1',
      ten: 'Kiểm tra nhanh: bản chất phần mềm và chi phí vòng đời',
      nguon: 'Bài 1, trang 10–12, 23–24',
      noiDung: (
        <div className="tq-hoi">
          <HoiNhanh
            hoi="1. Trong phần mềm dùng chung (Generic) và phần mềm đặt hàng (Customized), ai quyết định đặc tả hệ thống?"
            luaChon={['Cả hai do khách hàng', 'Dùng chung: nhà phát triển; Đặt hàng: khách hàng', 'Cả hai do lập trình viên']}
            dapAn="Với sản phẩm dùng chung, nhà phát triển quyết định đặc tả và thay đổi. Với sản phẩm đặt hàng, khách hàng quyết định đặc tả và yêu cầu thay đổi."
          />
          <HoiNhanh
            hoi="2. Trong vòng đời một phần mềm, giai đoạn nào thường chiếm tỷ trọng chi phí lớn nhất?"
            luaChon={['Viết mã nguồn (Coding)', 'Thiết kế kiến trúc', 'Bảo trì sau bàn giao']}
            dapAn="Bảo trì (Maintenance) chiếm phần lớn nhất (khoảng 67% theo biểu đồ vòng đời trong slide gốc), lớn hơn cả chi phí xây dựng ban đầu."
          />
        </div>
      ),
    },
    {
      id: 'bon-hoat-dong',
      ten: 'Mọi quy trình phần mềm đều đi qua bốn hoạt động cơ bản',
      nguon: 'Bài 1, trang 29–30',
      thi: [bonViec],
      buoc: 3,
      noiDung: (
        <>
          <p>Quy trình phần mềm (software process) là chuỗi hoạt động để tạo ra sản phẩm. Dù nhóm dùng Thác nước hay Scrum, bốn hoạt động dưới đây luôn có mặt (bài mẫu đầy đủ ở bài 2).</p>
          <SoDo
            w={984}
            h={160}
            ten="Bốn hoạt động cơ bản của mọi quy trình phần mềm"
            nut={{
              dt: { x: 8, y: 20, w: 212, h: 112, ten: '1. Đặc tả', phu: 'Specification\nChốt chức năng, ràng buộc' },
              pt: { x: 260, y: 20, w: 212, h: 112, ten: '2. Phát triển', phu: 'Development\nThiết kế và lập trình', b: 2 },
              td: { x: 512, y: 20, w: 212, h: 112, ten: '3. Thẩm định', phu: 'Validation\nKiểm tra đúng nhu cầu', b: 2 },
              ct: { x: 764, y: 20, w: 212, h: 112, ten: '4. Cải tiến', phu: 'Evolution\nSửa khi yêu cầu đổi', loai: 'nhan', b: 3 },
            }}
            noi={[
              { tu: 'dt', den: 'pt', b: 2 },
              { tu: 'pt', den: 'td', b: 2 },
              { tu: 'td', den: 'ct', chay: true, b: 3 },
            ]}
          />
          <Buoc n={3}>
            <p>Nhớ đúng bốn tên: <Thi>Đặc tả (Specification)</Thi>, <Thi>Phát triển (Development)</Thi>, <Thi>Thẩm định (Validation)</Thi> và <Thi>Cải tiến (Evolution)</Thi>.</p>
          </Buoc>
        </>
      ),
    },
    {
      id: 'thach-thuc-nguyen-tac',
      ten: 'Ba thách thức lớn của CNPM và bốn nguyên tắc luôn đúng',
      nguon: 'Bài 1, trang 31, 36',
      buoc: 2,
      noiDung: (
        <div className="tq-hai">
          <div style={{ display: 'grid', gap: 10 }}>
            <p>Phần mềm hiện đại đối mặt với ba thách thức chính:</p>
            <div className="tq-the">
              <strong>Tính không đồng nhất (Heterogeneity)</strong>
              Hệ thống chạy phân tán trên nhiều loại máy tính, điện thoại và mạng khác nhau.
            </div>
            <div className="tq-the">
              <strong>Thay đổi xã hội và thương mại</strong>
              Thị trường đổi nhanh nên phần mềm phải sửa kịp và giao sớm.
            </div>
            <div className="tq-the">
              <strong>Bảo mật và tin cậy</strong>
              Phần mềm gắn vào mọi mặt đời sống nên lỗi hay rò rỉ dữ liệu gây hậu quả lớn.
            </div>
          </div>
          <Buoc n={2}>
            <ViDu ten="Bốn nguyên tắc áp dụng cho mọi loại phần mềm">
              <ol className="tq-ds">
                <li>Dùng quy trình phát triển dễ hiểu và quản lý được.</li>
                <li>Hiệu năng (performance) và độ tin cậy luôn quan trọng.</li>
                <li>Hiểu rõ và quản lý tốt yêu cầu, đặc tả ngay từ đầu.</li>
                <li>Ưu tiên tái sử dụng phần mềm sẵn có thay vì viết mới toàn bộ.</li>
              </ol>
            </ViDu>
          </Buoc>
        </div>
      ),
    },
    {
      id: 'cac-loai-ung-dung',
      ten: 'Tám loại ứng dụng phần mềm cần kỹ thuật xây dựng khác nhau',
      nguon: 'Bài 1, trang 33–35',
      buoc: 2,
      noiDung: (
        <>
          <p>Không thể mang cách làm game áp sang phần mềm điều khiển máy bay. Sommerville chia phần mềm thành tám nhóm ứng dụng:</p>
          <div className="tq-luoi-4">
            <div className="tq-the tq-the-gon"><strong>1. Độc lập (Stand-alone)</strong>Chạy cục bộ trên PC, không cần mạng (trình soạn thảo).</div>
            <div className="tq-the tq-the-gon"><strong>2. Giao dịch tương tác</strong>Chạy trên máy chủ từ xa, truy cập qua mạng (TMĐT, SCB).</div>
            <div className="tq-the tq-the-gon"><strong>3. Điều khiển nhúng</strong>Điều khiển trực tiếp phần cứng (máy giặt, phanh ô tô).</div>
            <div className="tq-the tq-the-gon"><strong>4. Xử lý khối (Batch)</strong>Xử lý dữ liệu đầu vào lớn theo lô (tính lương, hóa đơn).</div>
            <Buoc n={2}><div className="tq-the tq-the-gon tq-hien"><strong>5. Giải trí</strong>Phục vụ vui chơi, nổi bật là trò chơi điện tử.</div></Buoc>
            <Buoc n={2}><div className="tq-the tq-the-gon tq-hien"><strong>6. Mô phỏng &amp; mô hình</strong>Mô phỏng quá trình vật lý cho kỹ sư, nhà khoa học.</div></Buoc>
            <Buoc n={2}><div className="tq-the tq-the-gon tq-hien"><strong>7. Thu thập dữ liệu</strong>Đọc cảm biến môi trường rồi gửi hệ thống khác xử lý.</div></Buoc>
            <Buoc n={2}><div className="tq-the tq-the-gon tq-hien"><strong>8. Hệ thống của hệ thống</strong>Kết hợp nhiều hệ thống phần mềm độc lập lại với nhau.</div></Buoc>
          </div>
        </>
      ),
    },
    {
      id: 'cnpm-va-web',
      ten: 'Hệ thống Web phát triển dần bằng cách ghép thành phần sẵn có',
      nguon: 'Bài 1, trang 38–40',
      buoc: 2,
      noiDung: (
        <>
          <p>Nhiều tổ chức đưa ứng dụng lên Web và điện toán đám mây (cloud computing), mở tính năng qua dịch vụ Web (Web service). Dù phân tán và phức tạp, các nguyên tắc nền tảng của CNPM vẫn áp dụng đầy đủ cho Web.</p>
          <SoDo
            w={960}
            h={160}
            ten="Đặc điểm xây dựng hệ thống dựa trên Web"
            nut={{
              td: { x: 8, y: 16, w: 288, h: 120, ten: 'Tái sử dụng là chính', phu: 'Ghép component và dịch vụ có sẵn\n(SCB dùng Brevo, OpenStreetMap)' },
              dd: { x: 336, y: 16, w: 288, h: 120, ten: 'Phát triển dần dần', phu: 'Khó chốt hết yêu cầu từ đầu,\nnên giao và cập nhật theo từng đợt', loai: 'nhan', b: 2 },
              ui: { x: 664, y: 16, w: 288, h: 120, ten: 'Ràng buộc trình duyệt', phu: 'Giao diện phụ thuộc khả năng\nhiển thị của trình duyệt', b: 2 },
            }}
            noi={[
              { tu: 'td', den: 'dd', b: 2 },
              { tu: 'dd', den: 'ui', b: 2 },
            ]}
          />
          <Buoc n={2}>
            <Nho>Làm Web hiếm khi viết từ con số 0: nhóm chọn thư viện, API sẵn có và chia nhỏ đợt bàn giao.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'thi-truong-nhan-luc',
      ten: 'Thị trường CNTT rộng nhưng cần cả kỹ năng quy trình ngoài viết mã',
      nguon: 'Bài 1 (Part 2), trang 3–8',
      buoc: 2,
      noiDung: (
        <>
          <p>Ngành CNTT là động lực tăng trưởng của nhiều nền kinh tế. Tại Việt Nam, hệ sinh thái doanh nghiệp phần mềm trải từ các nhóm sản phẩm khởi nghiệp đến hàng trăm công ty quy mô trung bình và lớn làm phần mềm xuất khẩu.</p>
          <Buoc n={2}>
            <ViDu ten="Sinh viên năm hai cần chuẩn bị gì?">
              Doanh nghiệp tuyển người đọc hiểu được yêu cầu, làm việc nhóm bằng Git, viết mã dễ bảo trì và kiểm thử cẩn thận. Học tốt Nhập môn CNPM giúp bạn nói chung ngôn ngữ với đội dự án ngay từ kỳ thực tập đầu tiên.
            </ViDu>
          </Buoc>
        </>
      ),
    },
    {
      id: 'dao-duc-nghe-nghiep',
      ten: 'Đạo đức nghề nghiệp đòi hỏi nhiều hơn việc tuân thủ pháp luật',
      nguon: 'Bài 1, trang 42–46',
      buoc: 3,
      noiDung: (
        <>
          <p>Kỹ sư phần mềm chịu bốn trách nhiệm lớn: bảo mật thông tin (confidentiality), trung thực về năng lực (competence), tôn trọng sở hữu trí tuệ (IP) và không lạm dụng máy tính (computer misuse). ACM và IEEE gom thành tám nguyên tắc sau.</p>
          <TamNguyenTacDaoDuc />
        </>
      ),
    },
    {
      id: 'hoi-nhanh-2',
      ten: 'Kiểm tra nhanh: loại ứng dụng, Web và đạo đức nghề nghiệp',
      nguon: 'Bài 1, trang 33–35, 38–46',
      noiDung: (
        <div className="tq-hoi">
          <HoiNhanh
            hoi="1. Web đặt sân SCB chạy trên máy chủ từ xa để khách hàng và chủ sân truy cập qua trình duyệt thuộc loại ứng dụng nào?"
            luaChon={['Ứng dụng độc lập', 'Ứng dụng giao dịch tương tác', 'Hệ thống xử lý khối']}
            dapAn="SCB thuộc nhóm ứng dụng giao dịch tương tác (Interactive transaction-based), tương tự các hệ thống thương mại điện tử."
          />
          <HoiNhanh
            hoi="2. Trong tám nguyên tắc đạo đức ACM/IEEE, nguyên tắc số 1 làm gốc cho mọi quyết định là gì?"
            luaChon={['Lợi ích của khách hàng', 'Lợi ích của công chúng (Public)', 'Lợi ích của đồng nghiệp']}
            dapAn="Nguyên tắc số 1 là Công chúng (Public): kỹ sư phần mềm hành động nhất quán với lợi ích và sự an toàn của cộng đồng."
          />
        </div>
      ),
    },
    {
      id: 'ai-lam-gi-scb',
      ten: 'Dự án phần mềm cần năm vai trò phối hợp thay vì một người ôm hết',
      nguon: 'Bổ sung · SCB Project Proposal, mục 4–5',
      buoc: 3,
      noiDung: (
        <>
          <p>Khi dự án có nhiều thành viên, chia rõ vai trò giúp tránh tình trạng hai người sửa cùng một chỗ còn việc quan trọng bị bỏ quên.</p>
          <SoDo
            w={984}
            h={128}
            ten="Năm vai trò chính trong dự án phần mềm"
            nut={{
              pm: { x: 8, y: 4, w: 172, h: 116, ten: 'PM', phu: 'Kế hoạch,\ntiến độ, rủi ro', loai: 'nhan' },
              ba: { x: 208, y: 4, w: 172, h: 116, ten: 'BA', phu: 'Khảo sát, làm rõ\nyêu cầu khách' },
              sa: { x: 408, y: 4, w: 172, h: 116, ten: 'Kiến trúc sư', phu: 'Chọn công nghệ,\nkiến trúc chung', b: 2 },
              dev: { x: 608, y: 4, w: 172, h: 116, ten: 'Developer', phu: 'Lập trình,\nunit test, sửa lỗi', b: 2 },
              qa: { x: 808, y: 4, w: 168, h: 116, ten: 'Tester / QA', phu: 'Lập test case,\nbắt lỗi, xác nhận', b: 3 },
            }}
            noi={[
              { tu: 'pm', den: 'ba' },
              { tu: 'ba', den: 'sa', b: 2 },
              { tu: 'sa', den: 'dev', b: 2 },
              { tu: 'dev', den: 'qa', chay: true, b: 3 },
            ]}
          />
          <Buoc n={3}>
            <ViDu ten="Nhóm SCB (5 người)">
              Tuân, Toàn làm Backend; Bảo lo CSDL; Đăng làm Frontend. Hậu kiêm PO, SM và kiểm thử vì nhóm ít người; ở công ty thật, các vai trò này tách riêng để đảm bảo khách quan.
            </ViDu>
          </Buoc>
        </>
      ),
    },
    {
      id: 'bang-vai-tro',
      ten: 'Mỗi vai trò tạo ra thành phẩm cụ thể cho bước tiếp theo',
      nguon: 'Bài 1, trang 48 · Bổ sung',
      buoc: 3,
      noiDung: (
        <div className="tq-bang">
          <p style={{ marginBottom: 10 }}>Tranh biếm họa cuối bài 1 ("How projects really work") cho thấy khách nói một kiểu, lập trình viên hiểu một nẻo. Thành phẩm (artifact) rõ ràng giúp cả nhóm nhìn cùng một bản vẽ.</p>
          <SoSanh
            cot={['Vai trò', 'Công việc chính', 'Thành phẩm (Artifact) tiêu biểu']}
            hang={[
              ['BA', 'Khảo sát nghiệp vụ, phân tích và viết rõ yêu cầu.', 'Đặc tả yêu cầu (SRS), User Story, sơ đồ Use Case.'],
              ['Kiến trúc sư', 'Chọn cấu trúc tổng thể, công nghệ, bảo đảm yêu cầu phi chức năng.', 'Tài liệu kiến trúc (SAD), sơ đồ C4/Component.'],
              { b: 2, o: ['Developer', 'Thiết kế chi tiết, lập trình, viết unit test, review mã, sửa lỗi.', 'Mã nguồn, unit test, tài liệu API, bản dựng (build).'] },
              { b: 2, o: ['Tester (QA)', 'Lập kế hoạch test, viết và chạy test case, báo lỗi, kiểm thử hồi quy.', 'Test Plan, Test Case, Bug Report, báo cáo kiểm thử.'] },
              { b: 3, o: ['PM', 'Lập kế hoạch, phân công, theo dõi tiến độ, quản lý rủi ro, báo cáo.', 'Kế hoạch dự án, biểu đồ Gantt, sổ rủi ro, báo cáo tiến độ.'] },
            ]}
          />
        </div>
      ),
    },
    {
      id: 'bai-mau-task-dev-test',
      ten: 'Developer và Tester phải thực hiện những tác vụ (task) nào?',
      tomTat: 'Tác vụ của Developer và Tester',
      nguon: 'Bổ sung (ôn thi 23h1/I.1a)',
      thi: [devTestTask],
      buoc: 2,
      noiDung: (
        <>
          <p>Câu thi 23h1/I.1a: chia rõ hai mục Developer và Tester, mỗi ý nêu rõ hành động kèm ví dụ ngắn.</p>
          <Buoc n={2}>
            <BaiMau>
              <div className="tq-bai-hai">
                <div>
                  <p><strong>1. Tác vụ của Developer:</strong></p>
                  <ol className="tq-ds">
                    <li><Thi>Đọc hiểu đặc tả yêu cầu và thiết kế chi tiết</Thi> các mô-đun, API, cấu trúc dữ liệu (như hàm tính cọc 30% của SCB).</li>
                    <li><Thi>Lập trình (viết mã nguồn)</Thi> theo chuẩn mã hóa của nhóm và quản lý phiên bản bằng Git.</li>
                    <li><Thi>Viết và chạy kiểm thử đơn vị (unit test)</Thi> để bảo đảm từng hàm chạy đúng trước khi ghép hệ thống.</li>
                    <li><Thi>Review mã nguồn cho đồng nghiệp</Thi>, tích hợp mã và <Thi>sửa lỗi (debug/fix bug)</Thi> khi Tester báo cáo.</li>
                  </ol>
                </div>
                <div>
                  <p><strong>2. Tác vụ của Tester:</strong></p>
                  <ol className="tq-ds">
                    <li><Thi>Phân tích tài liệu yêu cầu</Thi> để xác định phạm vi và lập kế hoạch kiểm thử.</li>
                    <li><Thi>Thiết kế ca kiểm thử (test case) và chuẩn bị dữ liệu thử</Thi> cho cả tình huống đúng lẫn ngoại lệ.</li>
                    <li><Thi>Thực thi kiểm thử</Thi> (chức năng, tích hợp, giao diện, hiệu năng) để đối chiếu với đặc tả.</li>
                    <li><Thi>Báo cáo lỗi (log bug), theo dõi sửa lỗi</Thi> và chạy kiểm thử lại (retest, hồi quy) sau khi sửa.</li>
                  </ol>
                </div>
              </div>
            </BaiMau>
          </Buoc>
        </>
      ),
    },
    {
      id: 'bai-mau-artifact-dev-test',
      ten: 'Developer và Tester tạo ra những thành phẩm (artifact) nào?',
      tomTat: 'Thành phẩm của Developer và Tester',
      nguon: 'Bổ sung (ôn thi 23h1/I.1b)',
      thi: [devTestArtifact],
      buoc: 2,
      noiDung: (
        <>
          <p>Câu thi 23h1/I.1b: thành phẩm là sản phẩm cụ thể lưu lại được sau công việc, tránh viết nhầm thành hành động.</p>
          <Buoc n={2}>
            <BaiMau>
              <div className="tq-bai-hai">
                <div>
                  <p><strong>1. Thành phẩm của Developer:</strong></p>
                  <ol className="tq-ds">
                    <li><Thi>Mã nguồn (Source code)</Thi> của ứng dụng và các nhánh/Pull Request đã duyệt trên kho Git.</li>
                    <li><Thi>Bộ mã kiểm thử đơn vị (Unit test scripts)</Thi> kèm kết quả chạy tự động.</li>
                    <li><Thi>Tài liệu thiết kế chi tiết, tài liệu API</Thi> và ghi chú kỹ thuật (endpoint, schema CSDL).</li>
                    <li><Thi>Bản dựng chạy được (Build / Executable)</Thi> kèm ghi chú phát hành và hướng dẫn cài đặt.</li>
                  </ol>
                </div>
                <div>
                  <p><strong>2. Thành phẩm của Tester:</strong></p>
                  <ol className="tq-ds">
                    <li><Thi>Kế hoạch kiểm thử (Test Plan)</Thi> nêu mục tiêu, môi trường, lịch và tiêu chí hoàn tất.</li>
                    <li><Thi>Kịch bản và danh sách ca kiểm thử (Test Scenarios, Test Cases)</Thi> kèm bộ dữ liệu thử.</li>
                    <li><Thi>Báo cáo lỗi (Bug Report / Defect Log)</Thi> ghi bước tái hiện, kết quả thực tế và mong đợi.</li>
                    <li><Thi>Báo cáo tổng kết kiểm thử (Test Summary Report)</Thi> và kịch bản test tự động (nếu có).</li>
                  </ol>
                </div>
              </div>
            </BaiMau>
          </Buoc>
        </>
      ),
    },
    {
      id: 'hoi-nhanh-3',
      ten: 'Kiểm tra nhanh: phân biệt tác vụ và thành phẩm khi đi thi',
      nguon: 'Bổ sung',
      noiDung: (
        <div className="tq-hoi">
          <HoiNhanh
            hoi="1. Đề hỏi thành phẩm (artifact) của Tester, phương án nào đúng?"
            luaChon={['Tìm lỗi trên giao diện', 'Bug Report và danh sách Test Case', 'Họp với Developer']}
            dapAn="Bug Report và danh sách Test Case là thành phẩm (tài liệu tạo ra). Hai phương án còn lại là tác vụ (hành động)."
          />
          <HoiNhanh
            hoi="2. Vì sao việc Hậu kiêm PO, SM và Tester ở SCB không phải cách làm chuẩn ở doanh nghiệp?"
            luaChon={['Vì Hậu không biết viết mã', 'Nhóm ít người nên phải kiêm; dự án thật cần tách để giữ khách quan', 'Vì Tester không được đọc yêu cầu']}
            dapAn="Tách vai trò ở doanh nghiệp giúp tránh xung đột lợi ích giữa người đặt yêu cầu, người điều phối và người nghiệm thu, đồng thời giảm quá tải."
          />
        </div>
      ),
    },
    {
      id: 'tong-ket',
      ten: 'Tóm tắt bài 1: bốn cụm ý cần mang vào phòng thi',
      nguon: 'Bài 1, trang 47 · Bổ sung',
      noiDung: (
        <div className="tq-luoi">
          <div className="tq-the">
            <strong>1. Phần mềm &amp; phân loại</strong>
            Gồm chương trình và tài liệu; không mòn vật lý nhưng lỗi thời; chia thành dùng chung (Generic) và đặt hàng (Customized) theo người nắm đặc tả.
          </div>
          <div className="tq-the">
            <strong>2. Bốn tiêu chí phần mềm tốt</strong>
            Bảo trì được, tin cậy và bảo mật, hiệu quả, chấp nhận được. Bảo trì thường chiếm tỷ trọng chi phí lớn nhất trong cả vòng đời.
          </div>
          <div className="tq-the">
            <strong>3. CNPM &amp; bốn hoạt động gốc</strong>
            Gồm bốn tầng (Chất lượng → Quy trình → Phương pháp → Công cụ) và bốn hoạt động cơ bản: Đặc tả, Phát triển, Thẩm định, Cải tiến.
          </div>
          <div className="tq-the">
            <strong>4. Đạo đức &amp; vai trò dự án</strong>
            Tám nguyên tắc ACM/IEEE đặt lợi ích công chúng lên đầu. Nhớ phân biệt rõ tác vụ (việc làm) và thành phẩm (tài liệu/sản phẩm) của từng vai trò.
          </div>
        </div>
      ),
    },
  ],
}
