import { Buoc, Nho, ViDu, Thi, SoSanh, HoiNhanh, BaiMau } from '../../khung'
import {
  MoBaiSCB, SoDoMVC, VongLapUI, CayTacVu,
  CapThanThienNhatQuan,
  CapItBatNgo,
  CapKhoiPhucPhongLoi,
  CapHuongDanDaDang,
  FormTimSanWeb,
  BieuDienSoVaTuongTu,
  ChuThichMauSCB,
  VietLaiThongBaoLoi,
  WireframeTungBuoc,
  WireframeDanhSo,
  PhacThaoNgheNhac,
} from './hinh'

const deSwap = '22h3-a/II.3'
const deNhanTien = '23h2/II.2'
const deNganHang = '24h1/II.2a'
const deYeuThich = '25h1-tn/II.1'
const deKhieuNai = '26h1/II.4b'

export default {
  id: 'giao-dien',
  so: 8,
  ten: 'Giao diện người dùng',
  tomTat: 'Thiết kế màn hình dễ hiểu, ít lỗi và luyện cách vẽ wireframe kèm đặc tả trong phòng thi.',
  slides: [
    {
      id: 'mo-bai',
      ten: 'Vì sao hai giờ sân giá 100K lại hết 260.000đ?',
      nguon: 'Bài 8, trang 1–8 · Ảnh SCB d09, d10',
      buoc: 3,
      noiDung: (
        <div className="gd-mo-bai">
          <div>
            <p>Các ô trống trên SCB ghi 100K. Khách chọn hai giờ, thanh tổng đã báo 260.000đ. Đến trang xác nhận, khách mới biết mỗi giờ cao điểm tính bằng 1,3 lần giá thường.</p>
            <Buoc n={2}>
              <p>Giao diện người dùng (User Interface, UI) là phần khách trực tiếp nhìn và thao tác. Người dùng thường đánh giá cả phần mềm qua giao diện hơn là chức năng phía sau.</p>
            </Buoc>
            <Buoc n={3}>
              <Nho>Giao diện kém khiến người dùng không truy cập được chức năng và dễ bấm nhầm gây lỗi.</Nho>
            </Buoc>
          </div>
          <MoBaiSCB />
        </div>
      ),
    },
    {
      id: 'nhan-to-con-nguoi',
      ten: 'Thiết kế giao diện phải nương theo giới hạn của con người',
      nguon: 'Bài 8, trang 9',
      buoc: 3,
      noiDung: (
        <>
          <p>Trước khi vẽ màn hình, Đăng cần nhớ rằng người dùng không phải là lập trình viên làm ra hệ thống. Bốn đặc điểm tự nhiên của con người ảnh hưởng trực tiếp tới mọi thiết kế UI.</p>
          <div className="gd-luoi-4">
            <div className="gd-the">
              <strong><span className="gd-the-so">1</span>Trí nhớ ngắn hạn có hạn</strong>
              <p>Con người chỉ nhớ tốt khoảng 7 mục thông tin cùng lúc. Đừng bắt khách đặt sân nhớ giá ở trang trước để tự cộng ở trang sau.</p>
            </div>
            <div className="gd-the">
              <strong><span className="gd-the-so">2</span>Ai cũng có thể nhầm lẫn</strong>
              <p>Tạo ra lỗi là chuyện thường tình. Hệ thống cần chặn lỗi sớm và cho phép quay lại khi người dùng bấm nhầm.</p>
            </div>
            <Buoc n={2}>
              <div className="gd-the">
                <strong><span className="gd-the-so">3</span>Năng lực mỗi người khác nhau</strong>
                <p>Chủ sân lớn tuổi thao tác chậm hơn sinh viên. Người thiết kế không được lấy khả năng của chính mình làm chuẩn.</p>
              </div>
            </Buoc>
            <Buoc n={3}>
              <div className="gd-the">
                <strong><span className="gd-the-so">4</span>Sở thích tương tác khác nhau</strong>
                <p>Có người thích bấm trực tiếp trên bản đồ hay lưới giờ, người khác lại quen gõ tên sân vào ô tìm kiếm.</p>
              </div>
            </Buoc>
          </div>
        </>
      ),
    },
    {
      id: 'sau-nguyen-tac',
      ten: 'Sáu nguyên tắc nền tảng giúp giao diện dễ dùng ngay lần đầu',
      nguon: 'Bài 8, trang 10–11',
      thi: [deNganHang, deYeuThich],
      buoc: 2,
      noiDung: (
        <>
          <p>Để đáp ứng nhu cầu, kinh nghiệm và giới hạn của người dùng, thiết kế UI bám theo sáu nguyên tắc sau. Không nhất thiết mọi màn hình đều áp dụng cả sáu, nhưng vào phòng thi bạn cần thuộc tên và ý từng nguyên tắc để lý giải bản vẽ.</p>
          <div className="gd-luoi-6">
            <div className="gd-the">
              <strong><Thi>Thân thiện</Thi></strong>
              <p>User familiarity: dùng từ ngữ và khái niệm quen thuộc với công việc của người dùng.</p>
            </div>
            <div className="gd-the">
              <strong><Thi>Nhất quán</Thi></strong>
              <p>Consistency: thao tác giống nhau có giao diện, vị trí nút và cách phản hồi giống nhau.</p>
            </div>
            <div className="gd-the">
              <strong><Thi>Ít bất ngờ</Thi></strong>
              <p>Minimal surprise: kết quả của nút bấm đúng như những gì người dùng dự đoán trước.</p>
            </div>
            <Buoc n={2}>
              <div className="gd-the">
                <strong><Thi>Có thể khôi phục</Thi></strong>
                <p>Khôi phục (Recoverability) giúp người dùng trở về trạng thái trước khi mắc lỗi, chẳng hạn bằng nút Hoàn tác.</p>
              </div>
              <div className="gd-the">
                <strong><Thi>Hướng dẫn người dùng</Thi></strong>
                <p>User guidance: có gợi ý, chú thích hoặc thanh tiến trình khi người dùng cần trợ giúp.</p>
              </div>
              <div className="gd-the">
                <strong><Thi>Đa dạng người dùng</Thi></strong>
                <p>User diversity: hỗ trợ nhiều cách thao tác cho cả người mới lẫn người dùng thành thạo.</p>
              </div>
            </Buoc>
          </div>
        </>
      ),
    },
    {
      id: 'nguyen-tac-than-thien',
      ten: 'Tên mục nên dùng từ quen thuộc và nhất quán',
      nguon: 'Bài 8, trang 11 · Ảnh SCB d15',
      buoc: 2,
      noiDung: (
        <>
          <p>Trang quản trị SCB có mục “Health check” bên cạnh “Cấp tiền vào ví” và “Danh mục ngày lễ”. Người quản trị muốn biết hệ thống có đang hoạt động bình thường không. Họ sẽ tìm ở đâu?</p>
          <CapThanThienNhatQuan />
        </>
      ),
    },
    {
      id: 'nguyen-tac-it-bat-ngo',
      ten: 'Khách cần thấy giá cao điểm ngay khi chọn giờ',
      nguon: 'Bài 8, trang 11 · Ảnh SCB d09, d10',
      buoc: 2,
      noiDung: (
        <>
          <p>Các ô trống ghi 100K nên khách nhẩm hai giờ hết 200.000đ. Thanh tổng đã báo 260.000đ trước khi khách bấm Tiếp tục. Phải sang trang xác nhận, khách mới thấy hệ số cao điểm 1,3.</p>
          <CapItBatNgo />
        </>
      ),
    },
    {
      id: 'nguyen-tac-khoi-phuc',
      ten: 'Hỏi lại giúp phòng lỗi, hoàn tác giúp khôi phục',
      nguon: 'Bài 8, trang 11 · Ảnh SCB d11, d13',
      buoc: 2,
      noiDung: (
        <>
          <p>SCB hỏi lại trước khi hủy để khách kịp giữ đơn. Đó là phòng lỗi. Khôi phục giúp người dùng trở về trạng thái bình thường sau khi mắc lỗi. Chẳng hạn, nhóm có thể thêm nút Hoàn tác để chủ sân lấy lại quy tắc giá vừa xóa nhầm.</p>
          <CapKhoiPhucPhongLoi />
        </>
      ),
    },
    {
      id: 'nguyen-tac-huong-dan',
      ten: 'Thanh tiến trình cho khách biết còn mấy bước để đặt sân',
      nguon: 'Bài 8, trang 11 · Ảnh SCB d09, d10',
      buoc: 2,
      noiDung: (
        <>
          <p>Khách đang ở bước 1/3 là Xác nhận, tiếp theo là Đặt cọc và Xong. Người mới có thể tra chú thích màu trên lưới giờ. Người đã quen chỉ cần nhìn số tiền cọc và số dư trước khi bấm.</p>
          <CapHuongDanDaDang />
        </>
      ),
    },
    {
      id: 'hoi-nhanh-nguyen-tac',
      ten: 'Kiểm tra nhanh: nhận diện nguyên tắc thiết kế UI',
      nguon: 'Bài 8, trang 11',
      buoc: 1,
      noiDung: (
        <>
          <p>Trên SCB, các ô trống ghi 100K. Ngay khi khách chọn hai giờ, thanh tổng báo 260.000đ. Mãi đến trang xác nhận, khách mới thấy hệ số giờ cao điểm là 1,3.</p>
          <HoiNhanh
            hoi="Tình huống trên vi phạm rõ nhất nguyên tắc nào?"
            luaChon={['Đa dạng người dùng', 'Ít bất ngờ và nhất quán', 'Có thể khôi phục']}
            dapAn="Ít bất ngờ (Minimal surprise) và nhất quán (Consistency). Khách dựa vào giá trên lưới để nhẩm tiền. Nếu mỗi ô cao điểm ghi 130K thì hai giờ vừa đúng 260.000đ."
          />
          <ViDu ten="Mẹo làm bài thi">
            Khi giải thích thiết kế, bạn luôn gắn tên nguyên tắc với một chi tiết cụ thể trên màn hình, đừng chỉ chép tên nguyên tắc chung chung.
          </ViDu>
        </>
      ),
    },
    {
      id: 'kieu-tuong-tac',
      ten: 'Chọn kiểu tương tác phù hợp với người dùng và tác vụ',
      nguon: 'Bài 8, trang 12–14',
      buoc: 3,
      noiDung: (
        <>
          <p>Thiết kế hệ thống tương tác giải hai câu hỏi: người dùng nhập thông tin bằng cách nào, và hệ thống trình bày kết quả ra sao. Năm kiểu tương tác (interaction styles) gồm:</p>
          <div className="gd-bang-gon">
            <SoSanh
              cot={['Kiểu tương tác', 'Ưu điểm', 'Nhược điểm', 'Ví dụ']}
              hang={[
                ['Thao tác trực tiếp (Direct manipulation)', 'Nhanh, trực quan, dễ học.', 'Khó cài đặt.', 'Game, CAD, kéo bản đồ.'],
                ['Chọn menu (Menu selection)', 'Tránh lỗi nhập, ít phải gõ.', 'Chậm với người rành; rối khi nhiều mục.', 'Phần mềm thông dụng.'],
                { b: 2, o: ['Điền vào form (Form fill-in)', 'Nhập đơn giản, dễ kiểm tra.', 'Tốn chỗ; bất tiện nếu dữ liệu không khớp ô.', 'Khai thuế, đặt sân.'] },
                { b: 3, o: ['Ngôn ngữ lệnh (Command language)', 'Mạnh và linh hoạt.', 'Khó học, xử lý lỗi kém.', 'Hệ điều hành, Git CLI.'] },
                { b: 3, o: ['Ngôn ngữ tự nhiên (Natural language)', 'Người thường dùng được, dễ mở rộng.', 'Gõ nhiều; máy hiểu chưa tin cậy.', 'Hệ thống truy vấn thông tin.'] },
              ]}
            />
          </div>
        </>
      ),
    },
    {
      id: 'giao-dien-web',
      ten: 'Một màn hình web thường kết hợp nhiều kiểu tương tác',
      nguon: 'Bài 8, trang 15–17',
      buoc: 2,
      noiDung: (
        <>
          <p>Ít ứng dụng chỉ dùng đúng một kiểu tương tác. Giống form tìm kiếm của hệ thống thư viện LIBSYS trong slide gốc, trang tìm sân SCB ghép nhiều kiểu điều khiển trên cùng một màn hình.</p>
          <FormTimSanWeb />
          <Buoc n={2}>
            <Nho>Giao diện dựa trên web chủ yếu dùng web form gồm ô nhập chữ, danh sách chọn (menu), nút radio và hộp chọn (checkbox), kết hợp thao tác trực tiếp khi cần như kéo bản đồ.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'bieu-dien-mvc',
      ten: 'Mô hình MVC tách dữ liệu khỏi cách hiển thị để hỗ trợ nhiều góc nhìn',
      nguon: 'Bài 8, trang 18–19',
      buoc: 3,
      noiDung: (
        <>
          <p>Cùng một dữ liệu lịch sân, hệ thống có thể hiện trực tiếp dạng chữ hoặc đổi sang lưới giờ đồ họa. Mô hình MVC (Model–View–Controller) tách dữ liệu khỏi giao diện để hỗ trợ nhiều góc nhìn.</p>
          <div className="gd-sodo-gon">
            <SoDoMVC />
          </div>
          <Buoc n={3}>
            <Nho>Khi khách cọc xong, Model đổi trạng thái khung giờ thành Đã cọc; cả View lưới giờ của khách lẫn View lịch ngày của chủ sân đều tự cập nhật.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'tinh-dong-so-tuong-tu',
      ten: 'Khi nào cần đọc con số, khi nào cần nhìn mức độ?',
      nguon: 'Bài 8, trang 20–24',
      buoc: 2,
      noiDung: (
        <>
          <p>Địa chỉ sân giữ nguyên trong phiên nên là thông tin tĩnh. Đồng hồ giữ chỗ đếm ngược từ 10 phút là thông tin động. Khi sắp hết giờ, khách cần xác nhận đặt cọc.</p>
          <BieuDienSoVaTuongTu />
          <Buoc n={2}>
            <Nho>Dữ liệu là chữ hay số? Người dùng cần giá trị chính xác hay cần so sánh? Dữ liệu đổi nhanh đến đâu, có cần báo ngay không? Khi thấy thay đổi, họ phải làm gì? Họ có cần thao tác trực tiếp trên hình không?</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'mau-sac',
      ten: 'Màu sắc làm nổi bật thông tin nhưng không được là tín hiệu duy nhất',
      nguon: 'Bài 8, trang 25–27 · Ảnh SCB d09',
      buoc: 2,
      noiDung: (
        <>
          <p>Màu sắc giúp người dùng tách cấu trúc thông tin phức tạp. Hai lỗi hay gặp nhất là chỉ dùng màu để diễn đạt ý nghĩa (người mù màu không phân biệt được) và lạm dụng quá nhiều màu gây rối mắt.</p>
          <ChuThichMauSCB />
          <Buoc n={2}>
            <ViDu ten="Năm chỉ dẫn dùng màu">
              Hạn chế số lượng màu; dùng đổi màu để báo đổi trạng thái; dùng màu hỗ trợ tác vụ chính; dùng nhất quán trên toàn hệ thống; cẩn thận khi ghép các cặp màu chói hoặc khó đọc.
            </ViDu>
          </Buoc>
        </>
      ),
    },
    {
      id: 'thong-bao-loi',
      ten: 'Thông báo lỗi phải lịch sự, đúng ngữ cảnh và chỉ cách sửa',
      nguon: 'Bài 8, trang 28–30',
      buoc: 2,
      noiDung: (
        <>
          <p>Thông báo khó hiểu dễ khiến khách bỏ cuộc. Hãy nêu đúng ngữ cảnh và dùng từ phù hợp với kỹ năng của khách. Tùy kinh nghiệm, họ có thể chọn bản ngắn hoặc hướng dẫn chi tiết. Phong cách viết cần phù hợp với văn hóa người đọc. Hãy dùng câu chủ động, tránh trách móc hoặc pha trò.</p>
          <VietLaiThongBaoLoi />
        </>
      ),
    },
    {
      id: 'hoi-nhanh-bieu-dien',
      ten: 'Kiểm tra nhanh: màu sắc và thông báo lỗi',
      nguon: 'Bài 8, trang 25–30',
      buoc: 1,
      noiDung: (
        <>
          <p>Giả sử màn hình đặt sân chỉ tô ô trống màu xanh lá, ô đã cọc màu đỏ, không ghi thêm chữ hay biểu tượng nào bên trong.</p>
          <HoiNhanh
            hoi="Cách thiết kế này mắc lỗi nào khi sử dụng màu sắc?"
            luaChon={['Lạm dụng quá nhiều màu', 'Dùng màu làm cách duy nhất diễn đạt ý nghĩa', 'Thiếu biểu diễn tương tự']}
            dapAn="Dùng màu làm cách duy nhất diễn đạt ý nghĩa. Người bị mù màu đỏ–xanh sẽ không biết ô nào đặt được. Cần ghi thêm chữ (Trống / Đã cọc) hoặc biểu tượng đi kèm."
          />
        </>
      ),
    },
    {
      id: 'quy-trinh-ui',
      ten: 'Thiết kế UI là vòng lặp ba bước cùng người dùng',
      nguon: 'Bài 8, trang 31–33',
      buoc: 3,
      noiDung: (
        <>
          <p>Nhóm tìm hiểu công việc của người dùng, dựng bản mẫu (prototype) rồi mời họ thử. Bản giấy dễ sửa. Khi đã rõ các bước, nhóm làm bản mẫu cho phép bấm chuyển màn hình.</p>
          <div className="gd-sodo-gon">
            <VongLapUI />
          </div>
          <Buoc n={3}>
            <Nho>Nếu người dùng còn gặp khó khăn, nhóm sửa bản mẫu hoặc phân tích lại nhu cầu rồi thử tiếp.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'phan-tich-kich-ban',
      ten: 'Kịch bản sử dụng giúp chuyển câu chuyện đời thường thành yêu cầu UI',
      nguon: 'Bài 8, trang 35–37',
      buoc: 2,
      noiDung: (
        <>
          <p>Muốn vẽ đúng màn hình, người thiết kế và người dùng cần một tài liệu chung dễ hiểu. Kịch bản tương tác (user scenario) kể lại từng bước một người cụ thể hoàn thành công việc của họ.</p>
          <ViDu ten="Kịch bản Jane ở thư viện (slide gốc)">
            Jane là sinh viên cần tìm ảnh chi tiết kiến trúc Ấn Độ nhưng thư viện trường không có. Cô hỏi thủ thư để gợi ý từ khóa, chọn các thư viện ở New Delhi và London, tìm tài liệu rồi đặt bản sao gửi về.
          </ViDu>
          <Buoc n={2}>
            <Nho>Thư viện cần gợi ý từ khóa, cho Jane chọn bộ sưu tập, thực hiện tìm kiếm và yêu cầu bản sao tài liệu tìm được. Tương tự, khách rủ bạn đá bóng tối thứ Tư cần lọc sân trống theo giờ và chia sẻ lịch.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'ky-thuat-phan-tich',
      ten: 'Quan sát tại chỗ giúp phát hiện thói quen khó kể lại',
      nguon: 'Bài 8, trang 38–43',
      buoc: 3,
      noiDung: (
        <>
          <p>Nhóm có thể chia tác vụ thành các bước theo cây phân cấp (HTA), phỏng vấn nhóm hoặc đặt câu hỏi mở. Với ethnography, người phân tích đến nơi làm việc, quan sát và hỏi người dùng về việc họ đang làm mà không theo kịch bản cố định.</p>
          <div className="gd-sodo-gon">
            <CayTacVu />
          </div>
          <Buoc n={3}>
            <ViDu ten="Bài học ethnography ở trạm không lưu">
              Quan sát cho thấy vai trò của đồng nghiệp và ảnh hưởng của cách tổ chức công việc. Nhân viên nhìn giá băng giấy của bàn bên để đoán lượng máy bay sắp vào vùng mình phụ trách. Vì vậy, nhóm bỏ thanh cuộn để tránh khuất máy bay và báo sớm lưu lượng vùng giáp ranh.
            </ViDu>
          </Buoc>
        </>
      ),
    },
    {
      id: 'prototype-ui',
      ten: 'Làm prototype từ giấy lên bản bấm được để thử sớm với người dùng',
      nguon: 'Bài 8, trang 44–47',
      buoc: 2,
      noiDung: (
        <>
          <p>Không cho người dùng bấm thử thì rất khó đánh giá tính sử dụng của giao diện. Xây dựng bản mẫu (UI prototyping) thường đi qua hai giai đoạn: phác thảo trên giấy bằng storyboard (chuỗi màn hình nối tiếp theo kịch bản) để lấy góp ý nhanh, rồi mới nâng lên bản tự động hóa.</p>
          <div className="gd-luoi-4" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div className="gd-the">
              <strong><span className="gd-the-so">1</span>Dựa vào kịch bản</strong>
              <p>Tạo sẵn chuỗi màn hình tĩnh nối nhau; bấm vào nút sẽ nhảy sang màn hình kế tiếp (như công cụ thiết kế tương tác).</p>
            </div>
            <Buoc n={2}>
              <div className="gd-the">
                <strong><span className="gd-the-so">2</span>Lập trình trực quan</strong>
                <p>Kéo thả thành phần bằng ngôn ngữ hoặc bộ công cụ dựng giao diện nhanh để thử bố cục thật.</p>
              </div>
              <div className="gd-the">
                <strong><span className="gd-the-so">3</span>Dựa vào internet</strong>
                <p>Dựng trực tiếp trên trình duyệt web bằng HTML, CSS và script để gửi link cho người dùng thử từ xa.</p>
              </div>
            </Buoc>
          </div>
        </>
      ),
    },
    {
      id: 'danh-gia-usability',
      ten: 'Đánh giá giao diện bắt đầu từ việc người dùng cần làm được',
      nguon: 'Bài 8, trang 48–51',
      buoc: 3,
      noiDung: (
        <>
          <p>Nhóm nên đối chiếu giao diện với đặc tả tính sử dụng (usability), tức tiêu chí đã đặt ra. Chẳng hạn, người mới phải tự tìm, đặt và cọc sân trong 5 phút. Thực tế, ít dự án viết đặc tả này và việc đánh giá đầy đủ rất tốn kém.</p>
          <div className="gd-bang-gon">
            <SoSanh
              cot={['Thuộc tính tính sử dụng', 'Câu hỏi kiểm tra']}
              hang={[
                ['Tính có thể học được (Learnability)', 'Người mới mất bao lâu để tự đặt sân mà không cần hướng dẫn?'],
                ['Tốc độ thao tác (Speed of operation)', 'Thời gian phản hồi và số bước bấm có kịp công việc không?'],
                { b: 2, o: ['Tính chịu lỗi (Robustness)', 'Hệ thống chịu được bao nhiêu lỗi bấm nhầm, nhập sai?'] },
                { b: 2, o: ['Khả năng khôi phục (Recoverability)', 'Lỡ bấm nhầm hay rớt mạng thì quay lại trạng thái cũ dễ không?'] },
                { b: 2, o: ['Tính tương thích (Adaptability)', 'Giao diện có khớp với mô hình làm việc hằng ngày không?'] },
              ]}
            />
          </div>
          <Buoc n={3}>
            <Nho>Bốn kỹ thuật đánh giá đơn giản: bảng hỏi phản hồi, quay video lúc dùng thử, cài mã thu thập lỗi/tần suất dùng, và nút góp ý trực tuyến trong ứng dụng.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'hoi-nhanh-ethnography',
      ten: 'Kiểm tra nhanh: vì sao cần quan sát thực tế (ethnography)?',
      nguon: 'Bài 8, trang 41–43',
      buoc: 1,
      noiDung: (
        <>
          <p>Nhóm Hậu đã phỏng vấn chủ sân cầu lông, nhưng khi ra sân ngồi quan sát vào giờ cao điểm, Hậu thấy chủ sân vừa nghe điện thoại vừa ghi sổ bằng một tay và phải liếc ngay lịch cả 4 sân cùng lúc.</p>
          <HoiNhanh
            hoi="Kỹ thuật ethnography mang lại giá trị gì mà phỏng vấn khó thay thế?"
            luaChon={['Giúp viết mã nhanh hơn', 'Phát hiện các thói quen trực quan mà người dùng khó tự kể hết', 'Thay thế hoàn toàn bước làm prototype']}
            dapAn="Phát hiện các thói quen trực quan và bối cảnh công việc thật mà người dùng làm theo phản xạ nên khi phỏng vấn họ thường quên kể."
          />
        </>
      ),
    },
    {
      id: 'quy-trinh-wireframe',
      ten: 'Luồng chính của use case cho biết cần vẽ gì trên màn hình',
      nguon: 'Bổ sung · Tổng hợp đề thi',
      thi: [deSwap, deNhanTien, deNganHang, deKhieuNai],
      buoc: 3,
      noiDung: (
        <>
          <p>Wireframe là bản phác bố cục màn hình, cho biết thông tin nằm ở đâu và người dùng có thể bấm hoặc nhập gì. Dạng bài này có trong 5/8 đề. Bạn hãy <Thi>đọc luồng chính của use case → vẽ wireframe → đánh số thành phần → lập bảng đặc tả → lý giải theo nguyên tắc UI</Thi>.</p>
          <WireframeTungBuoc />
        </>
      ),
    },
    {
      id: 'bang-dac-ta-ui',
      ten: 'Đánh số từng thành phần rồi lập bảng đặc tả bốn cột',
      nguon: 'Bổ sung · Tổng hợp đề thi',
      thi: [deNhanTien, deNganHang, deKhieuNai],
      buoc: 2,
      noiDung: (
        <>
          <p>Vẽ xong khung, khoanh tròn số 1, 2, 3... lên từng khối rồi lập bảng đặc tả bốn cột: <Thi>Thành phần, Loại, Ý nghĩa và Xử lý</Thi>.</p>
          <div className="gd-wf-bo-cuc gd-bang-gon">
            <WireframeDanhSo />
            <SoSanh
              cot={['Thành phần', 'Loại', 'Ý nghĩa', 'Xử lý']}
              hang={[
                ['1. Quay lại', 'Nút', 'Về bước chọn giờ.', 'Quay lại màn trước, giữ giờ đã chọn.'],
                ['2. Thông tin sân', 'Nhãn', 'Rà lại tên sân, ngày, giờ.', 'Hiện dữ liệu từ bước trước, chỉ đọc.'],
                { b: 2, o: ['3. Chi tiết tiền', 'Văn bản', 'Tiền cọc bằng 30% tổng tiền.', 'Nhân giá từng giờ với hệ số cao nhất áp dụng cho giờ đó, cộng các khoản lại rồi cộng tiền dịch vụ.'] },
                { b: 2, o: ['4. Số dư ví', 'Trạng thái', 'Ví có đủ tiền cọc không?', 'Báo số tiền thiếu, gợi ý đổi giờ hoặc liên hệ quản trị viên để được cấp tiền.'] },
                { b: 2, o: ['5. Xác nhận & cọc', 'Nút chính', 'Đặt sân và cọc 78.000đ.', 'Kiểm tra lịch, trừ cọc từ ví rồi báo kết quả.'] },
              ]}
            />
          </div>
        </>
      ),
    },
    {
      id: 'ly-giai-thiet-ke',
      ten: 'Vì sao bố cục màn hình xác nhận đặt sân hợp lý?',
      nguon: 'Bài 8, trang 11, 28 · Tổng hợp đề thi',
      thi: [deNganHang, deSwap, deNhanTien, deKhieuNai],
      buoc: 2,
      noiDung: (
        <BaiMau>
          <ol>
            <li><strong>Thân thiện</strong>Màn hình dùng tiếng Việt và tách thông tin sân (2) khỏi chi tiết tiền (3) để khách dễ đối chiếu.</li>
            <li><strong>Ít bất ngờ</strong>Khách thấy tổng tiền, mức cọc 30% và số dư còn lại (4) trước khi bấm xác nhận (5).</li>
            <Buoc n={2}>
              <li><strong>Khôi phục sau lỗi</strong>Nếu chọn nhầm, khách bấm Quay lại (1) để sửa giờ. Nếu ví thiếu tiền, màn hình báo số tiền thiếu và gợi ý đổi giờ hoặc nhờ quản trị viên cấp thêm tiền.</li>
              <li><strong>Hướng dẫn và nhất quán</strong>Thanh tiến trình cho biết khách đang ở bước 1/3 là Xác nhận, tiếp theo là Đặt cọc và Xong. Nút chính (5) luôn nằm cuối màn hình.</li>
            </Buoc>
          </ol>
          <a className="gd-luyen-de" href="#/luyen-de">Lời giải từng đề ở bài Luyện đề</a>
        </BaiMau>
      ),
    },
    {
      id: 'bai-mau-yeu-thich',
      ten: 'Vẽ phác và phân tích một màn hình điện thoại bạn yêu thích?',
      nguon: 'Bổ sung · Đề 25h1-tn/II.1',
      thi: [deYeuThich],
      buoc: 2,
      noiDung: (
        <div className="gd-wf-bo-cuc">
          <PhacThaoNgheNhac />
          <BaiMau>
            <ol>
              <li><strong>Cấu trúc thành phần</strong>Màn hình chính ứng dụng nghe nhạc gồm năm phần: (1) thanh chào và nút cài đặt, (2) ô tìm kiếm bài hát, (3) lưới danh sách nghe gần đây, (4) thanh phát thu gọn ghim phía dưới và (5) thanh điều hướng ba mục chính.</li>
              <li><strong>Thân thiện và giảm trí nhớ</strong>Khối <Thi>Nghe gần đây (3)</Thi> đưa các danh sách hay mở lên đầu để người dùng chạm một lần là nghe tiếp, không cần nhớ tên bài hát.</li>
              <Buoc n={2}>
                <li><strong>Nhất quán và đa dạng</strong>Thanh điều hướng (5) chỉ giữ ba mục cốt lõi ở vùng ngón cái; người dùng có thể bấm trực tiếp vào danh sách (3) hoặc gõ từ khóa vào ô tìm kiếm (2).</li>
                <li><strong>Ít bất ngờ và khôi phục</strong>Thanh đang phát (4) luôn hiện tên bài. Nếu lỡ tạm dừng, người dùng bấm Phát để nghe tiếp từ đúng chỗ vừa dừng.</li>
              </Buoc>
            </ol>
          </BaiMau>
        </div>
      ),
    },
    {
      id: 'tong-ket',
      ten: 'Bốn điều cần nhớ khi thiết kế giao diện và làm bài thi',
      nguon: 'Bài 8, trang 8–51',
      buoc: 2,
      noiDung: (
        <>
          <HoiNhanh
            hoi="Khi làm câu thiết kế giao diện trong phòng thi, trình tự nào giúp đủ ý và không sót thành phần?"
            luaChon={[
              'Vẽ hình thật đẹp trước rồi mới đọc lại đề',
              'Đọc luồng chính use case → vẽ khung đánh số → bảng đặc tả 4 cột → lý giải theo nguyên tắc UI',
              'Chỉ cần liệt kê 6 nguyên tắc thiết kế là đủ',
            ]}
            dapAn="Đọc luồng chính use case → vẽ khung đánh số → bảng đặc tả 4 cột (Thành phần, Loại, Ý nghĩa, Xử lý) → lý giải dựa vào các nguyên tắc UI."
          />
          <Buoc n={2}>
            <div className="gd-luoi-4">
              <div className="gd-the">
                <strong>1. Lấy người dùng làm trung tâm</strong>
                <p>Nhớ giới hạn trí nhớ ngắn hạn (~7 mục), chấp nhận người dùng sẽ nhầm và áp dụng 6 nguyên tắc UI.</p>
              </div>
              <div className="gd-the">
                <strong>2. Biểu diễn và phản hồi rõ</strong>
                <p>Dùng MVC tách dữ liệu, phối hợp màu kèm chữ, viết thông báo lỗi lịch sự và chỉ rõ hướng xử lý.</p>
              </div>
              <div className="gd-the">
                <strong>3. Quy trình lặp ba bước</strong>
                <p>Phân tích (kịch bản, HTA, phỏng vấn, ethnography) → Prototype giấy rồi động → Đánh giá 5 thuộc tính tính sử dụng.</p>
              </div>
              <div className="gd-the">
                <strong>4. Công thức ăn điểm phòng thi</strong>
                <p>Khung wireframe gọn + đánh số 1, 2, 3 + bảng đặc tả 4 cột + lý giải gắn từng số với nguyên tắc UI.</p>
              </div>
            </div>
          </Buoc>
        </>
      ),
    },
  ],
}
