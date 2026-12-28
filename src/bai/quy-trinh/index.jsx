import { Buoc, Nho, ViDu, Thi, SoSanh, SoDo, HoiNhanh, BaiMau } from '../../khung'
import { ThacNuoc, XoanOc, KhoiLuong } from './hinh'

const viec = '25h1-tn/I.1a', kho = '25h1-tn/I.1b'
const keHoach = '23h2/I.1a', thac = '23h2/I.1b', honKem = '24h1/I.1a'
const scrum = '23h1/I.2b', tienHoa = '22h3-b/1b'

function mau(id, ten, ma, nguon, children) {
  return { id, ten, thi:[ma], nguon, buoc:2, noiDung:<BaiMau>{children}</BaiMau> }
}

// Tô đúng hoạt động đang học. Các đoạn nối biểu thị vị trí trong bài, không ép thứ tự thực hiện.
function BonViec({ muc }) {
  const ten = ['Đặc tả', 'Phát triển', 'Thẩm định', 'Cải tiến']
  return <ol className="qt-bon-viec" aria-label="Bốn hoạt động của quy trình">
    {ten.map((t,i)=><li key={t} aria-current={muc===i+1?'step':undefined}>
      <span>{i+1}</span>{t}
    </li>)}
  </ol>
}

function DayViec({ ten, viec }) {
  const rong = viec.length===3 ? 372 : viec.length===4 ? 280 : 196
  const cao = viec.some(v=>v.phu) ? 144 : 112
  const nut = Object.fromEntries(viec.map((v,i)=>[
    i, { x:8+rong*i,y:8,w:rong-40,h:cao,loai:i===viec.length-1?'nhan':'thuong',
      ...(typeof v==='string'?{ten:v}:v) },
  ]))
  const noi = viec.slice(1).map((_,i)=>({tu:i,den:i+1}))
  return <SoDo ten={ten} w={rong*viec.length-24} h={cao+16} nut={nut} noi={noi}/>
}

