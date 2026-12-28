import { Tang, MVC, HaiTruc, Api, Kho, MayChu, Ong } from './hinh'
import { SoDo, SoSanh, HoiNhanh, BaiMau, Thi, Buoc, useBuoc, C4 } from '../../khung'

const nfr = ['25h1/I.2a','25h1-tn/I.2a']
const tang = ['25h1/I.2b']
const ve = ['25h1/II.3a','25h1-tn/II.3a']
const lyDo = ['25h1/II.3b','25h1-tn/II.3b']
const tp = ['26h1/II.3']
const them = 'Bổ sung'
const thay = trang => 'Thiết kế kiến trúc, trang '+trang
const bai = (id,ten,trang,noiDung,thi=[],buoc=2) => ({
  id,ten,thi,buoc,noiDung,nguon:/^\d/.test(trang)?'Bài 6, trang '+trang:trang
})
const hop = (x,y,w,s,b=1) => {
  const [ten,phu] = s.split('|')
  return {x,y,w,h:108,ten,phu,b}
}

function Luong({day}){
  const dx=1200/day.length
  const nut=Object.fromEntries(day.map((s,i)=>[i,hop(i*dx+8,16,dx-56,s,i===day.length-1?2:1)]))
  const noi=day.slice(1).map((_,i)=>({tu:i,den:i+1}))
  return <SoDo w={1160} h={144} ten={day.join(' → ')} nut={nut} noi={noi}/>
}

function Coc(){
  const b=useBuoc()
  return <>
    <Tang/>
    <p>{[
      'Khách muốn cọc cho đơn 260.000đ. Trình duyệt gửi mã đơn.',
      'API kiểm tra người gửi có quyền đặt cọc cho đơn này không.',
      'Tầng nghiệp vụ kiểm tra hạn giữ chỗ và tính tiền cọc là 78.000đ.',
      'Tầng dữ liệu ghi việc chuyển tiền và đổi trạng thái đơn trong cùng một giao dịch.',
      'Khi dữ liệu đã lưu, nghiệp vụ nhận kết quả chuyển tiền thành công.',
      'API đóng gói trạng thái đơn và số dư mới để trả cho trình duyệt.',
      'Web hiện “Đã đặt cọc”. Nếu ghi tiền thất bại, khách phải nhận thông báo lỗi.'
    ][b-1]}</p>
  </>
}

function CaoDiem(){
  const b=useBuoc()
  return <SoDo ten="Cùng tăng lượt tìm sân, hai cách thêm bản chạy" w={1120} h={280}
    nut={{
      a:hop(8,8,244,'Một khối|Monolith'),b:hop(320,8,332,'Tìm + Đặt + Ví|Một lần triển khai'),
      c:hop(736,8,372,'Thêm cả khối|Tìm + Đặt + Ví',2),
      d:hop(8,164,244,'Vi dịch vụ|Microservices'),e:hop(320,164,332,'Tìm / Đặt / Ví|Triển khai độc lập'),
      f:hop(736,164,372,'Chỉ thêm bản Tìm|Đặt và Ví giữ nguyên',2)
    }} noi={[{tu:'a',den:'b'},{tu:'d',den:'e'},{tu:'b',den:'c',chay:b===2},{tu:'e',den:'f',chay:b===2}]}/>
}

function DuPhong(){
  const b=useBuoc()
  return <SoDo ten="Thêm đường phục vụ khi máy ứng dụng lỗi" h={256} w={1104}
    nut={{web:hop(8,72,208,'Trình duyệt'),lb:hop(316,72,308,'Bộ cân bằng tải|Chọn bản còn sống',2),
      a:hop(804,8,280,b===1?'API duy nhất':'API chính|Đang lỗi'),c:hop(804,140,280,'API dự phòng|Nhận yêu cầu',2)}}
    noi={b===1?[{tu:'web',den:'a'}]:[{tu:'web',den:'lb',chay:true},{tu:'lb',den:'a',net:true},{tu:'lb',den:'c',chay:true}]}/> 
}

