import { Buoc, Thi, HoiNhanh, SoDo, SoSanh, useBuoc } from '../../khung'

const thiLop=['23h1/II.2a','22h3-b/2b']
const thay=trang=>'Software Design, trang '+trang
const bai=(id,ten,trang,noiDung,thi=[],buoc=2)=>({
  id,ten,buoc,thi,noiDung,nguon:/^\d/.test(trang)?'Bài 7, trang '+trang:trang
})

function Day({ds,nhom,docLap=false}){
  const dx=1200/ds.length
  const nut=Object.fromEntries(ds.map((s,i)=>{
    const [ten,phu]=s.split('|')
    return [i,{x:8+dx*i,y:nhom?40:8,w:dx-52,h:128,ten,phu,b:i===ds.length-1?2:1}]
  }))
  return <SoDo ten={nhom||ds.join(docLap?', ':' → ')} w={1164} h={nhom?180:144}
    vung={nhom?[{x:2,y:4,w:1160,h:172,ten:nhom}]:[]} nut={nut}
    noi={docLap?[]:ds.slice(1).map((_,i)=>({tu:i,den:i+1,chay:i===ds.length-2}))}/>
}

function Lop({dayDu=false}){
  const lop=(i,ten,tt,pt,b)=>({x:8+i*320,y:8,w:216,h:144,loai:'lop',ten,
    thuocTinh:tt,phuongThuc:pt,b})
  return <SoDo ten="Từ khách đến từng khung của đơn trên sân con" w={1192} h={168}
    nut={{
      kh:lop(0,'KhachHang',['- maKhach: int'],['+ datSan()'],1),
      don:lop(1,'DonDatSan',['- trangThai: String','- tongTien: long'],['+ tinhCoc(): long'],1),
      gio:lop(2,'KhungGioDat',['- batDau: DateTime','- gia: long'],['+ tinhTien(): long'],dayDu?1:2),
      san:lop(3,'SanCon',['- maSan: int','- ten: String'],['+ xemLich()'],2)
    }} noi={[
      {tu:'kh',den:'don',kieu:'lienKet',soTu:'1',soDen:'0..*'},
      {tu:'don',den:'gio',kieu:'hopThanh',soTu:'1',soDen:'1..*'},
      {tu:'gio',den:'san',kieu:'lienKet',soTu:'0..*',soDen:'1'}
    ]}/>
}

function BaoTin(){
  const b=useBuoc()
  const nut=(x,y,ten,phu)=>({x,y,w:296,h:88,ten,phu})
  const trangThai='Đã đặt cọc'
  return <><SoDo w={1144} h={212} ten="Hai nơi nhận thông báo khi đơn đổi trạng thái"
    nut={{
      don:nut(8,60,'Đơn · ConcreteSubject',b>=2?trangThai:'Chờ đặt cọc'),
      ds:nut(424,60,'Danh sách trong Đơn',b===1?'Attach(lịch), Attach(bảng)':'Notify()'),
      lich:nut(840,8,'Lịch của chủ sân',b>=3?'Đã khóa giờ':'Đang giữ chỗ'),
      bang:nut(840,116,'Bảng đơn của khách',b>=3?trangThai:'Chờ đặt cọc')
    }} noi={[{tu:'don',den:'ds',chay:b===2},{tu:'ds',den:'lich',chay:b===3,b:3},{tu:'ds',den:'bang',chay:b===3,b:3}]}/>
    <p>{[
      'Hai màn hình đăng ký qua Attach. Khi đóng lịch, màn hình có thể gọi Detach để ngừng nhận tin.',
      'Đơn vừa ghi nhận cọc. Subject gọi Notify để duyệt danh sách đăng ký. Hai màn hình vẫn đang giữ bản cũ.',
      'Mỗi màn hình (ConcreteObserver) nhận Update, gọi GetState để đọc trạng thái mới rồi cập nhật bản riêng. Lịch khóa giờ, còn bảng đơn hiện “Đã đặt cọc”.'
    ][b-1]}</p></>
}

