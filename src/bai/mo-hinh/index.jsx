import { Buoc, Nho, ViDu, Thi, SoSanh, SoDo, HoiNhanh, BaiMau, C4, useBuoc } from '../../khung'
import { MoBaiMoHinh, DungUseCaseSCB, DuongRayU014, BieuDoTuanTuSCB } from './hinh'
import './hinh.css'

const thiUseCase = ['26h1/II.1', '25h1/II.2a', '25h1-tn/II.2a', '23h2/II.1b', '23h1/II.1b', '22h3-a/II.1', '22h3-b/2a']
const thiDacTa = ['26h1/II.2', '25h1/II.2b', '25h1-tn/II.2b', '24h1/II.1b', '23h2/II.1c', '23h1/II.1c', '22h3-a/II.2']
const thiLopErd = ['23h1/II.2a', '22h3-b/2b']

function C4Slide() {
  const b = useBuoc()
  const moTa = [
    'Mức 1 (Context): SCB đứng giữa 3 nhóm người dùng và 2 hệ thống ngoài Brevo, OpenStreetMap.',
    'Mức 2 (Container): Web React, API FastAPI, CSDL MariaDB chạy riêng (không phải Docker).',
    'Mức 3 (Component): Bên trong API gồm Xác thực, Sân & giá, Đặt sân, Ví, Hủy đơn, Tiến trình nền.',
    'Mức 4 (Code): Bên trong khối Đặt sân gồm DonDatSan, KhungGioDat, SanCon, QuyTacGia.',
  ]
  return <>
    <p className="mh-gon">{moTa[Math.min(3, b - 1)]}</p>
    <C4 muc={Math.min(4, b)} />
  </>
}