function Zoom(){
  const b=useBuoc()
  return <><p>{[
    'Mức 1 (Context) khoanh ranh giới SCB. Khách hàng, chủ sân và Admin dùng hệ thống. Brevo gửi thư, OpenStreetMap cung cấp bản đồ. Hai dịch vụ này nằm ngoài SCB.',
    'Mức 2 (Container) mở hộp SCB. Web chạy trong trình duyệt, gọi API bằng REST/JSON kèm JWT để chứng minh phiên đăng nhập. API đọc ghi MariaDB. Container ở đây là ứng dụng hoặc kho dữ liệu chạy riêng.',
    'Mức 3 (Component) mở hộp API. Hãy tìm phần giữ chỗ, phần xử lý tiền và tiến trình nền nhả chỗ quá hạn. Chúng vẫn được triển khai chung. Phóng tiếp vào lớp là mức 4 (Code).'
  ][b-1]}</p>{b===3?<Api/>:<div style={{margin:"auto",zoom:0.9}}><C4 muc={b}/></div>}</>
}

function ThanhPhan(){
  return <SoDo w={1160} h={208} ten="Phụ thuộc trong API đặt cọc"
    vung={[{x:8,y:4,w:1144,h:200,ten:'API của SCB · phần đặt cọc'}]}
    nut={{dat:{...hop(48,52,296,'«component»|Đặt sân và giữ chỗ'),h:104},
      vi:{...hop(744,24,360,'«component»|Ví và dòng tiền',2),h:76},
      quyen:{...hop(744,116,360,'«component»|Xác thực và phân quyền',2),h:76}}}
    noi={[{tu:'dat',den:'vi',kieu:'phuThuoc',nhan:'chuyển cọc',qua:[[420,80],[420,64]]},
      {tu:'dat',den:'quyen',kieu:'phuThuoc',nhan:'kiểm quyền',qua:[[420,132],[420,156]]}]}/>
}