export default {
  id:'quy-trinh', so:2, ten:'Quy trình phần mềm',
  tomTat:'Từ chuyện đặt trùng sân, chọn cách làm phần mềm và ứng phó khi yêu cầu đổi.',
  slides:[
    {
      id:'trung-lich', ten:'Hai khách cùng đặt một sân, nhóm bắt đầu từ đâu?',
      nguon:'Bài 2, trang 1–4 · Quy trình phần mềm, trang 1–3', buoc:3,
      noiDung:<>
        <div className="mo-bai"><div>
        <p>Một nhóm gọi điện, nhóm kia nhắn Zalo. Lúc 19 giờ, cả hai cùng đến nhận một sân cầu lông.</p>
        <Buoc n={2}><ViDu ten="SCB · Sport Court Booking">
          Nhóm Hậu làm web đặt sân để khách xem giờ trống ngay trên điện thoại.
        </ViDu></Buoc>
        <Buoc n={3}><Nho>Trước khi Tuân viết mã, nhóm phải chốt ai được giữ sân.</Nho></Buoc>
        </div>
        <svg className="san" width="332" height="322" viewBox="0 0 332 322" aria-label="Hai nhóm đặt cùng sân lúc 19 giờ" role="img">
          <g stroke="var(--xanh)" strokeWidth="2" fill="var(--nhat)">
            <path d="M74 20H258L316 245H16Z"/>
            <path d="M89 20 40 245M243 20l49 225M69 39H263M56 88H276M41 147H291M24 218H308M166 20V88M166 147V245"/>
            <path d="M37 116H295M37 80v36M295 80v36M37 82H295v20H37Z" fill="var(--giay)"/>
            <path d="M38 92H294" strokeDasharray="2 4"/>
          </g>
          <g fontSize="17" fontWeight="600" fill="currentColor" textAnchor="middle">
            <rect x="4" y="34" width="134" height="46" fill="var(--giay)" stroke="currentColor" rx="6"/>
            <text x="71" y="63">Gọi điện · 19h</text>
            <rect x="206" y="156" width="122" height="46" fill="var(--giay)" stroke="currentColor" rx="6"/>
            <text x="267" y="185">Zalo · 19h</text>
            <text x="166" y="286">Một sân, hai lượt đặt</text>
          </g>
        </svg></div>
      </>,
    },
    {
      id:'mo-ta', ten:'Quy trình nói rõ ai làm gì, khi nào thì xong',
      nguon:'Bài 2, trang 4–5 · Quy trình phần mềm, trang 2–3', buoc:2,
      noiDung:<>
        <p>Hậu hỏi chủ sân muốn giữ chỗ bao lâu. Tuân dựa vào câu trả lời để viết hàm giữ chỗ. Cách nhóm tổ chức các hoạt động để xây dựng phần mềm gọi là quy trình phần mềm (software process).</p>
        <SoDo w={960} h={112} ten="Điều kiện trước, trách nhiệm và kết quả" nut={{
          dau:{x:4,y:12,w:248,h:88,ten:'Điều kiện trước',phu:'Đã chốt luật giữ chỗ'},
          lam:{x:352,y:12,w:256,h:88,ten:'Tuân viết hàm',loai:'nhan',phu:'Giữ chỗ tối đa 10 phút'},
          cuoi:{x:708,y:12,w:248,h:88,ten:'Sản phẩm',phu:'Hàm đã qua kiểm thử',b:2},
        }} noi={[{tu:'dau',den:'lam'},{tu:'lam',den:'cuoi',chay:true,b:2}]}/>
        <Buoc n={2}><Nho>Mô hình quy trình (process model) lược bớt chi tiết để thể hiện một góc nhìn. Ở đây, Tuân chịu trách nhiệm viết hàm. Hàm là sản phẩm, còn việc hàm vượt qua các ca thử là điều kiện sau.</Nho></Buoc>
      </>,
    },
    mau('bon-hoat-dong','Mọi quy trình phát triển phần mềm đều có những hoạt động nào?',viec,'Bài 2, trang 4, 20–21',
      <ol>
        <li><strong><Thi>Đặc tả</Thi></strong>Nhóm xác định phần mềm phải làm gì và tuân theo những ràng buộc nào. Ví dụ, SCB chỉ giữ chỗ tối đa 10 phút.</li>
        <li><strong><Thi>Phát triển</Thi></strong>Nhóm thiết kế cấu trúc hệ thống rồi viết mã để biến đặc tả thành chương trình chạy được.</li>
        <Buoc n={2}>
          <li><strong><Thi>Thẩm định</Thi></strong>Nhóm kiểm tra xem sản phẩm có đáp ứng nhu cầu thật của người dùng hay không. Ví dụ, khách có đặt được sân mà không bị trùng lịch không?</li>
          <li><strong><Thi>Cải tiến</Thi></strong>Khi nhu cầu thay đổi, nhóm sửa phần mềm đang dùng, chẳng hạn bổ sung cách tính giá ngày lễ.</li>
        </Buoc>
      </ol>),
    mau('phan-biet-ke-hoach','Quy trình hoạch định sẵn và linh hoạt khác nhau ở đâu?',keHoach,'Bài 2, trang 6–7',
      <ol>
        <li><strong>Hoạch định sẵn</strong>Trong quy trình hoạch định sẵn (plan-driven), nhóm <Thi>lập kế hoạch trước cho mọi hoạt động</Thi>. Người quản lý so kết quả thực tế với các mốc đã định để đánh giá tiến độ.</li>
        <Buoc n={2}>
          <li><strong>Linh hoạt</strong>Trong quy trình linh hoạt (agile), nhóm <Thi>lập và điều chỉnh kế hoạch qua từng vòng</Thi>. Phản hồi của khách hàng giúp nhóm chọn việc ưu tiên cho vòng sau.</li>
          <li><strong>Trong thực tế</strong>Tuỳ dự án, nhóm có thể kết hợp cả hai cách. Chẳng hạn, nhóm chốt ngày bàn giao SCB từ đầu nhưng chọn tính năng cần làm sau mỗi lần chủ sân dùng thử.</li>
        </Buoc>
      </ol>),
    {
      id:'thac-nuoc', ten:'Phát hiện sai càng muộn, càng phải quay lại nhiều bậc',
      nguon:'Bài 2, trang 8–11, 34', thi:[thac], buoc:2, noiDung:<ThacNuoc/>,
    },
    mau('chon-thac-nuoc','Thác nước có những pha nào, ưu nhược điểm gì và khi nào nên dùng?',thac,'Bài 2, trang 8–11',
      <div className="qt-thac">
        <div>
          <h3>Thác nước (Waterfall) hoạch định sẵn năm pha</h3>
          <ol>
            <li><strong>Xác định yêu cầu.</strong>Nhóm chốt chức năng và các ràng buộc với khách hàng.</li>
            <li><strong>Thiết kế.</strong>Nhóm xác định kiến trúc hệ thống và cách các thành phần phối hợp.</li>
            <li><strong>Lập trình và kiểm thử đơn vị.</strong>Lập trình viên viết mã rồi thử riêng từng đơn vị.</li>
            <li><strong>Tích hợp và kiểm thử hệ thống.</strong>Nhóm ghép các phần và kiểm tra toàn hệ thống theo đặc tả.</li>
            <li><strong>Vận hành và bảo trì.</strong>Nhóm triển khai, sửa lỗi và cập nhật phần mềm.</li>
          </ol>
        </div>
        <Buoc n={2}><div className="qt-danh-gia">
          <section><h3>Ưu điểm</h3>Nhóm <Thi>hoàn tất từng pha theo thứ tự</Thi> nên dễ theo dõi tiến độ và phối hợp từ xa.</section>
          <section><h3>Nhược điểm</h3>Nếu yêu cầu đổi muộn, nhóm phải sửa lại nhiều pha, tốn thời gian và chi phí.</section>
          <section><h3>Khi nào dùng?</h3>Khi <Thi>yêu cầu đã rõ và ít thay đổi</Thi> trong suốt dự án. Dự án thương mại hay đổi yêu cầu thường không phù hợp.</section>
        </div></Buoc>
      </div>),
    {
      id:'hinh-thuc', ten:'Từ đặc tả toán học có thể tạo ra chương trình',
      nguon:'Bài 2, trang 12 · Quy trình phần mềm, trang 4', buoc:2,
      noiDung:<>
        <p>Giả sử cửa tàu còn mở. Làm sao chắc rằng chương trình sẽ không cho tàu chạy? Tuyến metro 14 và tàu tự động ở sân bay CDG tại Paris là hai ví dụ về hệ thống cần độ an toàn cao.</p>
        <DayViec ten="Minh hoạ cách chuyển một quy tắc an toàn thành mã" viec={[
          {ten:'Quy tắc an toàn',phu:'Tàu chỉ được chạy khi mọi cửa đã đóng.'},
          {ten:'Đặc tả bằng toán',phu:'Cho phép chạy ⇒ mọi cửa đã đóng',b:2},
          {ten:'Chương trình',phu:'Từng phép biến đổi phải bảo toàn quy tắc.',b:2},
        ]}/>
        <Buoc n={2}><Nho>Đó là phát triển hình thức (formal development), một biến thể thác nước cho hệ thống cần độ tin cậy hoặc bảo mật cao. Nhóm có thể đặc tả bằng Z, VDM hoặc B-Method.</Nho></Buoc>
      </>,
    },
    {
      id:'tung-ban', ten:'Mỗi bản dùng thử giúp nhóm biết nên sửa gì tiếp',
      nguon:'Bài 2, trang 7, 13–16, 21', thi:[tienHoa], buoc:3,
      noiDung:<>
        <p>Chủ sân phải mở từng sân mới thấy giờ trống. Sau khi nghe góp ý, Đăng đưa lịch lên trang tìm kiếm.</p>
        <SoDo w={984} h={112} ten="Các phiên bản SCB" nut={{
          a:{x:8,y:12,w:212,h:88,ten:'Bản đầu',phu:'Tìm sân'},
          b:{x:384,y:12,w:212,h:88,ten:'Bản giữa',phu:'Xem giờ trống',b:2},
          c:{x:760,y:12,w:212,h:88,ten:'Bản hoàn chỉnh',phu:'Đặt và cọc',b:3,loai:'nhan'},
        }} noi={[{tu:'a',den:'b',nhan:'Góp ý',chay:true},{tu:'b',den:'c',nhan:'Thử lại',chay:true}]}/>
        <Buoc n={2}><p>Phát triển dần dần (incremental development) <Thi>đan xen đặc tả, phát triển và thẩm định</Thi>. Nhóm có thể lập kế hoạch trước hoặc điều chỉnh qua từng vòng.</p></Buoc>
        <Buoc n={3}><Nho>Nhóm có thể giao sớm từng phần và đỡ tốn công sửa nhờ khách góp ý. Nếu liên tục thêm tính năng, nhóm khó theo dõi tiến độ và mã dễ rối.</Nho></Buoc>
      </>,
    },
    mau('tien-hoa','Mô hình tiến hoá có đặc điểm gì và phù hợp với dự án nào?',tienHoa,'Bài 2, trang 13–16, 45–48 · Khái quát mô hình tiến hoá (Bổ sung)',
      <ol>
        <li><strong>Cách phát triển</strong>Với mô hình tiến hoá (evolutionary model), nhóm phát triển qua nhiều vòng. Từ yêu cầu sơ bộ, nhóm làm bản đầu cho khách hàng dùng thử.</li>
        <li><strong>Cách cải tiến</strong>Nhóm <Thi>lấy phản hồi rồi sửa và bổ sung từng phiên bản</Thi> cho đến khi sản phẩm đáp ứng nhu cầu. Đặc tả, phát triển và thẩm định đan xen trong quá trình này.</li>
        <Buoc n={2}>
          <li><strong>Dự án phù hợp</strong>Mô hình hợp với dự án có <Thi>yêu cầu chưa rõ hoặc thường thay đổi</Thi>, nhất là khi người dùng phải thử mới biết mình cần gì. Ví dụ, chủ sân thử lịch mới biết cần xem giờ trống trước giá. Nếu dự án lớn có nhiều rủi ro, nhóm có thể dùng xoắn ốc để xử lý từng rủi ro qua các vòng.</li>
        </Buoc>
      </ol>),
    mau('uu-khuyet','Cách phát triển truyền thống và linh hoạt có ưu, nhược điểm gì?',honKem,'Bài 2, trang 6–7, 10–11, 14–16, 41–42',
      <ol>
        <li><strong>Truyền thống</strong><b>Ưu điểm.</b> Nhóm lập kế hoạch từ đầu. Các mốc bàn giao rõ ràng giúp người quản lý <Thi>dễ theo dõi tiến độ</Thi> và phối hợp nhiều nhóm.</li>
        <li><strong>Truyền thống</strong><b>Nhược điểm.</b> Khách hàng thường thấy sản phẩm chạy được khá muộn. Khi yêu cầu đổi, nhóm phải sửa cả thiết kế, mã và ca kiểm thử.</li>
        <Buoc n={2}>
          <li><strong>Linh hoạt</strong><b>Ưu điểm.</b> Nhóm <Thi>cho khách đánh giá từng phần</Thi> và điều chỉnh ưu tiên sớm nên ít tốn công làm lại.</li>
          <li><strong>Linh hoạt</strong><b>Nhược điểm.</b> Khi phạm vi thay đổi, nhóm khó dự báo tiến độ toàn dự án. Nếu chỉ thêm chức năng mà ít chỉnh lại thiết kế, cấu trúc phần mềm dễ rối.</li>
        </Buoc>
      </ol>),
    mau('waterfall-scrum','Waterfall và Scrum khác nhau ở những điểm nào?',scrum,'Bài 2, trang 6–11 · Scrum (Bổ sung)',
      <ol>
        <li><strong>Kế hoạch</strong>Waterfall lập kế hoạch cho toàn dự án từ đầu. Với Scrum, nhóm chọn việc ưu tiên cho mỗi <Thi>Sprint</Thi>, tức một vòng làm việc ngắn có thời hạn cố định.</li>
        <li><strong>Cách làm</strong>Waterfall <Thi>hoàn thành lần lượt từng pha</Thi>. Trong một Sprint, nhóm Scrum có thể phân tích, thiết kế, viết mã và kiểm thử cùng một tính năng.</li>
        <Buoc n={2}>
          <li><strong>Sản phẩm</strong>Waterfall thường bàn giao hệ thống sau pha kiểm thử. Với Scrum, mỗi Sprint tạo ra <Thi>phần sản phẩm tăng thêm dùng được</Thi>.</li>
          <li><strong>Phản hồi</strong>Với Waterfall, đổi yêu cầu muộn có thể buộc nhóm làm lại nhiều pha. Với Scrum, nhóm cùng các bên liên quan xem kết quả mỗi Sprint để điều chỉnh việc tiếp theo.</li>
        </Buoc>
      </ol>),
    {
      id:'tai-su-dung', ten:'Tìm phần có sẵn trước khi tự xây',
      nguon:'Bài 2, trang 7, 17–19', buoc:3,
      noiDung:<>
        <p>SCB gọi từ xa dịch vụ web Brevo để gửi email xác nhận. Với phần việc khác, nhóm có thể dùng gói đối tượng có sẵn trong .NET, J2EE hoặc cấu hình một phần mềm đóng gói.</p>
        <Buoc n={2}><DayViec ten="Phát triển hướng tái sử dụng" viec={['Đặc tả yêu cầu','Tìm và phân tích thành phần','Điều chỉnh yêu cầu','Thiết kế với phần có sẵn','Viết mã và tích hợp','Thẩm định hệ thống']}/></Buoc>
        <Buoc n={3}><Nho>Khi phát triển hướng tái sử dụng (reuse-oriented), nhóm phải xem phần có sẵn làm được gì rồi mới chốt thiết kế. Cách này phổ biến trong phần mềm thương mại, dù nhóm hoạch định sẵn hay làm linh hoạt.</Nho></Buoc>
      </>,
    },
    {
      id:'cots', ten:'Phí mua thấp chưa chắc tổng chi phí đã thấp',
      nguon:'Bài 2, trang 18–19 · Quy trình phần mềm, trang 5–6', buoc:3,
      noiDung:<>
        <p>COTS (Commercial Off-The-Shelf) là phần mềm thương mại bán sẵn.</p>
        <SoSanh cot={['Cân nhắc','Thuận lợi của COTS','Điều phải kiểm tra']} hang={[
          ['Chi phí','Nhiều khách hàng cùng chia sẻ chi phí phát triển.','Tổng chi phí sở hữu (TCO) còn gồm phí bản quyền, cấu hình và bảo trì.'],
          {b:2,o:['Triển khai','Cài đặt và cấu hình nhanh giúp rút ngắn thời gian triển khai.','Nhóm có thể phải đổi cách làm việc và khó tích hợp nếu API thiếu tài liệu.']},
          {b:2,o:['Sửa lỗi','Đông người dùng giúp sớm phát hiện lỗi.','Thiếu mã nguồn, nhóm khó tuỳ biến sâu.']},
          {b:3,o:['Lâu dài','Nhà cung cấp hỗ trợ, viết tài liệu và phát hành bản nâng cấp.','Nhóm lệ thuộc nhà cung cấp. Bản sửa riêng (MOTS) có thể hỏng khi nâng cấp.']},
        ]}/>
      </>,
    },
    {
      id:'dac-ta', ten:'“Tìm sân nhanh” là bao nhiêu giây?',
      nguon:'Bài 2, trang 22–23', buoc:4,
      noiDung:<>
        <BonViec muc={1}/>
        <p>Hậu và chủ sân cần thống nhất thế nào là nhanh. Kỹ thuật yêu cầu (requirements engineering) giúp nhóm xác định dịch vụ cần có và các ràng buộc khi xây dựng, vận hành hệ thống.</p>
        <DayViec ten="Từ khảo sát đến tài liệu yêu cầu" viec={[
          {ten:'Xét tính khả thi', phu:'Nhóm viết báo cáo xem có đủ nguồn lực không.'},
          {ten:'Thu thập và phân tích', phu:'Hậu hỏi khách rồi vẽ mô hình tìm sân.', b:2},
          {ten:'Đặc tả yêu cầu', phu:'Nhóm ghi yêu cầu của khách và của hệ thống.', b:3},
          {ten:'Thẩm định yêu cầu', phu:'Chủ sân và nhóm cùng rà lại tài liệu.', b:4},
        ]}/>
        <Buoc n={3}><Nho>SCB phải hiện kết quả tìm sân trong 3 giây ở ít nhất 95% lượt tải. Giờ nhóm có thể đo được.</Nho></Buoc>
      </>,
    },
    {
      id:'thiet-ke', ten:'Từ quy tắc đặt cọc, nhóm viết thành chương trình thế nào?',
      nguon:'Bài 2, trang 24–26', buoc:3,
      noiDung:<>
        <BonViec muc={2}/>
        <p>SCB thu cọc 30% tổng tiền từ ví. Từ yêu cầu, nền tảng và dữ liệu, nhóm thiết kế kiến trúc (architectural design), tức chọn các thành phần chính, nơi chúng chạy và cách chúng phối hợp.</p>
        <SoDo w={1120} h={152} ten="Thiết kế kiến trúc, giao diện, thành phần và dữ liệu" nut={{
          web:{x:8,y:8,w:280,h:136,ten:'Web đặt sân',phu:'Đăng hiển thị số tiền khách phải cọc.'},
          api:{x:420,y:8,w:280,h:136,ten:'API đặt sân',loai:'nhan',phu:'Tuân và Toàn thiết kế cách API tính cọc và kiểm tra ví.',b:2},
          db:{x:832,y:8,w:280,h:136,ten:'Cơ sở dữ liệu',phu:'Bảo thiết kế cách lưu đơn và giao dịch.',b:3},
        }} noi={[{tu:'web',den:'api',nhan:'Gửi đơn',chay:true},{tu:'api',den:'db',nhan:'Ghi cọc',chay:true}]}/>
        <Buoc n={2}><p>Đăng và Tuân chốt giao diện giữa web và API, tức cách hai bên trao đổi dữ liệu. Khi cài đặt (implementation), nhóm viết mã và có thể phải sửa lại thiết kế.</p></Buoc>
      </>,
    },
    {
      id:'tham-dinh', ten:'Tính đúng tiền cọc rồi, khách có đặt được sân không?',
      nguon:'Bài 2, trang 27–29', buoc:3,
      noiDung:<>
        <BonViec muc={3}/>
        <div className="qt-doi-chieu">
          <section><h3>Kiểm định (verification)</h3>
            <p><strong>Làm sản phẩm đúng cách.</strong> Hậu đối chiếu với đặc tả. Đơn 260.000đ có trừ đúng 78.000đ tiền cọc không?</p></section>
          <Buoc n={2}><section><h3>Thẩm định (validation)</h3>
            <p><strong>Làm đúng sản phẩm.</strong> Hậu xem khách có đạt mục đích thật không. Cọc xong, khách có chắc sân đã dành cho mình không?</p></section></Buoc>
        </div>
        <Buoc n={3}><DayViec ten="Ba pha kiểm thử" viec={[
          {ten:'Kiểm thử thành phần', phu:'Hậu thử riêng từng hàm, đối tượng hoặc nhóm đối tượng.'},
          {ten:'Kiểm thử hệ thống', phu:'Chạy ca thử đặt sân từ đầu tới cuối theo đặc tả.'},
          {ten:'Kiểm thử chấp nhận', phu:'Chủ sân đối chiếu lịch đặt bằng dữ liệu của mình.'},
        ]}/></Buoc>
      </>,
    },
    {
      id:'chu-v', ten:'Lên kế hoạch thử từ khi viết yêu cầu',
      nguon:'Bài 2, trang 30', buoc:3,
      noiDung:<>
        <BonViec muc={3}/>
        <p>Kiểm định và thẩm định (V&amp;V) gồm rà soát tài liệu, đọc mã và kiểm thử. Kiểm thử là cách phổ biến nhất. Hậu lập từng kế hoạch kiểm thử từ hai tài liệu liền nhau bên trái. Nét đứt nối tài liệu đầu của cặp với bước kiểm thử. Sau nghiệm thu, nhóm đưa SCB vào sử dụng.</p>
        <div className="qt-chu-v"><SoDo w={1000} h={352} ten="Kiểm thử trong quy trình hoạch định sẵn" nut={{
          yc:{x:8,y:4,w:236,h:56,ten:'Đặc tả yêu cầu'},
          ht:{x:76,y:84,w:236,h:56,ten:'Đặc tả hệ thống'},
          tk:{x:144,y:164,w:236,h:56,ten:'Thiết kế hệ thống'},
          ct:{x:212,y:244,w:200,h:76,ten:'Thiết kế chi tiết'},
          ma:{x:440,y:268,w:240,h:76,ten:'Lập trình và thử đơn vị',loai:'nhan',b:2},
          con:{x:620,y:164,w:236,h:56,ten:'Thử tích hợp hệ con',b:3},
          toan:{x:688,y:84,w:236,h:56,ten:'Thử tích hợp hệ thống',b:3},
          cn:{x:756,y:4,w:236,h:56,ten:'Thử chấp nhận',b:3},
        }} noi={[
          {tu:'yc',den:'ht',tuCanh:'duoi',denCanh:'tren'},
          {tu:'ht',den:'tk',tuCanh:'duoi',denCanh:'tren'},
          {tu:'tk',den:'ct',tuCanh:'duoi',denCanh:'tren'},
          {tu:'ct',den:'ma'},{tu:'ma',den:'con',tuCanh:'tren',denCanh:'duoi'},
          {tu:'con',den:'toan',tuCanh:'tren',denCanh:'duoi'},
          {tu:'toan',den:'cn',tuCanh:'tren',denCanh:'duoi'},
          {tu:'yc',den:'cn',net:true},{tu:'ht',den:'toan',net:true},{tu:'tk',den:'con',net:true},
        ]}/></div>

      </>,
    },
    {
      id:'cai-tien', ten:'Sau khi giao web, nhóm vẫn tiếp tục phát triển',
      nguon:'Bài 2, trang 31–32 · Quy trình phần mềm, trang 7', buoc:2,
      noiDung:<>
        <BonViec muc={4}/>
        <p>SCB đã chạy, giả sử chủ sân đề nghị tính giá riêng cho ngày lễ. Nhóm sửa phần mềm đang dùng để đáp ứng yêu cầu mới. Đó là cải tiến (evolution).</p>
        <DayViec ten="Cập nhật cách tính giá ngày lễ" viec={[
          {ten:'Chốt yêu cầu',phu:'Ngày lễ trùng cuối tuần thì tính giá nào?'},
          {ten:'Xem hệ thống cũ',phu:'Tuân tìm nơi áp dụng hệ số giá.'},
          {ten:'Đề xuất thay đổi',phu:'Nhóm chọn hệ số cao nhất, không cộng dồn.',b:2},
          {ten:'Cập nhật hệ thống',phu:'Toàn sửa cách tính giá và thử lại tiền cọc.',b:2},
        ]}/>
        <Buoc n={2}><Nho>Trong Agile, bản vừa giao lại là điểm xuất phát cho lần sửa tiếp theo nên khó tách phát triển khỏi cải tiến. Tận dụng phần mềm có sẵn thường rẻ và ít rủi ro hơn viết lại.</Nho></Buoc>
      </>,
    },
    mau('vuot-kho','Mỗi hoạt động gặp khó khăn gì và nhóm có thể khắc phục ra sao?',kho,'Bài 2, trang 22–36 · Ví dụ xử lý (Bổ sung)',
      <ol>
        <li><strong>Đặc tả</strong>Khách hàng có thể chưa diễn đạt rõ điều họ cần. Nhóm <Thi>cho khách thử bản mẫu</Thi> rồi cùng chốt tiêu chí có thể kiểm tra được.</li>
        <li><strong>Phát triển</strong>Hai nhóm có thể hiểu khác nhau về dữ liệu trao đổi, khiến các phần không ghép được. Họ cần <Thi>thống nhất giao diện</Thi> và thử tích hợp sớm.</li>
        <Buoc n={2}>
          <li><strong>Thẩm định</strong>Dữ liệu tự tạo dễ bỏ sót tình huống thực tế. Nhóm nên thử từng phần, thử toàn hệ thống rồi mời khách <Thi>nghiệm thu với dữ liệu của họ</Thi>.</li>
          <li><strong>Cải tiến</strong>Sửa cách tính tiền sân có thể làm sai số tiền hoàn cọc. Nhóm cần <Thi>đánh giá ảnh hưởng</Thi>, chia nhỏ thay đổi và kiểm tra lại các chức năng liên quan.</li>
        </Buoc>
      </ol>),
    {
      id:'thay-doi', ten:'Đổi yêu cầu tốn cả công làm mới lẫn công làm lại',
      nguon:'Bài 2, trang 33–35', buoc:2,
      noiDung:<>
        <p>Giả sử chủ sân muốn đổi hệ số giá ngày lễ. Toàn phải viết quy tắc mới và kiểm tra lại cách hoàn cọc. Nhóm cũng có thể phải làm lại một phần ứng dụng khi đổi công nghệ hoặc nền tảng.</p>
        <SoSanh cot={['Chiến lược','Cách giảm công làm lại']} hang={[
          ['Tránh thay đổi (change avoidance)','Cho chủ sân thử bản mẫu để phát hiện hiểu lầm trước khi viết mã.'],
          {b:2,o:['Chấp nhận thay đổi (change tolerance)','Giao từng phần để dễ đưa yêu cầu mới vào đợt sau.']},
        ]}/>
      </>,
    },
    {
      id:'nguyen-ban', ten:'Bản mẫu giúp thử một điều còn chưa chắc',
      nguon:'Bài 2, trang 36–40', buoc:3,
      noiDung:<>
        <p>Khách có biết huỷ đơn sẽ mất bao nhiêu tiền cọc không? Đăng làm một bản thử, gọi là nguyên bản hay bản mẫu (prototype), để hỏi khách cần xem gì và kiểm tra xem mình hiểu đúng chưa.</p>
        <Buoc n={2}><DayViec ten="Quy trình làm bản mẫu" viec={[
          {ten:'Đặt mục tiêu',phu:'Nhóm lập kế hoạch thử cách hiển thị tiền hoàn.'},
          {ten:'Chọn phần cần thử',phu:'Đăng phác thảo màn hình xác nhận huỷ.'},
          {ten:'Dựng bản mẫu',phu:'Đăng làm bản chạy được để khách thử huỷ đơn.'},
          {ten:'Đánh giá',phu:'Đăng báo cáo chỗ gây nhầm để sửa giao diện.'},
        ]}/></Buoc>
        <Buoc n={3}><Nho>Thử sớm giúp nhóm chọn thiết kế dễ dùng, sát nhu cầu và dễ bảo trì, đỡ mất công sửa về sau.</Nho></Buoc>
      </>,
    },
    {
      id:'thu-ban-mau', ten:'Nhóm giữ kết quả thử và bỏ mã viết vội',
      nguon:'Bài 2, trang 36, 39–40', buoc:3,
      noiDung:<>
        <p>Đăng dùng công cụ dựng nhanh để thử chức năng còn chưa rõ. Bản mẫu có thể bỏ qua xử lý lỗi và yêu cầu phi chức năng như tốc độ.</p>
        <Buoc n={2}><DayViec ten="Kiểm thử đối chiếu (back-to-back)" viec={[
          {ten:'Cùng đầu vào',phu:'Cọc 78.000đ, huỷ trước đúng 24 giờ.'},
          {ten:'Chạy hai bản',phu:'Hậu cho bản mẫu và SCB cùng tính tiền hoàn.'},
          {ten:'Đối chiếu kết quả',phu:'Nếu hai số khác nhau, Hậu kiểm tra lại quy tắc.'},
        ]}/></Buoc>
        <Buoc n={3}><Nho>Mã thử thường thiếu tài liệu, cấu trúc rối sau nhiều lần sửa và khó đạt chuẩn chất lượng để dùng thật.</Nho></Buoc>
      </>,
    },
    {
      id:'chuyen-giao', ten:'Giao từng phần để khách dùng thật',
      nguon:'Bài 2, trang 41–44', buoc:3,
      noiDung:<>
        <p>Khi phát triển dần, đại diện khách hàng có thể chỉ đánh giá từng bản trước khi nhóm làm phần tiếp. Với chuyển giao dần (incremental delivery), nhóm đưa từng phần vào dùng thật, chẳng hạn mở chức năng tìm sân trước.</p>
        <Buoc n={2}><DayViec ten="Lặp từ lúc phát triển từng phần đến khi giao đủ" viec={['Chia yêu cầu sơ bộ theo ưu tiên','Thiết kế kiến trúc','Làm và thử từng phần','Tích hợp','Thử toàn hệ thống','Triển khai']}/></Buoc>
        <Buoc n={3}><Nho>Nhóm giữ nguyên yêu cầu của đợt đang làm và dùng phản hồi để chuẩn bị đợt sau. Giao sớm giúp giảm nguy cơ cả dự án thất bại. Phần ưu tiên cao được thử nhiều lần nên ít lỗi hơn.</Nho></Buoc>
      </>,
    },
    {
      id:'xoan-oc', ten:'Rủi ro quyết định việc cần làm trong mỗi vòng xoắn ốc',
      nguon:'Bài 2, trang 45–47', buoc:5, noiDung:<XoanOc/>,
    },
    {
      id:'rui-ro', ten:'Bỏ sót rủi ro lớn, mô hình xoắn ốc vẫn có thể thất bại',
      nguon:'Bài 2, trang 46–48', buoc:2,
      noiDung:<>
        <p>Tuân đã thử cho hai người cùng đặt một sân. Nhưng nếu khách nộp cọc đúng lúc hết 10 phút giữ chỗ thì sao?</p>
        <DayViec ten="Hai việc có thể xảy ra cùng lúc" viec={[
          {ten:'Đơn đang chờ cọc',phu:'SCB tạm khoá khung giờ cho một khách.'},
          {ten:'Hết 10 phút',phu:'Lệnh nhả sân và lệnh trừ tiền cùng đến.',b:2},
          {ten:'Rủi ro cần kiểm tra',phu:'Ví đã trừ tiền mà sân lại mở cho người khác.',b:2},
        ]}/>
        <Buoc n={2}><Nho>Ở dự án lớn, nhóm có thể thử bản mẫu ở bất cứ vòng nào. Nhóm vẫn cần chuyên gia tìm đúng rủi ro và thuyết phục khách rằng mình kiểm soát được dự án.</Nho></Buoc>
      </>,
    },
    {
      id:'rup', ten:'RUP có bốn pha, mỗi pha vẫn có thể lặp',
      nguon:'Bài 2, trang 49–53', buoc:2,
      noiDung:<>
        <p>SCB có đáng làm không, bao giờ giao được? Khi nhìn dự án theo thời gian, ta thấy bốn pha. RUP (Rational Unified Process) gọi đây là góc nhìn động (dynamic perspective).</p>
        <DayViec ten="Bốn pha theo thời gian của RUP" viec={[
          {ten:'Khởi động (Inception)',phu:'Nhóm cân nhắc lợi ích và chi phí (business case).'},
          {ten:'Phát triển (Elaboration)',phu:'Nhóm làm rõ vấn đề và dựng kiến trúc.'},
          {ten:'Xây dựng (Construction)',phu:'Nhóm thiết kế, viết mã và kiểm thử.',b:2},
          {ten:'Chuyển tiếp (Transition)',phu:'Nhóm triển khai cho người dùng.',b:2},
        ]}/>
        <Buoc n={2}><Nho>Mỗi vòng trong một pha bổ sung dần kết quả. Nhóm cũng có thể lặp cả bốn pha. RUP bắt nguồn từ UML và Unified Software Development Process, kết hợp thác nước, phát triển dần và tái sử dụng.</Nho></Buoc>
      </>,
    },
    {
      id:'luong-viec', ten:'Cùng một pha RUP có nhiều việc diễn ra song song',
      nguon:'Bài 2, trang 54–56', buoc:3, noiDung:<KhoiLuong/>,
    },
    {
      id:'thuc-hanh', ten:'Sáu thực hành RUP giúp nhóm kiểm soát từng vòng',
      nguon:'Bài 2, trang 50, 57–58', buoc:3,
      noiDung:<>
        <p>Nhóm SCB có thể áp dụng sáu gợi ý của RUP. Đây là góc nhìn thực hành (practice perspective).</p>
        <ol className="qt-thuc-hanh">
          <li>Mỗi vòng, nhóm giao phần khách cần nhất trước.</li>
          <li>Hậu ghi yêu cầu và theo dõi thay đổi.</li>
          <Buoc n={2}>
            <li>Tuân thiết kế các thành phần dùng lại được.</li>
            <li>Bảo vẽ UML mô tả cấu trúc và hành vi.</li>
          </Buoc>
          <Buoc n={3}>
            <li>Nhóm kiểm tra sản phẩm theo chuẩn chất lượng.</li>
            <li>Công cụ quản lý cấu hình giúp kiểm soát thay đổi.</li>
          </Buoc>
        </ol>
      </>,
    },
    {
      id:'ho-tro', ten:'AI dựng bản thử nhanh, ai kiểm tra số tiền hoàn cọc?',
      nguon:'Quy trình phần mềm, trang 8–9', buoc:2,
      noiDung:<>
        <p>Khách huỷ trước đúng 24 giờ thì được hoàn 80% tiền cọc. Đăng phải kiểm tra xem mã do AI tạo có xử lý đúng mốc này không.</p>
        <SoSanh cot={['Công việc','Khi nhóm tự làm','Khi có AI hỗ trợ']} hang={[
          ['Viết mã','Lập trình viên tự tạo tệp và viết mã.','Họ mô tả việc cho trợ lý hoặc tác nhân rồi duyệt mã.'],
          ['Làm bản mẫu','Nhóm có thể cần vài ngày đến vài tuần.','AI có thể dựng bản thử trong vài giờ hoặc vài phút.'],
          {b:2,o:['Chất lượng','Thiếu người hoặc chậm tiến độ dễ khiến nhóm kiểm tra vội.','Nhóm phải phát hiện mã AI bịa ra và kiểm tra logic, bảo mật, bản quyền.']},
          {b:2,o:['Nợ kỹ thuật','Để lâu, mã viết vội càng khó sửa.','AI giúp nhóm chỉnh cấu trúc mã và bổ sung tài liệu.']},
        ]}/>
      </>,
    },
    {
      id:'cach-ho-tro', ten:'Nhóm giao cho AI phần việc nào khi làm chức năng huỷ đơn?',
      nguon:'Quy trình phần mềm, trang 9', buoc:3,
      noiDung:<>
        <ol className="qt-thuc-hanh">
          <li>Đăng viết mã, AI gợi ý cách hiện tiền hoàn (AI-Assisted hay AI-Augmented Development).</li>
          <li>Đăng mô tả bằng lời để AI tạo giao diện (Prompt-Driven Development).</li>
          <Buoc n={2}>
            <li>AI soạn đặc tả và dựng bản mẫu cho khách thử (AI-Driven Spec &amp; Prototype Generation).</li>
            <li>AI sinh mã từ đặc tả hoàn cọc đã chốt (Spec-to-Code).</li>
          </Buoc>
          <Buoc n={3}>
            <li>Hậu viết ca thử trước, AI viết mã để vượt qua ca thử (Test-Driven AI Development).</li>
            <li>Tác nhân tự chia việc, sửa mã và chạy thử để nhóm duyệt (Agentic Software Engineering).</li>
          </Buoc>
        </ol>
      </>,
    },
    {
      id:'chon-mo-hinh', ten:'Nên chọn quy trình nào cho từng hệ thống?',
      nguon:'Bài 2, trang 59–61 · Gợi ý giải: Bổ sung', buoc:2,
      noiDung:<>
        <p>Nhóm ghi lựa chọn và lý do ra giấy, rồi đối chiếu với gợi ý. Nếu giả định khác đi, nhóm có thể chọn cách khác.</p>
        <ol className="qt-tinh-huong">
          {[
            ['Phanh chống bó cứng', 'Phát triển hình thức giúp kiểm tra bằng toán xem chương trình có tuân thủ các điều kiện an toàn không.'],
            ['Thay hệ thống kế toán đại học', 'Nếu quy định đã ổn định, chọn thác nước để chốt nghiệp vụ và tiêu chí đối chiếu số liệu trước khi chuyển hệ thống.'],
            ['Lập hành trình ít gây ô nhiễm', 'Phát triển dần để khách thử và góp ý cách cân nhắc giữa thời gian đi lại và tác động môi trường.'],
            ['Ngân hàng di động', 'Tái sử dụng dịch vụ đã có trên web và ATM, rồi tích hợp và kiểm thử giao diện mới.'],
            ['Robot lau nhà', 'Dùng xoắn ốc để thử dần cách tránh vật cản và xử lý rủi ro rơi xuống cầu thang.'],
          ].map(([ten,goiY])=><li key={ten}><strong>{ten}</strong><Buoc n={2}><span>{goiY}</span></Buoc></li>)}
        </ol>
      </>,
    },
    {
      id:'tong-ket', ten:'Nhớ bốn việc, rồi chọn cách sắp chúng',
      nguon:'Bài 2, trang 4–7, 35–53, 61 · Gợi ý giải (Bổ sung)', buoc:2,
      noiDung:<>
        <BonViec/>
        <p>Thác nước tách các pha, còn phát triển dần đan xen các hoạt động. Dự án lớn có thể kết hợp nhiều mô hình. Với đồ án của nhóm, em chọn quy trình nào, làm từng bước ra sao và vì sao phù hợp?</p>
        <Buoc n={2}><HoiNhanh hoi="SCB nên chọn mô hình nào nếu mục tiêu chính là giảm rủi ro đặt trùng trong từng vòng?" luaChon={['Thác nước','Xoắn ốc','Phát triển dần']} dapAn="Xoắn ốc. Nhóm đặt mục tiêu tránh trùng lịch, thử cách khoá sân, viết và kiểm tra chức năng giữ chỗ rồi lên kế hoạch xử lý rủi ro khi cọc. Nếu muốn chủ sân góp ý sớm cho từng chức năng, nhóm có thể chọn phát triển dần."/></Buoc>
      </>,
    },
  ],
}