export default {
  id: 'mo-hinh',
  so: 5,
  ten: 'Mô hình hoá: UML và C4',
  tomTat: 'Biến yêu cầu bằng chữ thành sơ đồ Use Case, đặc tả Use Case, Class/ERD, Sequence, State và C4.',
  slides: [
    {
      id: 'mo-bai',
      ten: 'Đọc văn bản mỗi người hiểu một kiểu, nhóm cần bản vẽ chung',
      nguon: 'Bài 5, trang 1–3',
      buoc: 3,
      noiDung: <>
        <div className="mh-mo">
          <div>
            <p className="mh-gon">Sau khi chốt yêu cầu SCB bằng chữ, Đăng vẽ giao diện quên giữ chỗ 10 phút, còn Bảo tạo bảng thiếu nối khung giờ.</p>
            <Buoc n={2}>
              <ViDu ten="Mô hình hóa hệ thống (System Modeling)">
                Tạo các mô hình trừu tượng soi phần mềm dưới nhiều góc nhìn để nhóm hiểu sâu và trao đổi với khách.
              </ViDu>
            </Buoc>
            <Buoc n={3}>
              <Nho>Use Case Diagram và Đặc tả Use Case ra ở 7/8 đề thi gần đây.</Nho>
            </Buoc>
          </div>
          <MoBaiMoHinh />
        </div>
      </>,
    },
    {
      id: 'vi-sao-mo-hinh',
      ten: 'Mô hình dùng cho hệ thống cũ lẫn mới với ba mức chặt chẽ',
      nguon: 'Bài 5, trang 4, 9',
      buoc: 3,
      noiDung: <>
        <div className="mh-hai">
          <div className="mh-o">
            <strong>Hệ thống cũ vs Hệ thống mới</strong>
            Với hệ thống cũ: làm rõ cách chạy và điểm yếu để rút yêu cầu mới. Với hệ thống mới: giải thích cho stakeholder, bàn thiết kế và viết tài liệu cài đặt.
          </div>
          <Buoc n={2}>
            <div className="mh-o mh-buoc">
              <strong>Công nghệ hướng mô hình (MDE)</strong>
              Quy trình Model-Driven Engineering có thể sinh tự động một phần hoặc toàn bộ mã nguồn từ mô hình chi tiết.
            </div>
          </Buoc>
        </div>
        <Buoc n={3}>
          <div className="mh-bang">
            <SoSanh cot={['Mục đích dùng mô hình đồ họa', 'Độ đầy đủ và chính xác cần có']} hang={[
              ['Thảo luận ý tưởng với nhóm và khách', 'Không cần đầy đủ, không cần chính xác tuyệt đối.'],
              ['Viết tài liệu cho hệ thống sẵn có', 'Cần chính xác phần vẽ ra, không cần đầy đủ mọi chi tiết.'],
              ['Phát sinh mã nguồn tự động (MDE)', 'Bắt buộc vừa đầy đủ vừa chính xác hoàn toàn.'],
            ]} />
          </div>
        </Buoc>
      </>,
    },
    {
      id: 'bon-goc-nhin-uml',
      ten: 'Bốn góc nhìn hệ thống và năm biểu đồ UML dùng nhiều nhất',
      nguon: 'Bài 5, trang 5–8',
      buoc: 3,
      noiDung: <>
        <p className="mh-gon">UML 2.5.1 (OMG) có 14 biểu đồ chia hai nhánh Cấu trúc và Hành vi; thực tế chỉ cần 5 biểu đồ cốt lõi phủ 4 góc nhìn.</p>
        <SoDo w={920} h={232} ten="Bốn góc nhìn hệ thống và 5 biểu đồ UML" nut={{
          g1: { x: 16, y: 8, w: 204, h: 92, ten: '1. Ngữ cảnh', phu: 'Môi trường, ranh giới' },
          g2: { x: 244, y: 8, w: 204, h: 92, ten: '2. Tương tác', phu: 'Người và khối gọi nhau', loai: 'nhan' },
          g3: { x: 472, y: 8, w: 204, h: 92, ten: '3. Cấu trúc', phu: 'Tổ chức lớp, dữ liệu', b: 2 },
          g4: { x: 700, y: 8, w: 204, h: 92, ten: '4. Hành vi', phu: 'Dữ liệu và sự kiện', b: 2 },
          u1: { x: 16, y: 136, w: 204, h: 84, ten: 'Activity Diagram', phu: 'Quy trình nghiệp vụ', b: 3 },
          u2: { x: 244, y: 136, w: 204, h: 84, ten: 'Use Case, Sequence', phu: 'Tác vụ, trình tự', loai: 'nhan', b: 3 },
          u3: { x: 472, y: 136, w: 204, h: 84, ten: 'Class Diagram', phu: 'Lớp và quan hệ', b: 3 },
          u4: { x: 700, y: 136, w: 204, h: 84, ten: 'State Diagram', phu: 'Trạng thái, sự kiện', b: 3 },
        }} noi={[
          { tu: 'g1', den: 'u1', b: 3 },
          { tu: 'g2', den: 'u2', b: 3 },
          { tu: 'g3', den: 'u3', b: 3 },
          { tu: 'g4', den: 'u4', b: 3 },
        ]} />
      </>,
    },
    {
      id: 'ngu-canh-ranh-gioi',
      ten: 'Mô hình ngữ cảnh chốt ranh giới trong và ngoài hệ thống',
      nguon: 'Bài 5, trang 11–14',
      buoc: 3,
      noiDung: <>
        <p className="mh-gon">Mô hình ngữ cảnh (context model) định rõ ranh giới phạm vi ta xây dựng và các hệ thống bên ngoài.</p>
        <SoDo w={920} h={196} ten="Mô hình ngữ cảnh hệ thống SCB" nut={{
          kh: { x: 16, y: 8, w: 184, h: 52, ten: 'Khách hàng' },
          cs: { x: 16, y: 72, w: 184, h: 52, ten: 'Chủ sân' },
          ad: { x: 16, y: 136, w: 184, h: 52, ten: 'Admin' },
          scb: { x: 344, y: 44, w: 232, h: 108, ten: 'Hệ thống SCB', phu: 'Trong ranh giới ta xây', loai: 'nhan' },
          br: { x: 704, y: 16, w: 200, h: 72, ten: 'Brevo', phu: 'Dịch vụ email', loai: 'ngoai', b: 2 },
          om: { x: 704, y: 108, w: 200, h: 72, ten: 'OpenStreetMap', phu: 'Dịch vụ bản đồ', loai: 'ngoai', b: 2 },
        }} noi={[
          { tu: 'kh', den: 'scb', kieu: 'lienKet' },
          { tu: 'cs', den: 'scb', kieu: 'lienKet' },
          { tu: 'ad', den: 'scb', kieu: 'lienKet' },
          { tu: 'scb', den: 'br', kieu: 'lienKet', b: 2 },
          { tu: 'scb', den: 'om', kieu: 'lienKet', b: 2 },
        ]} />
        <Buoc n={3}>
          <Nho>Tương tự MHC-PMS (nối nhập viện, đơn thuốc, thống kê) hay ATM (nối CSDL tài khoản, kế toán chi nhánh, an ninh).</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'bieu-do-hoat-dong',
      ten: 'Biểu đồ hoạt động vẽ luồng nghiệp vụ bổ sung cho ngữ cảnh',
      nguon: 'Bài 5, trang 15–16',
      buoc: 3,
      noiDung: <>
        <p className="mh-gon">Biểu đồ hoạt động (activity diagram) chỉ ra thứ tự bước làm, rẽ nhánh điều kiện và xử lý song song trong quy trình.</p>
        <SoDo w={920} h={184} ten="Biểu đồ hoạt động đặt sân trên SCB" nut={{
          st: { x: 12, y: 76, w: 24, h: 24, loai: 'batdau' },
          chon: { x: 72, y: 52, w: 156, h: 72, ten: 'Chọn sân và giờ' },
          kt: { x: 272, y: 40, w: 112, h: 96, ten: 'Còn trống?', loai: 'quyetdinh', b: 2 },
          giu: { x: 444, y: 8, w: 172, h: 64, ten: 'Giữ chỗ 10 phút', loai: 'nhan', b: 2 },
          coc: { x: 668, y: 8, w: 168, h: 64, ten: 'Đặt cọc 30%', b: 3 },
          bao: { x: 444, y: 108, w: 172, h: 64, ten: 'Báo giờ đã đặt', b: 2 },
          en: { x: 876, y: 76, w: 28, h: 28, loai: 'ketthuc', b: 3 },
        }} noi={[
          { tu: 'st', den: 'chon' },
          { tu: 'chon', den: 'kt', b: 2 },
          { tu: 'kt', den: 'giu', nhan: '[còn]', b: 2 },
          { tu: 'kt', den: 'bao', nhan: '[hết]', b: 2 },
          { tu: 'giu', den: 'coc', chay: true, b: 3 },
          { tu: 'coc', den: 'en', b: 3 },
          { tu: 'bao', den: 'en', b: 3 },
        ]} />
        <Buoc n={3}>
          <Nho>Slide gốc minh họa quy trình giam giữ bắt buộc ở MHC-PMS: tách nhánh [nguy hiểm] sang đồn cảnh sát và [không nguy hiểm] nhập viện.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'mo-hinh-c4',
      ten: 'Mô hình C4 phóng to hệ thống qua bốn mức',
      nguon: 'Mô hình hóa, trang 2 · c4model.com',
      buoc: 4,
      noiDung: <C4Slide />,
    },
    {
      id: 'noi-c4-va-uml',
      ten: 'C4 nối các biểu đồ UML thành một bản đồ bốn mức',
      nguon: 'Bổ sung',
      buoc: 3,
      noiDung: <>
        <p className="mh-gon">C4 kể chuyện kiến trúc từ tổng quát đến chi tiết, còn UML đào sâu từng tương tác và cấu trúc ở từng mức tương ứng.</p>
        <div className="mh-bang">
          <SoSanh cot={['Mức C4', 'Trả lời câu hỏi gì?', 'Khớp với biểu đồ UML nào?']} hang={[
            ['1. Context', 'Ai dùng và nối với hệ thống ngoài nào?', 'Context Model, Use Case mức tổng quan.'],
            ['2. Container', 'Gồm những app, API, CSDL nào chạy riêng?', 'Deployment, Component Diagram mức cao.'],
            { b: 2, o: ['3. Component', 'Trong một app/API có khối nghiệp vụ nào?', 'Component Diagram, Package Diagram.'] },
            { b: 3, o: ['4. Code', 'Các lớp và giao diện trong khối viết ra sao?', 'Class Diagram, Sequence Diagram.'] },
          ]} />
        </div>
        <Buoc n={3}>
          <Nho>Mức 1–2 trao đổi với khách hàng và cả nhóm; mức 3–4 dành cho lập trình viên thiết kế và viết mã.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'hoi-nhanh-1',
      ten: 'Kiểm tra nhanh về C4 và bốn góc nhìn hệ thống',
      nguon: 'Bài 5, trang 5–16',
      noiDung: <>
        <HoiNhanh
          hoi='Trong mô hình C4 mức 2 (Container Diagram) của SCB, phát biểu nào sau đây là ĐÚNG?'
          luaChon={[
            'A. Container bắt buộc phải là các Docker container triển khai trên máy chủ.',
            'B. Web React, API FastAPI và CSDL MariaDB là ba container vì mỗi phần chạy hoặc lưu trữ độc lập.',
            'C. Lớp DonDatSan và KhungGioDat nằm ở mức Container.',
            'D. Khách hàng và Chủ sân là các container bên trong hệ thống.',
          ]}
          dapAn='Đáp án B. Trong C4, "Container" là đơn vị ứng dụng hoặc kho dữ liệu thực thi độc lập (web app, mobile app, API, database), không đồng nghĩa với Docker. Lớp nằm ở mức 4 (Code), còn người dùng nằm ở mức 1 (Context).'
        />
      </>,
    },
    {
      id: 'use-case-thanh-phan',
      ten: 'Biểu đồ Use Case gồm bốn thành phần gom hết phạm vi chức năng',
      nguon: 'Bài 5, trang 18–22',
      thi: thiUseCase,
      buoc: 3,
      noiDung: <>
        <div className="mh-luoi2">
          <div className="mh-o">
            <strong>1. Tác nhân (Actor)</strong>
            Người, hệ thống ngoài (Brevo, ngân hàng) hoặc <Thi>Thời gian (Time)</Thi> như ví dụ PayVAT. Luôn đặt ngoài hộp hệ thống.
          </div>
          <div className="mh-o">
            <strong>2. Use Case (hình bầu dục)</strong>
            Tác vụ trọn vẹn, tên là <Thi>động từ + đối tượng</Thi> (Đặt sân, Đặt cọc, Hủy đơn). Không vẽ nút bấm nhỏ lẻ.
          </div>
          <Buoc n={2}>
            <div className="mh-o mh-buoc">
              <strong>3. Ranh giới hệ thống (Boundary)</strong>
              Hình chữ nhật bao quanh toàn bộ use case, ghi tên hệ thống phía trên.
            </div>
          </Buoc>
          <Buoc n={2}>
            <div className="mh-o mh-buoc">
              <strong>4. Quan hệ (Relationship)</strong>
              Đường liền Actor–Use Case; nét đứt cho include/extend; tam giác rỗng cho kế thừa Actor.
            </div>
          </Buoc>
        </div>
        <Buoc n={3}>
          <Nho>Tác nhân chính (chủ động kích hoạt) đặt bên trái; tác nhân phụ (được hệ thống gọi, như Brevo) đặt bên phải.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'quy-trinh-use-case',
      ten: 'Quy trình bốn bước vẽ Use Case Diagram không sót ý',
      nguon: 'Bài 5, trang 20 · Bổ sung',
      thi: thiUseCase,
      buoc: 4,
      noiDung: <DungUseCaseSCB />,
    },
    {
      id: 'include-extend-ke-thua',
      ten: 'Nhớ chiều mũi tên include, extend và kế thừa Actor',
      nguon: 'Bài 5, trang 19–22 · Bổ sung',
      thi: thiUseCase,
      buoc: 3,
      noiDung: <>
        <SoDo w={920} h={228} ten="Ba quan hệ include, extend và kế thừa trong Use Case" nut={{
          a1: { x: 8, y: 12, w: 212, h: 56, ten: 'Đặt sân và giữ chỗ', loai: 'usecase' },
          b1: { x: 364, y: 12, w: 196, h: 56, ten: 'Xem trước tiền', loai: 'usecase' },
          c1: { x: 584, y: 12, w: 328, h: 56, ten: 'Bắt buộc: đặt sân luôn gọi xem tiền' },
          a2: { x: 8, y: 84, w: 212, h: 56, ten: 'Đặt cọc 30%', loai: 'usecase', b: 2 },
          b2: { x: 364, y: 84, w: 196, h: 56, ten: 'Mở bài ghép đội', loai: 'usecase', b: 2 },
          c2: { x: 584, y: 84, w: 328, h: 56, ten: 'Tùy chọn: ghép đội mở rộng đặt cọc', b: 2 },
          a3: { x: 8, y: 156, w: 212, h: 60, ten: 'Khách hàng / Chủ sân', b: 3 },
          b3: { x: 364, y: 156, w: 196, h: 60, ten: 'Người dùng đã đăng nhập', loai: 'nhan', b: 3 },
          c3: { x: 584, y: 156, w: 328, h: 60, ten: 'Cùng kế thừa; mỗi vai trò thêm quyền riêng', b: 3 },
        }} noi={[
          { tu: 'a1', den: 'b1', kieu: 'phuThuoc', nhan: '<<include>>' },
          { tu: 'b2', den: 'a2', kieu: 'phuThuoc', nhan: '<<extend>>', b: 2 },
          { tu: 'a3', den: 'b3', kieu: 'keThua', b: 3 },
        ]} />
        <Buoc n={3}>
          <Nho>Khách hàng và Chủ sân cùng kế thừa Người dùng đã đăng nhập, mỗi vai trò có thêm chức năng riêng. Mẹo nhớ: <Thi>include</Thi> bắn từ ca chính sang ca bị gọi; <Thi>extend</Thi> bắn từ ca phụ về ca chính.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'loi-hay-mat-diem-uc',
      ten: 'Bốn lỗi kinh điển làm mất điểm khi vẽ Use Case Diagram',
      nguon: 'Bổ sung',
      thi: thiUseCase,
      buoc: 2,
      noiDung: <>
        <div className="mh-luoi2">
          <div className="mh-o mh-loi">
            <strong>1. Vẽ nút bấm thành Use Case</strong>
            Sai: vẽ "Nhập mật khẩu", "Bấm nút Lưu". Đúng: gom thành mục tiêu trọn vẹn như <Thi>Đăng nhập</Thi> hay <Thi>Đặt sân và giữ chỗ</Thi>.
          </div>
          <div className="mh-o mh-loi">
            <strong>2. Ngược chiều mũi tên include / extend</strong>
            Sai: vẽ extend từ ca chính sang ca phụ. Kiểm lại: <Thi>ca phụ --extend--&gt; ca chính</Thi>, <Thi>ca chính --include--&gt; ca bị gọi</Thi>.
          </div>
          <Buoc n={2}>
            <div className="mh-o mh-loi mh-buoc">
              <strong>3. Quên Actor hệ thống ngoài</strong>
              Đề nhắc gửi email (Brevo), Google LLM (đề 25h1), cổng thanh toán hay bản đồ (22h3-b) thì phải vẽ thành actor bên phải.
            </div>
          </Buoc>
          <Buoc n={2}>
            <div className="mh-o mh-loi mh-buoc">
              <strong>4. Quên hộp ranh giới hoặc nhét Actor vào trong</strong>
              Thiếu hình chữ nhật ranh giới là mất điểm cấu trúc. Mọi actor đứng ngoài hộp, chỉ use case nằm bên trong.
            </div>
          </Buoc>
        </div>
        <Buoc n={2}>
          <Nho>Lời giải từng đề ở bài <a href="#/luyen-de">Luyện đề</a>.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'hoi-nhanh-2',
      ten: 'Kiểm tra chiều mũi tên include và extend',
      nguon: 'Bài 5, trang 19–22',
      noiDung: <>
        <HoiNhanh
          hoi='Trong ứng dụng sổ tay điện tử (đề 25h1), khi người dùng "Tạo sổ tay" thì hệ thống LUÔN tự động "Tóm tắt bằng LLM". Còn người dùng CÓ THỂ "Chia sẻ phản hồi đã lưu" khi "Xem lại phản hồi đã lưu". Cặp quan hệ nào vẽ ĐÚNG?'
          luaChon={[
            'A. Tạo sổ tay --<<include>>--> Tóm tắt bằng LLM; Chia sẻ phản hồi đã lưu --<<extend>>--> Xem lại phản hồi đã lưu.',
            'B. Tóm tắt bằng LLM --<<include>>--> Tạo sổ tay; Xem lại phản hồi đã lưu --<<extend>>--> Chia sẻ phản hồi đã lưu.',
            'C. Tạo sổ tay --<<extend>>--> Tóm tắt bằng LLM; Xem lại phản hồi đã lưu --<<include>>--> Chia sẻ phản hồi đã lưu.',
            'D. Nối thẳng bằng đường liền hai chiều là đủ.',
          ]}
          dapAn='Đáp án A. "Tạo sổ tay" luôn cần "Tóm tắt bằng LLM" nên bắn <<include>> sang "Tóm tắt bằng LLM". "Chia sẻ phản hồi đã lưu" là phần mở rộng tùy chọn khi xem lại phản hồi đã lưu nên bắn <<extend>> ngược về "Xem lại phản hồi đã lưu".'
        />
      </>,
    },
    {
      id: 'dac-ta-mau-atm',
      ten: 'Đặc tả Use Case theo mẫu thầy qua ví dụ rút tiền ATM',
      nguon: 'Bài 5, trang 23–26 · Mô hình hóa, trang 4–6',
      thi: thiDacTa,
      buoc: 3,
      noiDung: <>
        <div className="mh-dacta">
          <div className="mh-khung">
            <h3>Đầu mục &amp; Điều kiện (Withdraw Cash)</h3>
            <p><strong>Tên &amp; Mô tả:</strong> Withdraw Cash. Khách rút tiền mặt từ tài khoản qua máy ATM.</p>
            <p><strong>Actors:</strong> Bank Customer, ATM, Bank.</p>
            <p><strong>Tiền điều kiện:</strong> ATM nối mạng ngân hàng; khách có thẻ hợp lệ đang hoạt động.</p>
            <p><strong>Hậu điều kiện:</strong> Thành công: khách nhận tiền mặt, tài khoản bị trừ tương ứng. Thất bại: máy trả thẻ, số dư tài khoản không đổi.</p>
          </div>
          <Buoc n={2}>
            <div className="mh-khung mh-buoc">
              <h3>Luồng chính (Basic Flow)</h3>
              <ol className="mh-ol">
                <li>Khách đưa thẻ vào khe đọc; ATM xác thực thẻ với Bank.</li>
                <li>ATM yêu cầu nhập PIN; khách nhập và Bank xác thực.</li>
                <li>Khách chọn Rút tiền và nhập số tiền muốn rút.</li>
                <li>ATM kiểm tra số dư tài khoản, hạn mức và lượng tiền trong máy.</li>
                <li>Bank trừ tiền; ATM trả thẻ, nhả tiền mặt và in biên lai nếu chọn.</li>
                <li>Khách nhận thẻ và tiền mặt, kết thúc phiên.</li>
              </ol>
              <Buoc n={3}>
                <p className="mh-buoc mh-alt"><strong>Luồng thay thế:</strong> 1a. Thẻ lỗi → báo lỗi, trả thẻ. 2a. Sai PIN → cho thử lại hoặc khóa thẻ. 4a. Thiếu số dư hoặc máy hết tiền → từ chối. 6a. Quên lấy thẻ/tiền → cảnh báo rồi thu hồi.</p>
              </Buoc>
            </div>
          </Buoc>
        </div>
      </>,
    },
    {
      id: 'dac-ta-scb-u014',
      ten: 'Áp mẫu đặc tả sang SCB: U014 "Đặt sân và giữ chỗ"',
      nguon: 'Bài 5, trang 26 · SCB analysis-report U014',
      thi: thiDacTa,
      buoc: 3,
      noiDung: <>
        <div className="mh-dacta">
          <div className="mh-khung">
            <h3>U014: Đặt sân và giữ chỗ</h3>
            <p><strong>Mô tả:</strong> Khách tạo đơn cho một hoặc nhiều khung giờ. Hạn giữ chỗ là thời điểm sớm hơn giữa lúc đặt cộng 10 phút và giờ bắt đầu chơi.</p>
            <p><strong>Actors:</strong> Khách hàng.</p>
            <p><strong>Tiền điều kiện:</strong> Đã đăng nhập; đã chọn ít nhất 1 khung giờ.</p>
            <p><strong>Hậu điều kiện:</strong> Thành công: đơn ở trạng thái Chờ đặt cọc kèm hạn giữ chỗ, chưa trừ ví. Thất bại: không tạo đơn, không giữ giờ, ví không đổi.</p>
          </div>
          <Buoc n={2}>
            <div className="mh-khung mh-buoc">
              <h3>Luồng chính (6 bước)</h3>
              <ol className="mh-ol">
                <li>Khách xem trước tổng tiền rồi bấm đặt sân.</li>
                <li>Hệ thống giải phóng đơn giữ chỗ quá hạn trên khung giờ đó.</li>
                <li>Kiểm tra khung giờ trống, trong giờ mở cửa và chưa qua giờ bắt đầu.</li>
                <li>Tính tiền và đặt hạn giữ chỗ là mốc sớm hơn giữa lúc đặt + 10 phút và giờ bắt đầu chơi.</li>
                <li>Tạo đơn, lưu hệ số và giá tại thời điểm đặt.</li>
                <li>Trả mã đơn, số tiền cọc và hạn giữ chỗ cho khách.</li>
              </ol>
              <Buoc n={3}>
                <p className="mh-buoc mh-alt"><strong>Luồng thay thế:</strong> 3a. Khung giờ đã có đơn → từ chối. 3b. Đã qua giờ bắt đầu → từ chối. 3c. Ngoài giờ mở cửa hoặc sân ngưng hoạt động → từ chối.</p>
              </Buoc>
            </div>
          </Buoc>
        </div>
      </>,
    },
    {
      id: 'duong-ray-luong-re',
      ten: 'Đường ray luồng chính và nhánh rẽ luồng thay thế',
      nguon: 'Bổ sung',
      thi: thiDacTa,
      buoc: 2,
      noiDung: <>
        <p className="mh-gon">Gặp điều kiện bất thường ở bước số mấy của luồng chính thì đánh nhãn <Thi>3a, 3b, 3c</Thi> ngay tại bước đó.</p>
        <DuongRayU014 />
        <Buoc n={2}>
          <Nho>Mỗi nhánh rẽ phải nói rõ hệ thống báo lỗi gì và dừng use case hay quay lại bước trước.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'bai-mau-dac-ta',
      ten: 'Khung viết đặc tả Use Case ăn trọn điểm trong phòng thi',
      tomTat: 'Mẫu 5 mục bắt buộc khi viết đặc tả use case trong đề thi',
      nguon: 'Bài 5, trang 23–26 · Mô hình hóa, trang 4–6',
      thi: thiDacTa,
      buoc: 2,
      noiDung: <>
        <p className="mh-gon">7/8 đề thi bắt viết đặc tả cho một chức năng cụ thể. Giữ đủ 5 mục sau để không mất điểm khung.</p>
        <Buoc n={2}>
          <BaiMau>
            <ol className="mh-ol">
              <li><Thi>Tên, Mô tả ngắn và Actors</Thi>: Ghi đúng tên đề, tóm mục đích 1–2 câu, đủ tác nhân chính và hệ thống ngoài (LLM, ngân hàng).</li>
              <li><Thi>Tiền điều kiện (Preconditions)</Thi>: Trạng thái phải có trước khi chạy (đã đăng nhập, đã liên kết tài khoản, có kết nối mạng).</li>
              <li><Thi>Hậu điều kiện (Postconditions)</Thi>: Tách rõ <Thi>Thành công</Thi> và <Thi>Thất bại</Thi>, nêu trạng thái thực tế của hệ thống sau mỗi kết quả.</li>
              <li><Thi>Luồng chính (Basic Flow)</Thi>: Đánh số 1, 2, 3... theo nhịp "Người dùng làm → Hệ thống kiểm tra và trả kết quả".</li>
              <li><Thi>Luồng thay thế / Ngoại lệ</Thi>: Gắn đúng số bước rẽ (2a, 3a, 4a...) cho các nhánh thay thế phù hợp nghiệp vụ (nhập sai, không đủ điều kiện, hết hạn hoặc hủy).</li>
            </ol>
          </BaiMau>
        </Buoc>
        <Buoc n={2}>
          <Nho>Lời giải từng đề ở bài <a href="#/luyen-de">Luyện đề</a>.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'bieu-do-tuan-tu',
      ten: 'Biểu đồ tuần tự chiếu thứ tự gọi nhau theo trục thời gian',
      nguon: 'Bài 5, trang 27–29',
      buoc: 2,
      noiDung: <>
        <p className="mh-gon">Xếp actor và đối tượng theo hàng ngang, thời gian chạy từ trên xuống dọc theo đường sống (lifeline).</p>
        <BieuDoTuanTuSCB />
        <Buoc n={2}>
          <Nho>Nét liền là thông điệp gọi đi, nét đứt là kết quả trả về, khung <strong>alt</strong> tách nhánh điều kiện (như MHC-PMS xem bệnh án).</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'bieu-do-lop',
      ten: 'Biểu đồ lớp mô tả đối tượng lưu trữ, thuộc tính, thao tác và bội số',
      nguon: 'Bài 5, trang 31–35',
      thi: thiLopErd,
      buoc: 3,
      noiDung: <>
        <p className="mh-gon">Mô hình cấu trúc gồm dạng tĩnh (thiết kế) và động (lúc chạy). Mỗi lớp có 3 ngăn: Tên lớp, Thuộc tính, Thao tác.</p>
        <SoDo w={920} h={168} ten="Các lớp cốt lõi đặt sân SCB và bội số" nut={{
          kh: { x: 8, y: 12, w: 204, h: 144, loai: 'lop', ten: 'KhachHang', thuocTinh: ['- maKhach', '- hoTen'], phuongThuc: ['+ datSan()'] },
          don: { x: 356, y: 12, w: 204, h: 144, loai: 'lop', ten: 'DonDatSan', thuocTinh: ['- maDon', '- trangThai'], phuongThuc: ['+ huyDon()'], b: 2 },
          san: { x: 704, y: 12, w: 208, h: 144, loai: 'lop', ten: 'SanCon', thuocTinh: ['- maSan', '- tenSan'], phuongThuc: ['+ conTrong()'], b: 2 },
        }} noi={[
          { tu: 'kh', den: 'don', kieu: 'lienKet', soTu: '1', soDen: '0..*', nhan: 'đặt', b: 2 },
          { tu: 'don', den: 'san', kieu: 'lienKet', soTu: '0..*', soDen: '1', nhan: 'thuộc', b: 2 },
        ]} />
        <Buoc n={3}>
          <Nho>Mẹo tìm lớp: <Thi>gạch chân danh từ cần lưu dữ liệu</Thi> (Khách, Phòng, Đơn, Hóa đơn). Đọc bội số đủ 2 chiều: 1 khách đặt 0..* đơn.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'quan-he-lop',
      ten: 'Phân biệt Kế thừa, Kết tập và Hợp thành trong biểu đồ lớp',
      nguon: 'Bài 5, trang 36–40',
      thi: thiLopErd,
      buoc: 3,
      noiDung: <>
        <SoDo w={920} h={220} ten="Kế thừa, kết tập và hợp thành ở SCB" nut={{
          qt: { x: 16, y: 8, w: 256, h: 56, ten: 'QuyTacGia (Kế thừa)', loai: 'nhan' },
          cd: { x: 16, y: 148, w: 124, h: 64, ten: 'GioCaoDiem' },
          nl: { x: 152, y: 148, w: 120, h: 64, ten: 'NgayLe' },
          cs: { x: 344, y: 8, w: 232, h: 56, ten: 'CoSo (Kết tập)', b: 2 },
          dv: { x: 344, y: 148, w: 232, h: 64, ten: 'DichVu (độc lập)', b: 2 },
          don: { x: 656, y: 8, w: 248, h: 56, ten: 'DonDatSan (Hợp thành)', b: 3 },
          kg: { x: 656, y: 148, w: 248, h: 64, ten: 'KhungGioDat (hủy theo)', b: 3 },
        }} noi={[
          { tu: 'cd', den: 'qt', kieu: 'keThua' },
          { tu: 'nl', den: 'qt', kieu: 'keThua' },
          { tu: 'cs', den: 'dv', kieu: 'ketTap', soTu: '1', soDen: '0..*', b: 2 },
          { tu: 'don', den: 'kg', kieu: 'hopThanh', soTu: '1', soDen: '1..*', b: 3 },
        ]} />
        <Buoc n={3}>
          <Nho><Thi>Kế thừa (Generalization)</Thi>: con hưởng thuộc tính, thao tác của cha (Hospital doctor → Doctor, tam giác rỗng hướng về lớp cha Doctor). <Thi>Kết tập (Aggregation)</Thi>: thoi rỗng, tách ra vẫn sống. <Thi>Hợp thành (Composition)</Thi>: thoi đặc, xóa cha mất con.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'class-va-erd',
      ten: 'Phân biệt Class Diagram và ERD để vẽ đúng loại đề hỏi',
      nguon: 'SCB design-report mục 2 · Bổ sung',
      thi: thiLopErd,
      buoc: 3,
      noiDung: <>
        <p className="mh-gon">Đề 23h1/II.2a cho chọn ERD hoặc Class Diagram; đề 22h3-b/2b bắt vẽ Class Diagram. Không trộn ký hiệu hai loại.</p>
        <div className="mh-bang">
          <SoSanh cot={['Tiêu chí', 'Class Diagram (UML)', 'ERD (Thực thể và Kết hợp)']} hang={[
            ['Mục đích', 'Mô hình đối tượng và hành vi hướng đối tượng.', 'Thiết kế bảng dữ liệu cho CSDL quan hệ.'],
            ['Một hộp gồm', <Thi>Tên lớp, thuộc tính và phương thức.</Thi>, <>Tên thực thể và thuộc tính; <Thi>không có phương thức</Thi>.</>],
            { b: 2, o: ['Khóa & quan hệ N-N', 'Ít ghi khóa ngoại; có kế thừa, kết tập, hợp thành.', 'Ghi rõ PK, FK; quan hệ N-N tách bảng trung gian (booking_slots).'] },
            { b: 3, o: ['Bội số', 'Ghi hai đầu: 1, 0..1, 1..*, 0..*.', 'Chân quạ (crow foot) hoặc 1-1, 1-N, N-N.'] },
          ]} />
        </div>
        <Buoc n={3}>
          <Nho>Lời giải từng đề ở bài <a href="#/luyen-de">Luyện đề</a>.</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'hoi-nhanh-3',
      ten: 'Kiểm tra nhanh quan hệ lớp và phân biệt Class Diagram với ERD',
      nguon: 'Bài 5, trang 32–40',
      noiDung: <>
        <HoiNhanh
          hoi='Trong hệ thống đặt phòng khách sạn (đề 22h3-b), một Đơn đặt phòng gồm nhiều Chi tiết phòng đặt; nếu xóa Đơn đặt phòng thì các Chi tiết phòng đặt không còn ý nghĩa và bị xóa theo. Quan hệ này nên vẽ bằng ký hiệu nào trong Class Diagram?'
          luaChon={[
            'A. Kế thừa (mũi tên tam giác rỗng).',
            'B. Hợp thành / Composition (hình thoi đặc đặt ở phía Đơn đặt phòng).',
            'C. Kết tập / Aggregation (hình thoi rỗng đặt ở phía Chi tiết phòng đặt).',
            'D. Đường nét đứt <<include>>.',
          ]}
          dapAn='Đáp án B. Khi vòng đời phần tử con phụ thuộc hoàn toàn vào tổng thể (xóa cha là xóa con), ta dùng Hợp thành (Composition) với hình thoi đặc gắn vào phía lớp tổng thể (Đơn đặt phòng).'
        />
      </>,
    },
    {
      id: 'hanh-vi-du-lieu-su-kien',
      ten: 'Mô hình hành vi gồm hai hướng: xử lý theo dòng dữ liệu và phản hồi theo sự kiện',
      nguon: 'Bài 5, trang 42–46 · Mô hình hóa, trang 2',
      buoc: 3,
      noiDung: <>
        <p>Mô hình hành vi (behavioral model) mô tả điều gì xảy ra khi hệ thống đang chạy và nhận tác động (stimuli) từ bên ngoài. Có hai loại tác động chính tương ứng với hai kiểu mô hình.</p>
        <div className="mh-hai">
          <div className="mh-o">
            <strong>Hướng dữ liệu (Data-driven)</strong>
            Thường dùng cho hệ thống doanh nghiệp xử lý chuỗi dữ liệu đầu vào thành đầu ra (end-to-end), dùng Activity Diagram hoặc DFD (Data Flow Diagram).
          </div>
          <Buoc n={2}>
            <div className="mh-o mh-buoc">
              <strong>Hướng sự kiện (Event-driven)</strong>
              Thường dùng cho hệ thống thời gian thực có tập hữu hạn trạng thái; một sự kiện (như nhấc ống nghe điện thoại hay mở cửa lò) sẽ kéo hệ thống chuyển trạng thái.
            </div>
          </Buoc>
        </div>
        <Buoc n={3}>
          <SoDo w={920} h={132} ten="Mô hình hướng dữ liệu của máy bơm insulin" nut={{
            cb: { x: 16, y: 24, w: 184, h: 80, ten: 'Đọc cảm biến', phu: 'Dữ liệu đường huyết' },
            td: { x: 248, y: 24, w: 184, h: 80, ten: 'Tính mức đường', phu: 'Mức đường hiện tại' },
            tl: { x: 480, y: 24, w: 196, h: 80, ten: 'Tính liều insulin', loai: 'nhan', phu: 'Lượng cần bơm' },
            dk: { x: 724, y: 24, w: 180, h: 80, ten: 'Điều khiển bơm', phu: 'Lệnh bơm insulin' },
          }} noi={[
            { tu: 'cb', den: 'td', chay: true },
            { tu: 'td', den: 'tl', chay: true },
            { tu: 'tl', den: 'dk', chay: true },
          ]} />
        </Buoc>
      </>,
    },
    {
      id: 'bieu-do-trang-thai',
      ten: 'Biểu đồ trạng thái theo dõi phản ứng của hệ thống qua từng sự kiện',
      nguon: 'Bài 5, trang 47–51 · SCB QĐ7',
      buoc: 3,
      noiDung: <>
        <p className="mh-gon">Ghi <strong>do</strong> và <strong>exit</strong> trong trạng thái. Trên cung chuyển ghi sự kiện, điều kiện gác và hành động chuyển nếu có.</p>
        <SoDo w={920} h={228} ten="Vòng đời trạng thái của một Đơn đặt sân SCB" nut={{
          st: { x: 8, y: 40, w: 24, h: 24, loai: 'batdau' },
          cho: { x: 56, y: 12, w: 196, h: 80, ten: 'Chờ đặt cọc', phu: 'do: giữ chỗ đến hạn' },
          coc: { x: 376, y: 16, w: 176, h: 72, ten: 'Đã đặt cọc', loai: 'nhan', phu: 'Khóa khung giờ', b: 2 },
          xong: { x: 688, y: 16, w: 156, h: 72, ten: 'Hoàn tất', phu: 'Kết toán ví', b: 2 },
          huy: { x: 376, y: 152, w: 176, h: 68, ten: 'Đã hủy', phu: 'Nhả khung giờ', b: 3 },
          en: { x: 880, y: 100, w: 28, h: 28, loai: 'ketthuc', b: 3 },
        }} noi={[
          { tu: 'st', den: 'cho' },
          { tu: 'cho', den: 'coc', nhan: 'Đặt cọc 30%', chay: true, b: 2 },
          { tu: 'coc', den: 'xong', nhan: 'Xác nhận xong', chay: true, b: 2 },
          { tu: 'cho', den: 'huy', tuCanh: 'duoi', denCanh: 'trai', nhan: 'Quá hạn', b: 3 },
          { tu: 'coc', den: 'huy', tuCanh: 'duoi', denCanh: 'tren', nhan: 'Khách hủy', b: 3 },
          { tu: 'xong', den: 'en', b: 3 },
          { tu: 'huy', den: 'en', b: 3 },
        ]} />
        <Buoc n={3}>
          <Nho>Slide gốc minh họa lò vi ba: Waiting, Half/Full power, Set time, Disabled (mở cửa), Enabled (đóng cửa), Operation (bíp 5 giây).</Nho>
        </Buoc>
      </>,
    },
    {
      id: 'activity-va-state',
      ten: 'Đừng nhầm Activity Diagram với State Machine Diagram',
      nguon: 'Mô hình hóa, trang 7 · Bổ sung',
      buoc: 2,
      noiDung: <>
        <p className="mh-gon">Phân biệt bằng câu hỏi: bạn đang vẽ <strong>quy trình làm việc</strong> hay <strong>phản ứng với sự kiện và trạng thái</strong>?</p>
        <div className="mh-bang">
          <SoSanh cot={['Điểm so sánh', 'Activity Diagram', 'State Machine Diagram']} hang={[
            ['Trọng tâm', 'Chuỗi hành động trong quy trình (qua nhiều vai trò).', 'Cách một đối tượng hoặc cả hệ thống phản ứng với sự kiện bên trong và bên ngoài.'],
            ['Đẩy đi tiếp', 'Xong hành động trước thì sang bước sau.', 'Đứng yên ở trạng thái hiện tại đến khi có sự kiện kích hoạt.'],
            { b: 2, o: ['Ví dụ SCB', 'Chọn giờ → kiểm trống → giữ chỗ → cọc.', 'Đơn đặt sân: Chờ cọc → Đã cọc → Hoàn tất / Hủy.'] },
            { b: 2, o: ['Ví dụ đề 26h1', 'Quy trình tiếp nhận và xác minh khiếu nại.', 'Hồ sơ: Chờ xử lí → Đã tiếp nhận → Đang xác minh → Hoàn tất.'] },
          ]} />
        </div>
      </>,
    },
    {
      id: 'hoi-nhanh-4',
      ten: 'Chọn đúng biểu đồ UML cho từng câu hỏi thực tế',
      nguon: 'Bài 5, trang 8–51',
      noiDung: <>
        <HoiNhanh
          hoi='Đề 26h1 mô tả hồ sơ khiếu nại đi qua 4 trạng thái: Chờ xử lí, Đã tiếp nhận, Đang xác minh, Hoàn tất. Nếu muốn mô hình hóa rõ các sự kiện làm hồ sơ chuyển giữa 4 trạng thái này, bạn chọn biểu đồ nào?'
          luaChon={[
            'A. Use Case Diagram.',
            'B. Class Diagram.',
            'C. State Machine Diagram (Biểu đồ trạng thái).',
            'D. C4 Context Diagram.',
          ]}
          dapAn='Đáp án C. Khi cần biểu diễn vòng đời trạng thái của một đối tượng và các sự kiện kích hoạt chuyển đổi giữa chúng, State Machine Diagram là công cụ đúng nhất.'
        />
      </>,
    },
    {
      id: 'tong-ket-mo-hinh',
      ten: 'Bản đồ nhớ nhanh Bài 5 và ba phần ăn điểm nhất phòng thi',
      nguon: 'Bài 5, trang 1–53 · Mô hình hóa, trang 1–7',
      noiDung: <>
        <div className="mh-luoi2">
          <div className="mh-o">
            <strong>1. Use Case Diagram (7/8 đề)</strong>
            Trình tự: chốt ranh giới, tìm tác nhân, xác định và đặc tả use case, dựng kịch bản rồi nối các quan hệ. Tránh vẽ nút bấm và ngược mũi tên.
          </div>
          <div className="mh-o">
            <strong>2. Đặc tả Use Case (7/8 đề)</strong>
            Đủ 5 mục: Tên/Mô tả/Actors, Tiền điều kiện, Hậu điều kiện (Thành công + Thất bại), Luồng chính đánh số, Luồng thay thế rẽ đúng bước.
          </div>
          <div className="mh-o">
            <strong>3. Class Diagram &amp; ERD (2/8 đề)</strong>
            Gạch danh từ tìm lớp; ghi bội số 2 đầu; phân biệt Kế thừa (tam giác rỗng), Kết tập (thoi rỗng), Hợp thành (thoi đặc). ERD không có phương thức.
          </div>
          <div className="mh-o">
            <strong>4. Toàn cảnh UML, C4 và bài tập</strong>
            5 biểu đồ UML + 4 mức C4 (Container C4 không phải Docker). Bài tập cuối bài: vẽ sơ đồ use case của đồ án, đặc tả hai use case quan trọng nhất rồi vẽ biểu đồ tuần tự cho từng use case.
          </div>
        </div>
        <Nho>Sang Bài 6, bạn phóng to mức Container và Component để chọn kiến trúc phần mềm.</Nho>
      </>,
    },
  ],
}