export default {
  id:'kien-truc', so:6, ten:'Thiết kế kiến trúc',
  tomTat:'Từ hai lượt đặt trùng giờ đến sơ đồ các khối, đường gọi và lý do chọn kiến trúc.',
  slides:[
    bai('trung','Hai khách cùng bấm đặt, ai giữ được sân?','1–5',<>
      <p>Cả hai trình duyệt đều thấy sân trống. Nếu mỗi máy tự quyết, cả hai khách đều có thể nhận xác nhận. SCB cần một nơi kiểm tra cả hai yêu cầu.</p>
      <Luong day={['Hai trình duyệt|Cùng chọn sân A lúc 18 giờ','API đặt sân|Gửi hai yêu cầu giữ chỗ','MariaDB|Chỉ nhận một lượt giữ hợp lệ']}/>
      <Buoc n={2}><p>Thiết kế kiến trúc xác định các thành phần chính (component), việc từng phần làm và cách chúng giao tiếp. Mô hình này nối yêu cầu với thiết kế chi tiết.</p></Buoc>
    </>),
    bai('mo-hinh','Một đường nối chưa cho biết hai khối trao đổi gì','5–9',<>
      <p>Với robot đóng gói, đội cơ khí cần biết ai ra lệnh cho tay máy. Sơ đồ khối giúp các nhóm phân công. Mỗi đường nối cần ghi rõ giao diện, dữ liệu và hướng gọi.</p>
      <Luong day={['Camera|Chụp vật','Nhận diện|Tìm vị trí','Điều khiển tay|Đưa tay tới vật','Kẹp|Gắp vật']}/>
      <Buoc n={2}><p>Kiến trúc phần mềm nhỏ chia một chương trình thành các thành phần. Kiến trúc hệ thống lớn mô tả nhiều hệ thống phân tán, có thể thuộc nhiều công ty. Nhóm dùng mô hình để xét yêu cầu chất lượng và tái sử dụng thiết kế.</p></Buoc>
    </>),
    bai('quyet-dinh','Nhóm chọn cách chia việc ngay khi làm rõ yêu cầu','10–13, 18–20',<>
      <p>Đặt sân giống đặt vé ở chỗ nhiều người tranh cùng một chỗ. Nhóm có thể mượn một cách tổ chức đã dùng ở nơi khác. Mỗi mẫu kiến trúc (architectural pattern) mô tả cấu trúc, khi nào dùng và cái giá phải trả.</p>
      <Luong day={['Chọn cấu trúc|Loại ứng dụng và mẫu nào phù hợp?','Chia mô-đun|Ai gọi ai, ai điều khiển?','Bố trí xử lý|Chạy ở máy hay lõi nào?','Ghi lại|Hình nào cho thấy đã đáp ứng yêu cầu?']}/>
      <Buoc n={2}><p>Đây là các quyết định có thể xét lại khi đặc tả đổi. Một hệ thống có thể kết hợp nhiều mẫu.</p></Buoc>
    </>),
    bai('chat-luong','Cùng chức năng đặt sân, mục tiêu chất lượng đổi cách chia khối','14',<>
      <p>“Cho khách tìm sân” nói hệ thống làm gì. “95% lượt tải trong 3 giây” đặt mức chất lượng cần đạt. Yêu cầu phi chức năng (NFR) chi phối <Thi>cách chia, nối và bố trí thành phần</Thi>.</p>
      <SoSanh cot={['Mục tiêu','Quyết định kiến trúc','Vì sao?']} hang={[
        ['Hiệu năng · Performance','Đặt các phần gọi nhau nhiều ở gần nhau.','Ít thời gian chờ mạng.'],
        ['Bảo mật · Security','Đặt ví ở tầng trong, kiểm quyền ở ngoài.','Khách không thể ghi thẳng vào ví.'],
        ['An toàn · Safety','Gom lệnh dừng máy vào ít khối.','Dễ kiểm tra các thao tác dễ gây tai nạn.'],
        {b:2,o:['Sẵn sàng · Availability','Bố trí bản chạy dự phòng.','Bản còn lại nhận việc khi một bản lỗi.']},
        {b:2,o:['Dễ bảo trì · Maintainability','Tách khối nhỏ có giao diện ổn định.','Có thể thay riêng cách tính giá.']}
      ]}/>
    </>,nfr),
    bai('du-phong','Nếu máy ứng dụng hỏng, yêu cầu sẽ đi đâu?','14',<>
      <p>Giả sử ban đầu nhóm chỉ cần chạy thử trên một máy. Khi phải phục hồi trong 5 phút, nhóm đề xuất <Thi>thêm bản dự phòng và chuyển yêu cầu sang bản còn hoạt động</Thi>.</p>
      <DuPhong/>
      <Buoc n={2}><p>Hình chỉ xét lỗi máy ứng dụng. Muốn biết có đạt 5 phút, nhóm phải thử gây lỗi và đo từ lúc gián đoạn tới khi khách đặt lại được.</p></Buoc>
    </>,nfr),
    bai('mau-nfr','Yêu cầu phi chức năng ảnh hưởng kiến trúc thế nào? Nêu hai ví dụ.','11–14',<BaiMau><ol>
      <li>Yêu cầu phi chức năng quy định chất lượng hệ thống phải đạt. Chúng chi phối việc chọn mẫu kiến trúc, <Thi>phân chia trách nhiệm, tổ chức giao tiếp và triển khai</Thi> các thành phần.</li>
      <li>Về hiệu năng, SCB cần hiển thị trang tìm sân trong 3 giây ở 95% lượt tải. Tôi đặt phần tìm sân gần cơ sở dữ liệu và gom các truy vấn để giảm số lượt chờ mạng.</li>
      <li>Về khả năng phục hồi, SCB cần hoạt động lại trong 5 phút sau lỗi. Tôi bố trí bản ứng dụng dự phòng trên máy khác và chuyển lưu lượng sang đó khi máy chính lỗi. Nhóm cần đo thời gian chuyển để kiểm chứng.</li>
    </ol></BaiMau>,nfr,1),
    bai('goc','Một lần cọc nối bốn góc nhìn trong mô hình 4+1','15–17 · Thiết kế kiến trúc, trang 3–4',<>
      <p>“+1” là kịch bản dùng để kiểm tra cả bốn hình. Chọn ca sử dụng đặt cọc (use case), rồi đặt từng câu hỏi dưới đây.</p>
      <SoSanh cot={['Góc nhìn','Câu hỏi với SCB','Sơ đồ UML']} hang={[
        ['Logical · logic','Đơn liên hệ với ví thế nào?','Class (lớp)'],
        ['Process · tiến trình','Khi chạy, ai trừ tiền trước khi báo thành công?','Sequence, communication, activity, state (tuần tự, giao tiếp, hoạt động, trạng thái)'],
        {b:2,o:['Development · phát triển','Mã nguồn chia gói nào, phần nào cần Ví?','Package, component (gói, thành phần)']},
        {b:2,o:['Physical · vật lý','Ứng dụng và dữ liệu chạy trên máy nào?','Deployment (triển khai)']}
      ]}/>
    </>),
    bai('zoom','C4 phóng từ toàn hệ thống vào bên trong API',them,<Zoom/>,[],3),
    bai('doi-chieu','C4 đổi độ chi tiết, còn 4+1 đổi câu hỏi',them,<>
      <p>C4 cho thấy Đặt sân cần Ví. Góc nhìn tiến trình giải thích hai yêu cầu cọc đồng thời được xử lý ra sao.</p>
      <HaiTruc/>
      <Buoc n={2}><HoiNhanh hoi="Mức Container có cho biết API chạy trên mấy máy không?" luaChon={['Có','Không']} dapAn="Không. Container chỉ ra đơn vị chạy như API. Sơ đồ triển khai cho biết số máy và vị trí từng bản chạy."/></Buoc>
    </>),
    bai('mvc','Đổi từ lịch ngày sang lịch tuần có cần sửa cách đặt sân?','21–23',<>
      <p>Trong MVC, View chuyển thao tác cho Controller. Controller kiểm tra đầu vào, chọn màn hình và yêu cầu Model cập nhật lịch. Model giữ dữ liệu và quy tắc đặt sân.</p>
      <MVC/>
      <Buoc n={2}><p>Hai lịch dùng chung Model. MVC dễ thêm cách hiển thị, nhưng tốn mã nối cho biểu mẫu đơn giản.</p></Buoc>
    </>),
    bai('phan-tang','Yêu cầu đi xuống từng tầng, kết quả quay lên','24–28',<>
      <p>Trong kiến trúc phân tầng (Layered Architecture), <Thi>mỗi tầng gom các chức năng liên quan và cung cấp dịch vụ cho tầng trên</Thi>. Ở cách chia chặt, mỗi tầng chỉ gọi tầng ngay dưới. Bấm tiếp để theo dõi một lần cọc.</p>
      <Coc/>
    </>,tang,7),
    bai('doi-tang','Giữ nguyên giao diện thì nhóm có thể thay từng tầng','24–28',<>
      <p>LIBSYS tra nhiều kho thư viện. Như hệ thống học trực tuyến iLearn, nó có thể phát triển dần từ dịch vụ lõi. Giao diện giữa hai tầng quy định cách gọi và kết quả trả về.</p>
      <Tang thuVien/>
      <Buoc n={2}><HoiNhanh hoi="Đổi cách gọi tầng tìm kiếm thì phải sửa đâu?" dapAn="Tầng quản lý biểu mẫu gọi nó trực tiếp. Nếu trình duyệt gọi tắt, nó cũng phải sửa."/></Buoc>
    </>,tang),
    bai('mau-tang','Phân tầng có đặc điểm, ưu và khuyết điểm gì? Khi nào nên dùng?','24–28',<BaiMau><ol>
      <li>Đặc điểm. Mỗi tầng gom chức năng liên quan, dùng dịch vụ tầng dưới và phục vụ tầng trên. Tầng thấp nhất cung cấp dịch vụ lõi.</li>
      <li>Ưu điểm. Nhóm có thể <Thi>thay từng tầng nếu giữ giao diện</Thi>, phát triển dần và kiểm quyền ở nhiều tầng để tăng độ tin cậy.</li>
      <li>Khuyết điểm. <Thi>Ranh giới khó tách</Thi> nên tầng trên dễ gọi tắt. Mỗi tầng phải diễn giải yêu cầu, làm tăng thời gian xử lý.</li>
      <li>Tình huống 1. Khi thêm trang đặt sân cho hệ thống cũ, nhóm giữ tầng nghiệp vụ và xây giao diện mới bên trên.</li>
      <li>Tình huống 2. Khi nhiều nhóm cùng phát triển, mỗi nhóm phụ trách một tầng và thống nhất cách gọi để làm song song.</li>
    </ol></BaiMau>,tang,1),
    bai('kho','Các công cụ có thể trao đổi qua một kho chung','29–31',<>
      <p>Trong môi trường lập trình (IDE), trình sửa mã và bộ sinh báo cáo có thể dùng chung dữ liệu dự án. Với mẫu Repository, các phần đọc ghi một kho trung tâm thay vì tự giữ bản riêng rồi gửi cho nhau.</p>
      <Kho/>
      <Buoc n={2}><p>Cách này hợp với dữ liệu lớn, lưu lâu và cần sao lưu nhất quán. Các phần ít phụ thuộc nhau, nhưng kho khó phân tán, có thể nghẽn và khi hỏng sẽ ảnh hưởng tất cả.</p></Buoc>
    </>),
    bai('may-chu','Nhiều máy khách có thể gọi chung một dịch vụ','32–34',<>
      <p>Máy khách (client) hỏi máy chủ (server) danh mục để lấy địa chỉ, rồi yêu cầu máy chủ video gửi phim qua mạng. Hai vai trò có thể chạy cùng máy.</p>
      <MayChu/>
      <Buoc n={2}><p>Nhiều khách dùng chung dịch vụ. Có thể thêm máy khi tải tăng. Tốc độ tùy mạng. Một máy lỗi có thể làm ngừng dịch vụ. Nhiều chủ quản khó phối hợp.</p></Buoc>
    </>),
    bai('ong','Đầu ra của công đoạn trước nuôi công đoạn sau','35–37',<>
      <p>Khi đối soát hóa đơn, mỗi bộ lọc (filter) biến đổi dữ liệu. Đường ống (pipe) chuyển kết quả sang bước kế tiếp. Khoản đã trả sinh biên nhận, khoản quá hạn sinh thư nhắc.</p>
      <Ong/>
      <Buoc n={2}><p>Nhóm dễ thêm, dùng lại hoặc chạy song song các bước độc lập nếu thống nhất định dạng. Đổi định dạng tốn công chuyển dữ liệu. Cách này hợp xử lý theo lô hơn màn hình tương tác.</p></Buoc>
    </>),
    bai('chia','Chia theo kỹ thuật hay theo nghiệp vụ sẽ đổi nơi sửa mã',thay('5'),<>
      <p>Muốn đổi cách hoàn cọc, Tuân cần tìm những phần nào? Cùng một thay đổi có thể chạm tới ba thư mục hoặc chỉ một, tùy cách nhóm gom mã.</p>
      <SoSanh cot={['Cách chia','Mã nằm ở đâu?','Khi đổi cách hoàn cọc']} hang={[
        ['Theo kỹ thuật (technical partitioning)','Giao diện, nghiệp vụ và truy cập dữ liệu ở ba nhóm riêng.','Nếu đổi cả biểu mẫu, công thức và cách lưu, phải mở ba nhóm.'],
        {b:2,o:['Theo nghiệp vụ (domain partitioning)','Đặt sân, Ví và Hủy đơn có nhóm mã riêng.','Có thể sửa trong Hủy đơn nếu hợp đồng chuyển tiền với Ví giữ nguyên.']}
      ]}/>
      <Buoc n={2}><p>Cả hai cách vẫn có thể dùng chung MariaDB và phát hành chung một ứng dụng.</p></Buoc>
    </>),
    bai('cao-diem','Giờ cao điểm chỉ có lượt tìm sân tăng, cần thêm gì?',thay('6–9'),<>
      <p>SCB đóng gói cả API thành một khối (monolith). Giả sử phần tìm sân quá tải và nhóm chọn thêm bản chạy. Hãy so với phương án tách thành các dịch vụ nhỏ triển khai độc lập (microservices).</p>
      <div style={{width:"84%",margin:"auto"}}><CaoDiem/></div>
      <Buoc n={2}><p>Một khối dễ phát hành cùng nhau. Tách dịch vụ giúp tăng riêng năng lực tìm kiếm, nhưng nhóm phải xử lý lỗi mạng và phối hợp dữ liệu giữa các dịch vụ.</p></Buoc>
    </>),
    bai('dieu-phoi','Cổng chọn dịch vụ, bộ cân bằng tải chọn bản chạy',thay('2, 7–9'),<>
      <p>Giả sử tách SCB thành vi dịch vụ. Cổng API (API gateway) đọc đường dẫn để chuyển yêu cầu đến đúng dịch vụ. Bộ cân bằng tải (load balancer) chia yêu cầu giữa các bản đang hoạt động.</p>
      <Luong day={['Web|Tìm sân','Cổng API|Chọn dịch vụ Tìm','Cân bằng tải|Chọn bản còn rảnh','Tìm sân|Bản thứ hai trả lịch']}/>
      <Buoc n={2}><p>Bộ cân bằng tải cũng có thể đứng trước nhiều bản của cổng. Nhóm cần biết địa chỉ dịch vụ, quản lý cấu hình, kiểm quyền, ghi nhật ký và theo dõi lỗi từng bản.</p></Buoc>
    </>),
    bai('su-kien','Đơn đã cọc có thể báo tin cho nhiều nơi',thay('2, 8–9'),<>
      <p>Giả sử cần gửi thư và thống kê sau khi cọc. Đặt sân phát tin “Đã cọc” lên kênh sự kiện chung (event bus). Mỗi bên quan tâm đăng ký nhận loại tin đó và tự xử lý.</p>
      <SoDo w={1248} h={248} ten="Một sự kiện đến hai bên đăng ký" nut={{
        dat:hop(8,68,272,'Đặt sân|Đã ghi giao dịch'),bus:hop(472,68,272,'Event bus|Đơn đã cọc'),
        thu:hop(952,8,272,'Gửi thư|Gọi Brevo',2),tk:hop(952,132,272,'Thống kê|Đếm lượt cọc',2)
      }} noi={[{tu:'dat',den:'bus'},{tu:'bus',den:'thu',chay:true},{tu:'bus',den:'tk',chay:true}]}/>
      <Buoc n={2}><HoiNhanh hoi="Thêm bên nhận tin có cần sửa Đặt sân?" dapAn="Không, nếu sự kiện đã đủ dữ liệu. SCB hiện gửi thư nền trực tiếp, hình này là phương án mở rộng."/></Buoc>
    </>),
    bai('ung-dung','Cách nhận việc gợi ý kiến trúc ứng dụng','38–42',<>
      <p>Những ứng dụng cùng loại thường có cấu trúc giống nhau. Nhóm dùng kiến trúc tổng quát làm điểm xuất phát, rà việc còn thiếu, chia việc và thống nhất tên gọi khi tìm phần có thể dùng lại.</p>
      <SoSanh cot={['Loại ứng dụng','Điều gì kích hoạt xử lý?','Ví dụ']} hang={[
        ['Xử lý dữ liệu theo lô','Cả tập dữ liệu chạy một lượt, không cần người can thiệp.','Đối soát cuối ngày'],
        ['Xử lý giao tác','Người dùng yêu cầu đọc hoặc cập nhật dữ liệu.','Đặt chỗ, mua hàng'],
        {b:2,o:['Xử lý sự kiện','Một thay đổi từ môi trường cần phản ứng.','Nhận tin đã cọc']},
        {b:2,o:['Xử lý ngôn ngữ','Hệ thống đọc và hiểu câu lệnh.','Trình dịch, thông dịch lệnh']}
      ]}/>
    </>),
    bai('giao-tac','Một lần rút tiền gồm nhiều bước cùng phục vụ một mục tiêu','43–45',<>
      <p>Với khách, một giao tác (transaction) là chuỗi thao tác để đạt một mục tiêu, kể cả chỉ tra chuyến bay London đi Paris. Nhiều yêu cầu đến độc lập. Bộ quản lý giao tác điều phối việc đọc ghi cơ sở dữ liệu.</p>
      <Luong day={['ATM nhận thẻ|Kiểm thẻ và chọn dịch vụ','Ứng dụng|Kiểm số dư','Quản lý giao tác|Ghi số dư mới vào kho','ATM trả kết quả|Nhả tiền, trả thẻ, in phiếu']}/>
      <Buoc n={2}><p>Với SCB, chuyển cọc và đổi trạng thái đơn phải cùng thành công hoặc cùng được hoàn tác.</p></Buoc>
    </>),
    bai('thong-tin','Hệ thống thông tin đặt các tầng trước kho dữ liệu chung','46–50',<>
      <p>Trong hệ thống hồ sơ bệnh nhân MHC-PMS, bác sĩ đăng nhập trước khi xem hồ sơ. Máy chủ kiểm vai trò và dữ liệu nhập trước khi cho phép truy vấn, sửa, xuất báo cáo hoặc nhập dữ liệu.</p>
      <Luong day={['Trình duyệt|Hiện biểu mẫu','Máy chủ web|Nhận và trả yêu cầu','Máy ứng dụng|Kiểm quyền, tra hồ sơ','Máy dữ liệu|Quản lý giao tác']}/>
      <Buoc n={2}><p>Trang thương mại điện tử cũng dùng cấu trúc này. Tầng ứng dụng giữ giỏ qua nhiều lần thêm hàng, rồi thanh toán chung và lên lịch giao.</p></Buoc>
    </>),
    bai('ngon-ngu','Trình dịch phải hiểu câu lệnh trước khi sinh mã','51–56',<>
      <p>Hệ xử lý ngôn ngữ đổi đầu vào tự nhiên hoặc hình thức sang cách biểu diễn khác. Từ điển xử lý từ, còn trình biên dịch xử lý cả chương trình. Với câu “x = 2”, chữ x có được khai báo chưa?</p>
      <Luong day={['Từ vựng|Tách x, =, 2','Cú pháp|Dựng cây phép gán','Ngữ nghĩa|Tra tên x và kiểm kiểu','Sinh mã|Duyệt cây, tạo lệnh']}/>
      <Buoc n={2}><p>Các bước nối kiểu pipe and filter. Bảng ký hiệu lưu tên biến. Bộ tối ưu có thể đọc bảng này và cây cú pháp từ kho chung. Bộ thông dịch lần lượt lấy và thực hiện lệnh.</p></Buoc>
    </>),
    bai('de-xuat','Khi thi, hãy lần theo một việc trước khi vẽ',them,<>
      <p>Đầu tiên, gạch dưới <Thi>ai dùng, việc chính, dữ liệu cần giữ và ràng buộc chất lượng</Thi>. Với SCB, khách đặt sân qua web và hai người không được giữ trùng. Ta cần một nơi kiểm tra chung.</p>
      <Luong day={['Khách hàng|Chọn giờ','Web|Gửi mã sân và giờ','API|Kiểm quyền và giữ chỗ','MariaDB|Chặn lượt giữ trùng']}/>
      <Buoc n={2}><p>Viết đề xuất ngay trên hình. “Tôi chọn client-server. Server là một khối phân tầng dùng chung MariaDB.” Vẽ ranh giới, đặt tên khối, thêm hướng gọi và ghi dữ liệu trao đổi. Thử lần ngược kết quả về khách.</p></Buoc>
      <p><a href="#/luyen-de">Lời giải từng đề ở bài Luyện đề</a></p>
    </>,ve),
    bai('component','Đề hỏi component diagram thì mở hộp API ra sao?',them,<>
      <p>Khoanh phạm vi và mô tả nhiệm vụ của từng «component». Vẽ <Thi>mũi tên nét đứt từ bên cần đến bên cung cấp</Thi>. Ghi tên thao tác trên đường nối.</p>
      <ThanhPhan/>
      <Buoc n={2}><p>Đặt sân kiểm hạn đơn, nhờ Xác thực kiểm chủ đơn rồi gọi Ví chuyển cọc và ghi giao dịch.</p></Buoc>
      <p><a href="#/luyen-de">Lời giải từng đề ở bài Luyện đề</a></p>
    </>,tp),
    bai('ly-do','Hai lý do phải giải thích được hai quyết định trên hình',them,<>
      <p>Mỗi lý do cần nối <Thi>yêu cầu của đề với một khối và cơ chế đáp ứng</Thi>. Nếu đề thiếu chỉ tiêu, hãy ghi rõ giả định. Đừng tự gán số của SCB cho đề khác.</p>
      <Luong day={['Lý do 1|Hai khách tranh một giờ','MariaDB dùng chung|Ràng buộc duy nhất cho lượt giữ','Kết quả|Chỉ một khách giữ thành công']}/>
      <Buoc n={2}><Luong day={['Lý do 2|Cần bảo vệ ví','API và tầng nghiệp vụ|Kiểm chủ đơn trước khi chuyển','Kết quả|Khách không thể cọc bằng ví người khác']}/></Buoc>
      <p><a href="#/luyen-de">Lời giải từng đề ở bài Luyện đề</a></p>
    </>,lyDo),
    bai('tong-ket','Hãy thử kể lại đường đi của một yêu cầu đặt sân','3–20, 24–34',<>
      <p>Che sơ đồ rồi tự vẽ từ trí nhớ. Bắt đầu ở trình duyệt, mở máy chủ thành các tầng, tìm chỗ chặn đơn trùng. Với mỗi đường nối, nói rõ bên nào cần gì ở bên kia.</p>
      <Luong day={['Client-server|Ai gọi ai?','Phân tầng|Tầng nào quyết định?','Kho chung|Ai giữ dữ liệu?','NFR|Nếu khối này lỗi thì sao?']}/>
      <Buoc n={2}><HoiNhanh hoi="Một hệ thống vừa client-server vừa phân tầng vừa một khối có mâu thuẫn không?" dapAn="Không. Ba cách mô tả lần lượt nói về giao tiếp, cấu trúc bên trong và đơn vị triển khai của server."/></Buoc>
    </>)
  ]
}
