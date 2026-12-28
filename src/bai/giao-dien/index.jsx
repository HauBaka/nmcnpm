import { Buoc, Nho, ViDu, Thi, SoSanh, SoDo, HoiNhanh, BaiMau } from '../../khung'
import {
  MoBaiSCB,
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
      ten: 'Chức năng chạy đúng, nhưng giá nhảy bất ngờ là khách thoát ngay',
      nguon: 'Bài 8, trang 1–8',
      buoc: 3,
      noiDung: (
        <div className="gd-mo-bai">
          <div>
            <p>Tuân viết API tính tiền cọc SCB rất chuẩn. Nhưng lúc chọn giờ, ô 18:00 ghi 100K, sang trang sau lại nhảy lên 130.000đ vì giờ cao điểm. Khách tưởng tính nhầm nên thoát web.</p>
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
                <p>Recoverability: có nút hoàn tác, xác nhận trước thao tác nguy hiểm hoặc quay lại bước trước.</p>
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
      ten: 'Thân thiện và nhất quán: đừng trộn tiếng Anh kỹ thuật vào màn hình tiếng Việt',
      nguon: 'Bài 8, trang 11 · Ảnh SCB d15',
      buoc: 2,
      noiDung: (
        <>
          <p>Trang quản trị SCB đặt mục “Health check” xen giữa các mục tiếng Việt như Cấp tiền vào ví và Danh mục ngày lễ. Thuật ngữ kỹ thuật này khó hiểu với người vận hành và làm mất tính nhất quán.</p>
          <CapThanThienNhatQuan />
        </>
      ),
    },
    {
      id: 'nguyen-tac-it-bat-ngo',
      ten: 'Ít bất ngờ: giá thấy lúc chọn phải khớp giá lúc tính tiền',
      nguon: 'Bài 8, trang 11 · Ảnh SCB d09, d10',
      buoc: 2,
      noiDung: (
        <>
          <p>Trong bản SCB thật, lưới chọn giờ ghi 100K ở các ô 17:00 đến 20:00, nhưng sang màn hình xác nhận mỗi khung lại tính 130.000đ do hệ số giờ cao điểm. Phản hồi giá muộn làm người dùng thấy bị bất ngờ.</p>
          <CapItBatNgo />
        </>
      ),
    },
    {
      id: 'nguyen-tac-khoi-phuc',
      ten: 'Phòng lỗi và khôi phục: chặn nhập trùng, cho phép quay đầu trước khi hủy',
      nguon: 'Bài 8, trang 11 · Ảnh SCB d11, d13',
      buoc: 2,
      noiDung: (
        <>
          <p>Màn hình bảng giá SCB cho thêm hai quy tắc Cuối tuần giống hệt nhau mà không nhắc. Ngược lại, hộp thoại hủy sân làm rất tốt: hiện mốc 0/12/24 giờ, tiền hoàn 62.400đ và nút Giữ đơn để quay lại.</p>
          <CapKhoiPhucPhongLoi />
        </>
      ),
    },
    {
      id: 'nguyen-tac-huong-dan',
      ten: 'Hướng dẫn và đa dạng người dùng: luôn cho biết đang ở bước nào',
      nguon: 'Bài 8, trang 11 · Ảnh SCB d09, d10',
      buoc: 2,
      noiDung: (
        <>
          <p>Màn hình xác nhận SCB đặt thanh ba bước (Xác nhận, Đặt cọc, Xong), tách rõ tổng tiền, cọc 30% và số dư ví còn lại. Lưới chọn giờ cũng có hàng chú thích màu để người mới nhìn là hiểu ngay.</p>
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
          <p>Một khách hàng đặt sân trên SCB chọn hai ô 18:00 và 19:00 đều ghi giá 100K. Khi bấm Tiếp tục, hệ thống báo tổng tiền 260.000đ mà trước đó không có dòng báo giờ cao điểm.</p>
          <HoiNhanh
            hoi="Tình huống trên vi phạm rõ nhất nguyên tắc nào?"
            luaChon={['Đa dạng người dùng', 'Ít bất ngờ và nhất quán', 'Có thể khôi phục']}
            dapAn="Ít bất ngờ (Minimal surprise) và nhất quán (Consistency). Giá hiển thị ở bước chọn không khớp bước xác nhận khiến người dùng không dự đoán được số tiền phải trả."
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
            <SoDo
              w={920}
              h={228}
              ten="Sơ đồ mô hình MVC trong thiết kế giao diện"
              nut={{
                user: { x: 8, y: 12, w: 160, h: 76, ten: 'Người dùng', phu: 'Bấm chọn giờ' },
                ctrl: { x: 248, y: 8, w: 236, h: 84, ten: 'Controller', phu: 'Nhận thao tác, xử lý', loai: 'nhan' },
                view: { x: 644, y: 8, w: 268, h: 84, ten: 'View', phu: 'Hiển thị lưới giờ / danh sách', b: 2 },
                model: { x: 420, y: 136, w: 280, h: 80, ten: 'Model', phu: 'Dữ liệu lịch sân và đơn đặt', b: 2 },
              }}
              noi={[
                { tu: 'user', den: 'ctrl', nhan: 'Thao tác', chay: true },
                { tu: 'ctrl', den: 'view', nhan: 'Báo đổi hiển thị', b: 2 },
                { tu: 'ctrl', den: 'model', nhan: 'Cập nhật dữ liệu', b: 2, chay: true },
                { tu: 'view', den: 'model', nhan: 'Truy vấn trạng thái', b: 3 },
              ]}
            />
          </div>
          <Buoc n={3}>
            <Nho>Khi khách cọc xong, Model đổi trạng thái khung giờ thành Đã cọc; cả View lưới giờ của khách lẫn View lịch ngày của chủ sân đều tự cập nhật.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'tinh-dong-so-tuong-tu',
      ten: 'Chọn biểu diễn số hay tương tự tùy người dùng cần độ chính xác hay cái nhìn nhanh',
      nguon: 'Bài 8, trang 20–24',
      buoc: 2,
      noiDung: (
        <>
          <p>Thông tin trên màn hình có hai loại: thông tin tĩnh (khởi tạo đầu phiên và giữ nguyên, như địa chỉ cơ sở) và thông tin động (đổi trong phiên và phải báo cho người dùng, như số dư ví hay đồng hồ giữ chỗ 10 phút).</p>
          <BieuDienSoVaTuongTu />
          <Buoc n={2}>
            <Nho>Chọn cách biểu diễn dựa vào năm câu hỏi: cần số chính xác hay tương quan? đổi nhanh cỡ nào? có cần báo ngay? người dùng có thao tác lên nó không? là số hay chữ?</Nho>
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
          <p>Một thông báo lỗi cục cằn hoặc khó hiểu đủ khiến người dùng từ bỏ phần mềm. Khi viết thông điệp, cần xét năm nhân tố: ngữ cảnh đang làm, kinh nghiệm dùng app, kỹ năng chuyên môn, phong cách tích cực và văn hóa người dùng.</p>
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
          <p>Quy trình thiết kế UI lặp qua ba hoạt động chính cùng người dùng: phân tích người dùng, xây dựng prototype và đánh giá giao diện.</p>
          <div className="gd-sodo-gon">
            <SoDo
              w={960}
              h={216}
              ten="Quy trình thiết kế giao diện người dùng"
              nut={{
                pt: { x: 8, y: 8, w: 196, h: 76, ten: '1. Phân tích', phu: 'Hiểu người dùng' },
                giay: { x: 264, y: 8, w: 204, h: 76, ten: '2a. Prototype giấy', phu: 'Phác thảo nhanh' },
                dg1: { x: 528, y: 8, w: 184, h: 76, ten: '3a. Đánh giá', phu: 'Thử cùng người dùng', loai: 'nhan', b: 2 },
                dong: { x: 264, y: 132, w: 204, h: 76, ten: '2b. Prototype động', phu: 'Bấm chuyển màn hình', b: 2 },
                dg2: { x: 528, y: 132, w: 184, h: 76, ten: '3b. Đánh giá lại', phu: 'Soát tính sử dụng', loai: 'nhan', b: 3 },
                cuoi: { x: 788, y: 132, w: 164, h: 76, ten: 'Cài đặt UI', phu: 'Bản chính thức', b: 3 },
              }}
              noi={[
                { tu: 'pt', den: 'giay', chay: true },
                { tu: 'giay', den: 'dg1', b: 2 },
                { tu: 'dg1', den: 'dong', nhan: 'Tinh chỉnh', b: 2 },
                { tu: 'dong', den: 'dg2', b: 3 },
                { tu: 'dg2', den: 'cuoi', nhan: 'Đạt', chay: true, b: 3 },
              ]}
            />
          </div>
          <Buoc n={3}>
            <Nho>Thử sớm trên giấy tốn ít công sửa. Chốt xong luồng thao tác rồi mới làm prototype động và viết mã giao diện cuối.</Nho>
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
            <Nho>Từ kịch bản trên rút ra ba yêu cầu UI: có gợi ý từ khóa tìm kiếm, cho phép chọn bộ sưu tập thư viện để tìm, và có nút đặt gửi bản sao. Áp sang SCB, kịch bản khách rủ bạn đá bóng tối thứ Tư sẽ chỉ rõ cần lọc sân trống theo khung giờ và nút chia sẻ lịch.</Nho>
          </Buoc>
        </>
      ),
    },
    {
      id: 'ky-thuat-phan-tich',
      ten: 'Phân tích tác vụ, phỏng vấn và ethnography tìm ra thói quen thật',
      nguon: 'Bài 8, trang 38–43',
      buoc: 3,
      noiDung: (
        <>
          <p>Ba kỹ thuật phân tích người dùng: phân tích tác vụ theo cây phân cấp (HTA) để chia bước; phỏng vấn bằng câu hỏi mở hoặc theo nhóm; và ethnography, tức quan sát trực tiếp tại nơi làm việc không kịch bản sẵn.</p>
          <div className="gd-sodo-gon">
            <SoDo
              w={980}
              h={192}
              ten="Phân tích tác vụ theo cây phân cấp (HTA) cho việc đặt sân SCB"
              nut={{
                goc: { x: 340, y: 8, w: 300, h: 56, ten: 'Đặt sân cầu lông (SCB)', loai: 'nhan' },
                b1: { x: 8, y: 100, w: 224, h: 84, ten: '1. Tìm cơ sở', phu: 'Lọc quận, môn', b: 2 },
                b2: { x: 256, y: 100, w: 224, h: 84, ten: '2. Chọn giờ', phu: 'Xem ô trống, giá', b: 2 },
                b3: { x: 504, y: 100, w: 224, h: 84, ten: '3. Xem tiền cọc', phu: 'Tổng & số dư ví', b: 2 },
                b4: { x: 752, y: 100, w: 220, h: 84, ten: '4. Xác nhận', phu: 'Khóa lịch sân', b: 2 },
              }}
              noi={[
                { tu: 'goc', den: 'b1', b: 2 },
                { tu: 'goc', den: 'b2', b: 2 },
                { tu: 'goc', den: 'b3', b: 2 },
                { tu: 'goc', den: 'b4', b: 2 },
              ]}
            />
          </div>
          <Buoc n={3}>
            <ViDu ten="Bài học ethnography ở trạm không lưu">
              Quan sát nhân viên không lưu xếp băng giấy trên giá gỗ, nhóm thấy họ hay liếc bàn bên cạnh: bên kia chật giấy nghĩa là sắp có nhiều máy bay tới vùng mình. Nhờ đó, UI bỏ thanh cuộn (tránh khuất máy bay) và báo sớm lưu lượng vùng giáp ranh.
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
      ten: 'Đánh giá giao diện dựa trên năm thuộc tính tính sử dụng',
      nguon: 'Bài 8, trang 48–51',
      buoc: 3,
      noiDung: (
        <>
          <p>Đánh giá đầy đủ rất tốn kém nên ít dự án làm trọn vẹn. Nhóm thường kiểm tra theo năm thuộc tính tính sử dụng (usability attributes) bằng các cách đơn giản.</p>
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
      ten: 'Vào phòng thi: từ luồng chính Use Case dựng khung wireframe',
      nguon: 'Bổ sung · Tổng hợp đề thi',
      thi: [deSwap, deNhanTien, deNganHang, deKhieuNai],
      buoc: 3,
      noiDung: (
        <>
          <p>Thiết kế giao diện ra ở 5 trên 8 đề thi. Khi đề yêu cầu thiết kế giao diện cho một chức năng (như swap token, tạo yêu cầu nhận tiền hay gửi khiếu nại), bạn đi theo quy trình năm bước: <Thi>đọc luồng chính use case → vẽ khung wireframe → đánh số thành phần → lập bảng đặc tả → lý giải theo nguyên tắc UI</Thi>.</p>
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
                { b: 2, o: ['3. Chi tiết tiền', 'Văn bản', 'Báo tổng tiền và cọc 30%.', 'Tự tính từ giá giờ × hệ số.'] },
                { b: 2, o: ['4. Số dư ví', 'Trạng thái', 'Báo ví có đủ tiền cọc không.', 'Thiếu tiền thì báo và hiện nút Nạp ví.'] },
                { b: 2, o: ['5. Xác nhận & cọc', 'Nút chính', 'Chốt đơn và trừ 78.000đ.', 'Kiểm tra lịch, trừ ví, sang bước Xong.'] },
              ]}
            />
          </div>
        </>
      ),
    },
    {
      id: 'ly-giai-thiet-ke',
      ten: 'Làm sao viết phần lý giải tính hợp lý trong bài thi thiết kế giao diện?',
      nguon: 'Bài 8, trang 11, 28 · Tổng hợp đề thi',
      thi: [deNganHang, deSwap, deNhanTien, deKhieuNai],
      buoc: 2,
      noiDung: (
        <BaiMau>
          <ol>
            <li><strong>Thân thiện và rõ ràng</strong>Màn hình dùng ngôn ngữ tiếng Việt quen thuộc, tách riêng thông tin sân (2) và số tiền (3) để người dùng rà soát trong vài giây mà không phải nhớ số từ trang trước.</li>
            <li><strong>Ít bất ngờ</strong>Tổng tiền, mức cọc 30% và số dư ví còn lại (4) hiện rõ ngay trên nút xác nhận (5). Người dùng biết chính xác số tiền bị trừ trước khi bấm.</li>
            <Buoc n={2}>
              <li><strong>Có thể khôi phục</strong>Nút Quay lại (1) ở góc trên trái cho phép đổi khung giờ nếu chọn nhầm; trường hợp ví không đủ tiền, hệ thống báo số tiền thiếu và dẫn sang nạp ví thay vì báo lỗi cụt.</li>
              <li><strong>Hướng dẫn và nhất quán</strong>Thanh bước ở đầu trang giúp người dùng biết mình đang ở bước 1 trên 2; nút hành động chính (5) đặt dưới cùng, dễ bấm một tay trên điện thoại.</li>
            </Buoc>
          </ol>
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
                <li><strong>Ít bất ngờ và khôi phục</strong>Thanh đang phát (4) luôn hiển thị tên bài và nút tạm dừng ở mọi màn hình con, giúp kiểm soát nhạc tức thì mà không bị gián đoạn thao tác.</li>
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