function solid(id,ten,nguyenTac,truoc,sau,ket){
  return bai(id,ten,thay('4–6'),<>
    <p>{nguyenTac}</p>
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1em'}}>
      {[truoc,sau].map((ma,i)=><div key={i} style={{border:'1px solid var(--net)',padding:'0.3em 0.65em',borderRadius:12}}>
        {i?'Sau':'Trước'} · Java
        <Buoc n={i+1}><pre style={{fontSize:'0.8em',lineHeight:1.24,margin:'0.35em 0 0',whiteSpace:'pre-wrap'}}>{ma}</pre></Buoc>
      </div>)}
    </div>
    <Buoc n={2}><p>{ket}</p></Buoc>
  </>)
}

export default {
  id:'huong-doi-tuong',so:7,ten:'Thiết kế hướng đối tượng',
  tomTat:'Dựng sơ đồ lớp từ một đơn đặt sân, thử thay quy tắc giá và theo dõi thông báo khi khách cọc.',
  slides:[
    bai('don','Khách hủy trước 24 giờ, ai tính tiền hoàn?','1–6',<>
      <p>Khách đã cọc 78.000đ. Nếu hủy trước giờ chơi đúng 24 giờ, khách nhận lại 80% tiền cọc. Giả sử cả màn hình và máy chủ đều tự tính. Khi quy định đổi, một bên có thể quên sửa.</p>
      <Day ds={['Đơn đặt sân|Giữ số tiền đã cọc','Chính sách hoàn|Tính 80% của 78.000đ','Ví|Trả khách 62.400đ, chuyển chủ sân 15.600đ']}/>
      <Buoc n={2}><p>Thiết kế hướng đối tượng phân việc cho từng đối tượng. Khi chính sách đổi, ta biết cần sửa ở đâu.</p></Buoc>
    </>),
    bai('what-how','Phân tích tìm việc phải làm, thiết kế chọn cách thực hiện','4 · Software Design, trang 1–3',<>
      <p>Đề bài nói khách đặt sân và cọc 30%. Ta có thể hiểu quy tắc này trước khi chọn ngôn ngữ hay cơ sở dữ liệu.</p>
      <SoSanh cot={['Giai đoạn','Câu hỏi','Sản phẩm với SCB']} hang={[
        ['Phân tích hướng đối tượng (OOA)','What · Người dùng cần gì?','Ca sử dụng và mô hình miền cho thấy khách đặt đơn, đơn có các khung giờ.'],
        {b:2,o:['Thiết kế hướng đối tượng (OOD)','How · Các đối tượng phối hợp ra sao?','Sơ đồ lớp, tuần tự và giao diện cho biết Đơn tính cọc, Ví chuyển tiền, kho lưu đơn.']},
        {b:2,o:['Lập trình hướng đối tượng (OOP)','Viết thiết kế ấy thành mã thế nào?','Lập trình viên cài đặt lớp và phương thức bằng ngôn ngữ đã chọn.']}
      ]}/>
    </>),
    bai('lop','Một lớp mô tả nhiều đối tượng có trạng thái riêng','5–6',<>
      <p>Mỗi đơn là một đối tượng (object) có trạng thái riêng. Lớp (class) là khuôn chung mô tả dữ liệu (thuộc tính) và thao tác trên dữ liệu (phương thức).</p>
      <SoDo ten="Hai thể hiện của lớp đơn" w={1144} h={212} nut={{
        lop:{x:8,y:24,w:392,h:160,loai:'lop',ten:'DonDatSan',thuocTinh:['- tongTien: long','- trangThai: String'],phuongThuc:['+ tinhCoc(): long']},
        a:{x:656,y:8,w:480,h:88,ten:'Đơn A · 260.000đ',phu:'Chờ đặt cọc'},
        b:{x:656,y:116,w:480,h:88,ten:'Đơn B · 260.000đ',phu:'Đã đặt cọc',b:2}
      }} noi={[{tu:'lop',den:'a'},{tu:'lop',den:'b'}]}/>
      <Buoc n={2}><p>Dấu − chỉ dữ liệu riêng. Dấu + cho phép bên ngoài gọi tinhCoc() mà không cần biết công thức. Nhờ gom dữ liệu và thao tác vào cùng đối tượng, thiết kế hướng đối tượng thường dễ sửa hơn thiết kế hướng chức năng.</p></Buoc>
    </>),
    bai('nam-buoc','Năm bước đưa một yêu cầu đến giao diện từng lớp','7–8, 13, 17, 24, 29',<>
      <p>Hãy lấy một lần đặt cọc làm mốc. Trước khi viết phương thức, nhóm phải biết ai dùng hệ thống và phần nào chịu trách nhiệm cho từng việc.</p>
      <Day ds={['1. Ngữ cảnh|Ai tương tác với SCB?','2. Kiến trúc|Chia thành phần nào?','3. Đối tượng|Ai giữ dữ liệu?','4. Mô hình|Ai gọi ai?','5. Giao diện|Gọi thế nào?']}/>
      <Buoc n={2}><p>Nếu vẽ luồng cọc mới thấy thiếu người ghi giao dịch, hãy quay lại bước 3. Ta có thể sửa danh sách lớp nhiều lần.</p></Buoc>
    </>),
    bai('ranh-gioi','Bước 1 cần phân biệt ai ở ngoài với họ làm gì','8–12',<>
      <p>Mô hình ngữ cảnh cho biết ai ở ngoài hệ thống. Mô hình tương tác cho biết họ làm gì, như khách đặt sân qua SCB và SCB nhờ Brevo gửi thư. Trong ví dụ trạm thời tiết, hệ thống thông tin yêu cầu số liệu qua vệ tinh.</p>
      <Day ds={['Hệ thống thông tin thời tiết|Yêu cầu báo cáo','Vệ tinh|Chuyển yêu cầu','Trạm thời tiết|Gửi số liệu tổng hợp']}/>
      <Buoc n={2}><p>Trạm còn báo tình trạng thiết bị. Hệ thống điều khiển có thể yêu cầu tắt, khởi động lại, đổi cấu hình, tiết kiệm điện hoặc điều khiển từ xa. Mỗi mục tiêu là một ca sử dụng.</p></Buoc>
    </>),
    bai('kien-truc','Bước 2 biến tương tác bên ngoài thành việc bên trong','13–16',<>
      <p>Trạm phải trả báo cáo qua vệ tinh. Nhóm tách phần liên lạc khỏi phần thu thập để thay thiết bị truyền mà vẫn giữ cách tổng hợp số đo.</p>
      <Day nhom="Hệ thống con Thu thập dữ liệu (Data collection)" ds={['Receiver|Nhận lệnh báo cáo','WeatherData|Thu thập và tổng hợp số đo','Transmitter|Gửi bản tóm tắt']}/>
      <Buoc n={2}><p>Trạm còn có các hệ thống con quản lý thiết bị, nguồn, cấu hình và lỗi. Với SCB, mô hình client-server đặt màn hình ở máy khách. Các tầng trên máy chủ kiểm quyền, xử lý đơn và lưu dữ liệu.</p></Buoc>
    </>),
    bai('nhan-dien','Bước 3 tìm lớp từ lời kể, vật thật và kịch bản','17–23',<>
      <p>“Trạm thu số đo định kỳ và gửi báo cáo khi có yêu cầu.” Danh từ gợi ý lớp, động từ gợi ý thao tác. Nhìn thiết bị thật, ta còn thấy nhiệt kế, máy đo gió, khí áp kế và dụng cụ đo mưa.</p>
      <Day ds={['Anemometer|Đọc và tự kiểm tra máy đo gió','WeatherData|Thu thập rồi tổng hợp số đo','WeatherStation|Gửi báo cáo khi được hỏi']}/>
      <Buoc n={2}><HoiNhanh hoi="Có cần tạo lớp riêng cho mọi danh từ như tốc độ gió?" dapAn="Không. Nếu chỉ cần lưu con số, tốc độ gió là thuộc tính của máy đo. Hãy thử lại bằng kịch bản báo cáo."/></Buoc>
    </>),
    bai('doc-de','Khi thi, hãy gạch danh từ rồi thử giao việc cho từng lớp','18–23 · Software Design, trang 2–3',<>
      <p>“Một khách đặt một hoặc nhiều khung giờ trên cùng một sân con. Hệ thống lưu tổng tiền và trạng thái đơn.” Giữ <Thi>thực thể có danh tính riêng</Thi>. Những giá trị chỉ mô tả thực thể trở thành thuộc tính.</p>
      <Day ds={['Khách hàng|Có thể tạo nhiều đơn','Đơn đặt sân|Giữ tổng tiền và trạng thái','Khung giờ đặt|Ghi thời điểm và giá','Sân con|Có mã và lịch riêng']}/>
      <Buoc n={2}><p>Đề 23h1 cho chọn ERD hoặc sơ đồ lớp. Đề 22h3-b hỏi lớp miền nghiệp vụ. Ta chọn sơ đồ lớp, bỏ nút bấm, API và bảng kỹ thuật ra ngoài.</p></Buoc>
    </>,thiLop),
    bai('boi-so','Đọc mỗi đường hai chiều để điền bội số','25–27 · Software Design, trang 2–3',<>
      <p>Vẽ ba ngăn cho <Thi>tên lớp, thuộc tính và phương thức</Thi>. Đọc từ khách sang đơn. Một khách có thể chưa đặt hoặc có nhiều đơn nên ghi 0..* sát Đơn. Mỗi đơn thuộc đúng một khách nên ghi 1 sát Khách.</p>
      <Lop/>
      <Buoc n={2}><p>Một đơn chứa ít nhất một dòng giờ đặt (1..*). Hình thoi đặc ở đầu Đơn chỉ quan hệ hợp thành. Dòng này mất theo đơn, còn sân và giờ mở bán vẫn tồn tại.</p></Buoc>
    </>,thiLop),
    bai('kiem-lop','Thử sơ đồ bằng một đơn có hai khung giờ','25–27 · Software Design, trang 2–3',<>
      <p>Mỗi dòng giờ đặt trỏ đến đúng một sân con. Một sân có thể xuất hiện trong nhiều dòng của nhiều đơn. Ghi thêm ràng buộc <Thi>các dòng trong cùng đơn phải cùng sân</Thi> vì bội số chưa diễn đạt được điều này.</p>
      <Lop dayDu/>
      <Buoc n={2}><HoiNhanh hoi="Khách chọn hai giờ trên sân A. Cần tạo mấy đối tượng mỗi loại?" dapAn="Một khách, một đơn, hai dòng giờ đặt và một sân con. Hai dòng đều trỏ đến chính sân A."/></Buoc>
      <p><a href="#/luyen-de">Lời giải từng đề ở bài Luyện đề</a></p>
    </>,thiLop),
    bai('mo-hinh','Bước 4 dùng hình tĩnh để chia nhóm, hình động để thử luồng','24–28',<>
      <p>Sơ đồ lớp cho biết cấu trúc. Ta gom Đơn và Khung giờ đặt vào hệ thống con Đặt sân, giống cách trạm gom các lớp đo đạc. Muốn biết lúc cọc ai gọi trước, hãy chuyển sang mô hình động.</p>
      <SoSanh cot={['Mô hình','Câu hỏi','Ví dụ']} hang={[
        ['Tĩnh · lớp, hệ thống con','Những phần nào liên quan?','Đơn chứa các dòng giờ. Có thể mô tả quan hệ kết tập hoặc tổng quát hóa giữa các lớp.'],
        {b:2,o:['Động · tuần tự','Thông điệp đi theo thứ tự nào?','API kiểm đơn, nhờ Ví chuyển cọc rồi trả kết quả.']},
        {b:2,o:['Động · trạng thái','Sự kiện nào đổi trạng thái đơn?','Trong 10 phút, cọc thành công thì đơn chuyển sang Đã đặt cọc. Hết hạn chưa cọc thì đơn bị hủy.']}
      ]}/>
    </>),
    bai('giao-dien','Bước 5 chốt cách gọi để hai nhóm làm song song','29–33',<>
      <p>Tuân cần biết phải đưa gì cho Ví và nhận lại gì. Giao diện đối tượng (interface) ghi tên thao tác, đầu vào và kết quả. Ví tự quyết định cách lưu số dư.</p>
      <Day ds={['Đặt sân|Gửi mã đơn, số tiền','«interface» ViCoc|chuyenCoc(maDon, soTien)','Kết quả|Mã giao dịch hoặc lỗi thiếu tiền']}/>
      <Buoc n={2}><p>UML vẽ giao diện như lớp có nhãn «interface». Trạm có thể mở hai giao diện Reporting và Remote Control cho hai nhóm người gọi. Ngược lại, bên gọi có thể truy cập cả một nhóm đối tượng qua một giao diện duy nhất.</p></Buoc>
    </>),
    bai('mau','Một vấn đề lặp lại có thể dùng lại cách giải','34–37',<>
      <p>Mẫu thiết kế (design pattern) ghi lại cách giải một vấn đề thường gặp. Mỗi mẫu có tên, vấn đề, khung giải pháp và hệ quả.</p>
      <SoSanh cot={['Khi cần…','Mẫu','Cách giải']} hang={[
        ['Báo nhiều nơi','Observer','Các màn hình đăng ký nhận tin khi đơn đổi.'],
        ['Gọi qua một cửa','Façade','Một thao tác đặt sân che các bước kiểm lịch và tính giá.'],
        {b:2,o:['Duyệt từng giờ','Iterator','Bên gọi lấy phần tử kế tiếp mà không cần biết cách lưu.']},
        {b:2,o:['Bổ sung lúc chạy','Decorator','Bọc bộ gửi thư bằng một lớp ghi nhật ký mỗi lần gửi.']}
      ]}/>
    </>),
    bai('observer','Một lần cọc cập nhật cả lịch sân lẫn bảng đơn','38–42',<>
      <p>Đơn là nguồn tin (Subject). Lịch và bảng đơn là hai bên theo dõi (Observer). Bấm tiếp để xem lúc nào trạng thái đổi, lúc nào hai màn hình biết tin.</p>
      <BaoTin/>
    </>,[],3),
    bai('observer-uml','Đơn chỉ cần biết mỗi bên nhận đều có Update()','38–42',<>
      <p>Đơn giữ trạng thái. Subject gọi Update() trên từng Observer. Mỗi màn hình tự vẽ lại theo dữ liệu mới.</p>
      <SoDo ten="Hai lớp cụ thể kế thừa Subject và Observer" w={1280} h={304}
        nut={{
          s:{loai:'lop',x:76,y:4,w:332,h:132,ten:'Subject',phuongThuc:['+ Attach(o: Observer)','+ Detach(o: Observer)','+ Notify()']},
          o:{loai:'lop',x:872,y:4,w:332,h:132,ten:'Observer',phuongThuc:['+ Update()']},
          don:{loai:'lop',x:76,y:188,w:332,h:112,ten:'ConcreteSubject',thuocTinh:['- trangThai: String'],phuongThuc:['+ GetState(): String'],b:2},
          man:{loai:'lop',x:872,y:188,w:332,h:112,ten:'ConcreteObserver',thuocTinh:['- banSao: String'],phuongThuc:['+ Update()'],b:2}
        }}
        noi={[
          {tu:'s',den:'o',nhan:'Thông báo',soDen:'0..*'},
          {tu:'don',den:'s',kieu:'keThua'},{tu:'man',den:'o',kieu:'keThua'},
          {tu:'man',den:'don',nhan:'Đọc trạng thái'}
        ]}/>
      <Buoc n={2}><HoiNhanh hoi="Đổi ghi chú đơn có khiến lịch vẽ lại?" dapAn="Có. Notify() báo cả những nơi không cần ghi chú. Subject ít phụ thuộc vào màn hình nên khó tối ưu từng lần vẽ."/></Buoc>
    </>),
    solid('srp','S · Đổi mẫu email có nên sửa lớp Đơn?',
      'Nếu DonDatSan vừa tính tiền vừa soạn thư, thay công thức hay đổi lời chào đều buộc ta sửa cùng lớp. Nguyên tắc một trách nhiệm (Single Responsibility) khuyên mỗi lớp chỉ có một lý do để thay đổi.',
      `class DonDatSan {
  long tong;
  long coc() { return tong * 30 / 100; }
  String thu() { return "Cọc " + coc(); }
}`,
      `class DonDatSan {
  long tong;
  long coc() { return tong * 30 / 100; }
}
class ThuCoc {
  String viet(DonDatSan d) {
    return "Cọc " + d.coc();
  }
}`,
      'Giờ Đăng sửa lời chào trong ThuCoc. Công thức cọc vẫn nằm ở DonDatSan.'),
    solid('ocp','O · Thêm giá ngày lễ mà giữ nguyên cách chọn hệ số',
      'Mỗi lần có quy tắc giá mới, nhóm lại sửa chuỗi điều kiện. Nguyên tắc mở rộng và đóng với sửa đổi (Open/Closed) cho phép thêm quy tắc bằng lớp mới trong khi giữ ổn định phần chọn hệ số cao nhất.',
      `class BangGia {
  double chon(boolean cuoiTuan,
              boolean caoDiem) {
    double h = cuoiTuan ? 1.2 : 1;
    return caoDiem ? Math.max(h, 1.3) : h;
  }
}`,
      `interface QuyTacGia { double heSo(); }
class BangGia {
  double chon(QuyTacGia[] ds) {
    double h = 1;
    for (var q : ds)
      h = Math.max(h, q.heSo());
    return h;
  }
}`,
      'Truyền thêm NgayLe vào danh sách quy tắc áp dụng. Vòng lặp vẫn lấy số lớn nhất, kể cả khi trùng cuối tuần.'),
    solid('lsp','L · Thay lớp con vào thì lời hứa của lớp cha vẫn phải đúng',
      'Giả sử Ví hứa cho rút khi đủ tiền. Ví chỉ để xem lại luôn từ chối. Nguyên tắc thay thế Liskov (Liskov Substitution) yêu cầu bên gọi vẫn nhận đúng hành vi đã cam kết khi dùng lớp con.',
      `class Vi {
  long soDu;
  void rut(long n) { soDu -= n; }
}
class ViChiXem extends Vi {
  void rut(long n) {
    throw new UnsupportedOperationException();
  }
}`,
      `interface XemVi { long soDu(); }
interface ViRut extends XemVi {
  void rut(long n);
}
record ViChiXem(long soDu)
    implements XemVi {}`,
      'Nơi rút tiền cần ViRut. Ví dụ giả định số tiền dương và ví đủ tiền.'),
    solid('isp','I · Màn hình lịch chỉ cần biết cách đọc lịch',
      'Nếu BangLich chỉ đọc giờ trống, vì sao nó phải biết cả cách đặt và hủy? Nguyên tắc phân tách giao diện (Interface Segregation) tách hợp đồng theo nhu cầu của bên gọi.',
      `interface LichSan {
  String xem();
  void dat();
  void huy();
}
record BangLich(LichSan lich) {}`,
      `interface DocLich {
  String xem();
}
interface SuaLich {
  void dat();
  void huy();
}
record BangLich(DocLich lich) {}`,
      'BangLich chỉ phụ thuộc DocLich. Khi nhóm sửa cách hủy đơn, giao diện đọc vẫn giữ nguyên.'),
    solid('dip','D · Đặt sân cần cách gửi tin, còn ai gửi có thể thay',
      'Nếu lớp Đặt sân tự tạo bộ gửi Brevo, thử quy trình đặt cũng có thể gửi thư thật. Nguyên tắc đảo ngược phụ thuộc (Dependency Inversion) cho cả nghiệp vụ và bộ gửi cùng dựa vào một giao diện.',
      `class DatSan {
  Brevo thu = new Brevo();
  void bao() {
    thu.gui("Đã cọc");
  }
}`,
      `interface GuiTin { void gui(String s); }
record DatSan(GuiTin thu) {
  void bao() { thu.gui("Đã cọc"); }
}
record BrevoAdapter(Brevo b)
    implements GuiTin {
  public void gui(String s) { b.gui(s); }
}`,
      'Khi chạy thật, truyền BrevoAdapter vào DatSan. Khi thử, truyền bộ giả chỉ lưu nội dung thư.'),
    bai('dry','Một quy định hoàn tiền chỉ nên có một nơi định nghĩa',thay('4, 7'),<>
      <p>Nếu trang xem trước và nút hủy tự tính tiền, sửa mốc 12 giờ ở một nơi sẽ làm hai kết quả lệch nhau. DRY (Don’t Repeat Yourself) khuyên giữ mỗi quy tắc ở một nơi.</p>
      <Day ds={['Dữ liệu đơn|Còn đúng 12 giờ','Hàm tính hoàn|Chọn mức 50% của 78.000đ','Xem trước và hủy|Cùng hiện 39.000đ']}/>
      <Buoc n={2}><p>Tách hàm khi lặp công thức. Dùng vòng lặp khi lặp thao tác. Khi các loại quy tắc có cách tính riêng, cho chúng cùng đáp ứng một giao diện để gọi thống nhất.</p></Buoc>
    </>),
    bai('kiss','Giữ cách làm đơn giản và chỉ viết tính năng đang cần',thay('8–12'),<>
      <p>SCB đang yêu cầu đặt cọc 30% bằng ví. Có bạn đề xuất làm sẵn tính năng tích điểm. Hai nguyên tắc giúp nhóm quyết định việc nào nên làm ngay.</p>
      <SoSanh cot={['Nguyên tắc','Tự hỏi','Quyết định']} hang={[
        ['KISS · Keep It Simple','Với việc cần làm, cách nào dễ đọc nhất?','Viết công thức tính cọc trực tiếp. Khi duyệt danh sách giờ, dùng vòng lặp nếu đệ quy chỉ làm khó đọc.'],
        {b:2,o:['YAGNI · You Aren’t Gonna Need It','Đã có yêu cầu này chưa?','Theo XP, hoãn tích điểm. Khi khách thực sự cần, nhóm sửa cấu trúc và thêm tính năng lúc đó.']}
      ]}/>
    </>),
    bai('ghep','Ngày lễ trùng cuối tuần, có cần thêm một lớp con?',thay('4, 13–15'),<>
      <p>Nếu mỗi tổ hợp là một lớp con của Đơn, ta phải lần qua nhiều lớp cha để hiểu giá. Ưu tiên kết hợp đối tượng hơn kế thừa (composition over inheritance) nghĩa là giao việc tính hệ số cho các đối tượng quy tắc.</p>
      <Day ds={['Đơn đặt sân|Có danh sách quy tắc','Cuối tuần và ngày lễ|Ví dụ hệ số 1,2 và 1,5','Bảng giá|Chọn 1,5 theo QĐ1']}/>
      <Buoc n={2}><p>Nhóm có thể đổi danh sách mà không cần tạo lớp DonCuoiTuanNgayLe.</p></Buoc>
    </>),
    bai('trach-nhiem','Giảm số lớp mà một đối tượng phải biết',thay('4–6'),<>
      <p>Muốn xem giá, màn hình có cần lần từ sân tới cơ sở rồi mở từng quy tắc? Luật Demeter khuyên đối tượng chỉ hỏi bên cộng tác trực tiếp. GRASP là nhóm nguyên tắc giúp giao trách nhiệm, chẳng hạn giao việc cho nơi có đủ dữ liệu.</p>
      <Day ds={['Màn hình|Hỏi giá khung giờ','Bảng giá|Biết các quy tắc của cơ sở','Kết quả|Trả giá đã tính']}/>
      <Buoc n={2}><p>Nhóm cũng có thể dùng quy ước thay cấu hình (Convention over Configuration). Ví dụ, thống nhất cách đặt tên lớp kiểm thử để công cụ tự tìm chúng.</p></Buoc>
    </>),
    bai('tai-su-dung','Dùng lại một dịch vụ vẫn tốn công tích hợp','43–47',<>
      <p>Từ năm 1960 đến 1990, nhiều nhóm tự viết phần lớn chương trình và chủ yếu dùng lại hàm thư viện. Áp lực chi phí, tiến độ của ứng dụng web khiến nhóm phải cân nhắc nhiều mức tái sử dụng hơn.</p>
      <Day docLap ds={['Mức trừu tượng|Mẫu thiết kế Observer','Mức đối tượng|Đối tượng ngày giờ','Mức thành phần|Bộ chọn ngày có sẵn','Mức hệ thống|Dịch vụ thư Brevo']}/>
      <Buoc n={2}><p>Trước khi chọn Brevo, nhóm tính cả công tìm và đánh giá, chỉnh cấu hình, rồi nối dịch vụ với mã mới và thử gửi thư.</p></Buoc>
    </>),
    bai('cau-hinh','Muốn dựng lại bản bị lỗi, cần biết mã nào đã chạy','48–49',<>
      <p>Hậu báo lỗi hủy đúng mốc 24 giờ. Nếu chỉ tải mã mới nhất, Tuân có thể không gặp lỗi đó nữa. Quản lý cấu hình (configuration management) giúp kiểm soát quyền truy cập mã, tài liệu và lần ra thay đổi.</p>
      <Day docLap ds={['Theo dõi vấn đề|Ghi lỗi, người xử lý và lúc sửa xong','Quản lý phiên bản|Theo dõi các phiên bản của từng thành phần','Tích hợp hệ thống|Chọn phiên bản, biên dịch và ghép các thành phần']}/>
      <Buoc n={2}><p>Danh sách phiên bản của từng thành phần cho biết cần ghép những gì để dựng lại đúng bản phát hành.</p></Buoc>
    </>),
    bai('host','Máy viết mã và máy chạy thật có thể khác nhau','50–53',<>
      <p>Máy phát triển (host) có thể chạy tốt bài thử trong khi máy đích (target) thiếu phần mềm hỗ trợ. Nền tảng gồm phần cứng, hệ điều hành và phần mềm như hệ quản trị dữ liệu.</p>
      <Day ds={['Host · IDE|Soạn mã, biên dịch, gỡ lỗi, vẽ UML','Kiểm thử|Chạy JUnit và đóng gói','Target|Kiểm phần cứng, thư viện và dữ liệu']}/>
      <Buoc n={2}><p>IDE gom công cụ phát triển và quản lý dự án. Khi triển khai, đặt các phần trao đổi nhiều gần nhau. Nếu cần chạy liên tục, bố trí bản thay thế trên nền tảng khác.</p></Buoc>
    </>),
    bai('cache','Ảnh sân có thể dùng bản sao, giờ trống phải kiểm lại',thay('16'),<>
      <p>Khách mở lại trang sân. Bộ nhớ đệm (cache) giữ kết quả đã lấy để lần sau đọc nhanh hơn. Mạng phân phối nội dung (CDN) đặt các bản sao như ảnh sân ở nhiều nơi gần người xem.</p>
      <Day ds={['Khách tải ảnh|Hỏi máy gần mình','CDN|Nếu thiếu ảnh, lấy từ máy gốc','Lần tải tiếp|Dùng bản sao còn hạn']}/>
      <Buoc n={2}><HoiNhanh hoi="Lịch trong cache còn trống, có thể nhận cọc ngay không?" dapAn="Chưa. Bản sao có thể cũ. Máy chủ phải kiểm tra lượt giữ hợp lệ trước khi chuyển tiền."/></Buoc>
    </>),
    bai('phien','Máy thứ hai có biết khách vừa làm gì trên máy thứ nhất?',thay('16'),<>
      <p>Bộ cân bằng tải (load balancer) có thể chuyển hai yêu cầu liên tiếp tới hai bản API. Nếu bản đầu giữ phiên trong bộ nhớ riêng (stateful), bản sau có thể thiếu thông tin của khách.</p>
      <Day ds={['API thứ nhất|Lưu lượt giữ vào kho chung','Khách đặt cọc|Gửi mã đơn và thông tin xác thực','API thứ hai|Đọc kho và kiểm hạn giữ']}/>
      <Buoc n={2}><p>Ở cách không giữ phiên cục bộ (stateless), mỗi yêu cầu mang đủ thông tin để xử lý cùng dữ liệu chung. Đơn và số dư vẫn được lưu.</p></Buoc>
    </>),
    bai('hang-doi','Khách có thể nhận kết quả cọc trước khi thư đến',thay('16'),<>
      <p>Giả sử Brevo phản hồi chậm. Sau khi ghi nhận cọc, SCB có thể đưa việc gửi thư vào hàng đợi thông điệp (message queue). Tiến trình nền lấy việc ra làm khi sẵn sàng.</p>
      <Day ds={['API|Ghi cọc thành công','Hàng đợi|Giữ việc gửi xác nhận','Tiến trình nền|Gửi qua Brevo']}/>
      <Buoc n={2}><p>Nhật ký (logging) cho biết đơn nào gửi lỗi. Số đo (metrics) cho biết còn bao nhiêu thư đang chờ. Nhóm có thể tự động cảnh báo khi hàng đợi kéo dài.</p></Buoc>
    </>),
    bai('tong-ket','Thử tự thiết kế lại luồng hủy một đơn đã cọc','4–7, 25–32, 35–42',<>
      <p>Từ câu “Khách hủy đơn trước giờ chơi 12 giờ”, hãy vẽ ranh giới, chọn phần xử lý, tìm lớp, vẽ quan hệ rồi ghi cách gọi. Kiểm tra kết quả bằng số tiền cọc 78.000đ.</p>
      <Day ds={['Đơn|Cung cấp giờ chơi và tiền cọc','Chính sách|Tính hoàn 50%','Ví|Mỗi bên nhận 39.000đ','Observer|Cập nhật lịch và bảng đơn']}/>
      <Buoc n={2}><HoiNhanh hoi="Nếu đổi mức hoàn mà cả hai màn hình phải sửa công thức, cần xem lại điều gì?" dapAn="Công thức bị lặp. Đưa quy tắc về một nơi theo DRY. Hai màn hình chỉ nhận và hiển thị kết quả."/></Buoc>
    </>)
  ]
}
