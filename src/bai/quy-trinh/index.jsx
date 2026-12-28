import { Buoc, Nho, ViDu, Thi, SoSanh, SoDo, HoiNhanh, BaiMau } from '../../khung'
import { ThacNuoc, XoanOc, KhoiLuong } from './hinh'

const viec = '25h1-tn/I.1a', kho = '25h1-tn/I.1b'
const keHoach = '23h2/I.1a', thac = '23h2/I.1b', honKem = '24h1/I.1a'
const scrum = '23h1/I.2b', tienHoa = '22h3-b/1b'

function mau(id, y, ma, nguon, children) {
  return {
    id, ten:'Viết vào bài thi thế này', tomTat:y, thi:[ma], nguon, buoc:2,
    noiDung:<><p>{y}</p><Buoc n={2}><BaiMau>{children}</BaiMau></Buoc></>,
  }
}

function DayViec({ ten, viec }) {
  const nut = Object.fromEntries(viec.map((ten,i)=>[
    i, { x:8+196*i,y:8,w:164,h:112,ten,loai:i===viec.length-1?'nhan':'thuong' },
  ]))
  const noi = viec.slice(1).map((_,i)=>({tu:i,den:i+1}))
  return <SoDo ten={ten} w={196*viec.length-16} h={128} nut={nut} noi={noi}/>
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
        <p>Hậu hỏi chủ sân, Tuân viết hàm giữ chỗ. Quy trình phần mềm (software process) là tập hợp có tổ chức các hoạt động để phát triển phần mềm.</p>
        <SoDo w={960} h={112} ten="Điều kiện trước, trách nhiệm và kết quả" nut={{
          dau:{x:4,y:12,w:248,h:88,ten:'Điều kiện trước',phu:'Đã chốt luật giữ chỗ'},
          lam:{x:352,y:12,w:256,h:88,ten:'Tuân viết hàm',loai:'nhan',phu:'Giữ chỗ tối đa 10 phút'},
          cuoi:{x:708,y:12,w:248,h:88,ten:'Sản phẩm',phu:'Hàm đã qua kiểm thử',b:2},
        }} noi={[{tu:'dau',den:'lam'},{tu:'lam',den:'cuoi',chay:true,b:2}]}/>
        <Buoc n={2}><Nho>Mô hình quy trình (process model) lược bớt chi tiết. Sơ đồ hoạt động này chỉ giữ thứ tự, vai trò, sản phẩm và điều kiện trước, sau.</Nho></Buoc>
      </>,
    },
    mau('bon-hoat-dong','Mọi quy trình đều có bốn việc nào?',viec,'Bài 2, trang 4, 20–21',<>
      <p><Thi>Đặc tả</Thi> xác định chức năng và ràng buộc. <Thi>Phát triển</Thi> gồm thiết kế và cài đặt thành chương trình chạy được.</p>
      <p><Thi>Thẩm định</Thi> kiểm tra phần mềm có đáp ứng nhu cầu khách hàng. <Thi>Cải tiến</Thi> điều chỉnh phần mềm khi yêu cầu đổi.</p>
    </>),
    mau('phan-biet-ke-hoach','Quy trình hoạch định sẵn và linh hoạt khác nhau ở đâu?',keHoach,'Bài 2, trang 6–7',<>
      <p>Với quy trình hoạch định sẵn (plan-driven), nhóm <Thi>lên kế hoạch trước cho mọi hoạt động</Thi> rồi đo tiến độ theo đó.</p>
      <p>Với quy trình linh hoạt (agile), nhóm <Thi>lập kế hoạch dần</Thi> nên dễ điều chỉnh khi khách đổi yêu cầu. Thực tế thường kết hợp cả hai.</p>
    </>),
    {
      id:'thac-nuoc', ten:'Phát hiện sai càng muộn, càng phải quay lại nhiều bậc',
      nguon:'Bài 2, trang 8–11, 34', thi:[thac], buoc:2, noiDung:<ThacNuoc/>,
    },
    mau('chon-thac-nuoc','Thác nước có những pha nào, ưu nhược điểm gì, hợp dự án nào?',thac,'Bài 2, trang 8–11',<>
      <p>Thác nước (Waterfall) đi tuần tự từ xác định yêu cầu sang thiết kế, lập trình và kiểm thử đơn vị, tích hợp và kiểm thử hệ thống, cuối cùng là vận hành và bảo trì.</p>
      <p><Thi>Mốc rõ, dễ theo dõi</Thi> và phối hợp giữa nhiều nơi. Đổi muộn tốn công làm lại. Thác nước hợp khi <Thi>yêu cầu rõ, ổn định</Thi>, ít hợp phần mềm thương mại hay đổi.</p>
    </>),
    {
      id:'hinh-thuc', ten:'Từ đặc tả toán học có thể tạo ra chương trình',
      nguon:'Bài 2, trang 12 · Quy trình phần mềm, trang 4', buoc:2,
      noiDung:<>
        <p>Metro 14 và tàu tự động ở sân bay CDG tại Paris cần độ an toàn, tin cậy cao.</p>
        <Buoc n={2}><ViDu ten="Phát triển hình thức (formal development)">
          Biến thể thác nước này dùng phép biến đổi toán học để giữ mã nhất quán với đặc tả. Z, VDM và B-Method hỗ trợ đặc tả hình thức, kể cả khi cần bảo mật cao.</ViDu></Buoc>
      </>,
    },
    {
      id:'tung-ban', ten:'Mỗi bản dùng thử giúp nhóm biết nên sửa gì tiếp',
      nguon:'Bài 2, trang 7, 13–16, 21', thi:[tienHoa], buoc:3,
      noiDung:<>
        <p>Chủ sân muốn xem giờ trống trước giá. Đăng sửa ở bản sau.</p>
        <SoDo w={984} h={160} ten="Các phiên bản SCB" nut={{
          a:{x:8,y:36,w:212,h:88,ten:'Bản đầu',phu:'Tìm sân'},
          b:{x:384,y:36,w:212,h:88,ten:'Bản giữa',phu:'Xem giờ trống',b:2},
          c:{x:760,y:36,w:212,h:88,ten:'Bản hoàn chỉnh',phu:'Đặt và cọc',b:3,loai:'nhan'},
        }} noi={[{tu:'a',den:'b',nhan:'Góp ý',chay:true},{tu:'b',den:'c',nhan:'Thử lại',chay:true}]}/>
        <Buoc n={2}><p>Phát triển dần dần (incremental development) <Thi>đan xen đặc tả, phát triển và thẩm định</Thi>. Kế hoạch có thể định trước hoặc linh hoạt.</p></Buoc>
        <Buoc n={3}><Nho>Giao sớm, ít tốn công sửa nhưng khó theo dõi tiến độ, dễ rối cấu trúc.</Nho></Buoc>
      </>,
    },
    mau('tien-hoa','Khi nào nên dùng mô hình tiến hoá (Evolutionary models)?',tienHoa,'Bài 2, trang 13–16',<>
      <p>Từ yêu cầu sơ bộ, nhóm làm bản đầu, <Thi>lấy phản hồi rồi cải tiến qua từng phiên bản</Thi>. Đặc tả, phát triển và thẩm định đan xen.</p>
      <p>Mô hình này hợp dự án có <Thi>yêu cầu chưa rõ hoặc hay đổi</Thi>, cần dùng thử sớm như web đặt sân.</p>
    </>),
    mau('uu-khuyet','So sánh ưu, nhược điểm của hai cách phát triển.',honKem,'Bài 2, trang 6–7, 10–11, 14–16',<>
      <p>Cách truyền thống như thác nước có mốc rõ, dễ quản lý và phối hợp. Hạn chế là <Thi>phản hồi muộn, tốn công khi đổi</Thi>.</p>
      <p>Cách linh hoạt giúp <Thi>giao sớm, nhận góp ý nhanh</Thi>, giảm chi phí sửa đổi. Tiến độ chung khó theo dõi hơn. Thêm tính năng liên tục dễ làm rối cấu trúc.</p>
    </>),
    mau('waterfall-scrum','Liệt kê khác biệt giữa Waterfall và Scrum.',scrum,'Bổ sung',
      <SoSanh cot={['So theo','Waterfall','Scrum']} hang={[
        ['Kế hoạch','Lập trước cho toàn dự án.','Chọn việc ưu tiên cho từng Sprint.'],
        ['Cách làm',<Thi>Các pha nối tiếp.</Thi>,<Thi>Lặp theo Sprint ngắn.</Thi>],
        ['Sản phẩm','Thường giao cuối quy trình.','Mỗi Sprint tạo phần tăng thêm dùng được.'],
        ['Phản hồi','Đổi muộn dễ phải làm lại.','Xem kết quả với khách, điều chỉnh việc sắp làm.'],
      ]}/>),
    {
      id:'tai-su-dung', ten:'Tìm phần có sẵn trước khi tự xây',
      nguon:'Bài 2, trang 7, 17–19', buoc:3,
      noiDung:<>
        <p>SCB dùng dịch vụ web Brevo để gửi email. Nhóm cũng có thể dùng gói đối tượng trong .NET, J2EE hoặc cấu hình phần mềm đóng gói.</p>
        <Buoc n={2}><DayViec ten="Phát triển hướng tái sử dụng" viec={['Đặc tả yêu cầu','Tìm và phân tích thành phần','Điều chỉnh yêu cầu','Thiết kế lại cho phù hợp','Viết mã và tích hợp','Thẩm định hệ thống']}/></Buoc>
        <Buoc n={3}><Nho>Phát triển hướng tái sử dụng (reuse-oriented) có thể hoạch định sẵn hoặc linh hoạt. Hệ thống lớn thường phối hợp nhiều mô hình.</Nho></Buoc>
      </>,
    },
    {
      id:'cots', ten:'Phí mua thấp chưa chắc tổng chi phí đã thấp',
      nguon:'Bài 2, trang 18–19 · Quy trình phần mềm, trang 5–6', buoc:3,
      noiDung:<>
        <p>Gói quản lý sân có sẵn (Commercial Off-The-Shelf, COTS) có cho Hậu đổi luật hoàn cọc không?</p>
        <SoSanh cot={['Cân nhắc','Thuận lợi của COTS','Điều phải kiểm tra']} hang={[
          ['Chi phí','Nhiều bên cùng trả phí phát triển.','Tính cả bản quyền, cấu hình, bảo trì trong tổng chi phí sở hữu (TCO).'],
          {b:2,o:['Triển khai','Cài nhanh, nhiều người đã dùng.','Có thể phải đổi nghiệp vụ. API thiếu tài liệu khó tích hợp.']},
          {b:3,o:['Lâu dài','Có hỗ trợ, tài liệu và nâng cấp.','Nhà cung cấp giới hạn tuỳ chỉnh. Sửa sâu (MOTS) dễ mất tương thích.']},
        ]}/>
      </>,
    },
    {
      id:'dac-ta', ten:'Viết yêu cầu sao cho chủ sân kiểm tra được',
      nguon:'Bài 2, trang 22–23', buoc:4,
      noiDung:<>
        <p>“Tìm sân nhanh” là bao lâu? Kỹ thuật yêu cầu (requirements engineering) giúp chốt dịch vụ và ràng buộc khi phát triển, vận hành.</p>
        <SoSanh cot={['Việc','Ví dụ ở SCB','Đầu ra']} hang={[
          ['Xét khả thi','Nhóm có làm kịp không?','Báo cáo khả thi'],
          {b:2,o:['Thu thập, phân tích','Khách tìm sân ra sao?','Mô hình hệ thống']},
          {b:3,o:['Đặc tả','Hiện sân trong 3 giây ở 95% lượt tải.','Yêu cầu người dùng và hệ thống']},
          {b:4,o:['Thẩm định','Chủ sân có đồng ý tiêu chí này?','Tài liệu yêu cầu đã rà soát']},
        ]}/>
      </>,
    },
    {
      id:'thiet-ke', ten:'Thiết kế chia việc trước khi viết thành mã',
      nguon:'Bài 2, trang 24–26', buoc:2,
      noiDung:<>
        <p>Từ yêu cầu, nền tảng và dữ liệu, nhóm thiết kế cấu trúc (design) rồi cài đặt (implementation). Hai việc có thể đan xen.</p>
        <SoSanh cot={['Thiết kế','Kết quả ở SCB']} hang={[
          ['Kiến trúc','Sơ đồ kết nối web, API và cơ sở dữ liệu.'],
          ['Giao diện','Đăng và Tuân chốt dữ liệu web gửi cho API giữ chỗ.'],
          {b:2,o:['Thành phần','Toàn viết quy tắc cọc 30% tổng tiền.']},
          {b:2,o:['Cơ sở dữ liệu','Bảo định nghĩa cách lưu đơn và khung giờ.']},
        ]}/>
      </>,
    },
    {
      id:'tham-dinh', ten:'Tính đúng tiền cọc rồi, khách có đặt được sân không?',
      nguon:'Bài 2, trang 27–29', buoc:3,
      noiDung:<>
        <p>Kiểm định (verification) so với đặc tả. Thẩm định (validation) so với nhu cầu thật. V&amp;V gồm rà soát, duyệt và kiểm thử.</p>
        <SoSanh cot={['Pha kiểm thử','Thử gì?','Hậu kiểm tra thế nào?']} hang={[
          ['Thành phần','Từng hàm, đối tượng hoặc nhóm độc lập.','Đơn 260.000đ phải cọc 78.000đ.'],
          {b:2,o:['Hệ thống','Chạy ca kiểm thử theo đặc tả.','Cọc xong, khung giờ bị khoá.']},
          {b:3,o:['Chấp nhận','Khách dùng dữ liệu thật.','Mời chủ sân đối chiếu lịch đặt.']},
        ]}/>
      </>,
    },
    {
      id:'chu-v', ten:'Lên kế hoạch thử từ khi viết yêu cầu',
      nguon:'Bài 2, trang 30', buoc:3,
      noiDung:<>
        <p>Ngay lúc đặc tả, Hậu đã nghĩ đến ca thử hai khách cùng đặt sân. Nét đứt nối tài liệu với phép thử dự kiến. Qua nghiệm thu mới đưa vào sử dụng.</p>
        <SoDo w={1000} h={352} ten="Kiểm thử trong quy trình hoạch định sẵn" nut={{
          yc:{x:8,y:4,w:236,h:56,ten:'Đặc tả yêu cầu'},
          ht:{x:76,y:84,w:236,h:56,ten:'Đặc tả hệ thống'},
          tk:{x:144,y:164,w:236,h:56,ten:'Thiết kế hệ thống'},
          ct:{x:212,y:244,w:200,h:76,ten:'Thiết kế chi tiết'},
          ma:{x:440,y:268,w:240,h:76,ten:'Lập trình và thử đơn vị',loai:'nhan',b:2},
          con:{x:620,y:164,w:236,h:56,ten:'Tích hợp hệ con',b:3},
          toan:{x:688,y:84,w:236,h:56,ten:'Tích hợp hệ thống',b:3},
          cn:{x:756,y:4,w:236,h:56,ten:'Chấp nhận',b:3},
        }} noi={[
          {tu:'yc',den:'ht',tuCanh:'duoi',denCanh:'tren'},
          {tu:'ht',den:'tk',tuCanh:'duoi',denCanh:'tren'},
          {tu:'tk',den:'ct',tuCanh:'duoi',denCanh:'tren'},
          {tu:'ct',den:'ma'},{tu:'ma',den:'con',tuCanh:'tren',denCanh:'duoi'},
          {tu:'con',den:'toan',tuCanh:'tren',denCanh:'duoi'},
          {tu:'toan',den:'cn',tuCanh:'tren',denCanh:'duoi'},
          {tu:'yc',den:'cn',net:true},{tu:'ht',den:'toan',net:true},{tu:'tk',den:'con',net:true},
        ]}/>

      </>,
    },
    {
      id:'cai-tien', ten:'Sau khi giao web, nhóm vẫn tiếp tục phát triển',
      nguon:'Bài 2, trang 31–32 · Quy trình phần mềm, trang 7', buoc:2,
      noiDung:<>
        <p>Chủ sân muốn thêm giá ngày lễ. Nhóm chốt yêu cầu, xem lại cách tính giá, đề xuất rồi sửa hệ thống. Đó là cải tiến (evolution).</p>
        <Buoc n={2}><ViDu ten="Khi nào hết phát triển, bắt đầu cải tiến?">
          Khó tách khi nhóm giao sớm, sửa liên tục. Dùng lại COTS thường rẻ và ít rủi ro hơn viết mới.
        </ViDu></Buoc>
      </>,
    },
    mau('vuot-kho','Mỗi hoạt động chính có khó khăn gì? Nêu cách giảm bớt.',kho,'Bài 2, trang 22–35',<>
      <p>Để tránh hiểu sai yêu cầu khi đặc tả, nhóm <Thi>cho khách thử bản mẫu</Thi>. Khi phát triển, cần thống nhất giao diện để các phần ghép được với nhau.</p>
      <p>Khi thẩm định, <Thi>thử với dữ liệu khách hàng</Thi> để tránh sót tình huống thật. Khi cải tiến, đánh giá hệ thống cũ và chia nhỏ thay đổi để hạn chế sửa lan sang phần khác.</p>
    </>),
    {
      id:'thay-doi', ten:'Đổi yêu cầu tốn cả công làm mới lẫn công làm lại',
      nguon:'Bài 2, trang 33–35', buoc:2,
      noiDung:<>
        <p>Chủ sân đổi giá. Toàn phải viết quy tắc mới và sửa cả phần hoàn cọc. Đổi công nghệ hay nền tảng cũng phát sinh chi phí.</p>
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
        <p>Đăng làm bản mẫu (prototype) thử nút huỷ. Khách góp ý sớm giúp rõ yêu cầu, đỡ tốn công sửa thiết kế.</p>
        <Buoc n={2}><DayViec ten="Làm bản mẫu" viec={['Lập kế hoạch thử','Phác chức năng','Dựng bản chạy được','Báo cáo đánh giá']}/>
        <p>Thử giao diện cho dễ dùng. Chạy cùng dữ liệu để đối chiếu (back-to-back).</p></Buoc>
        <Buoc n={3}><Nho>Bỏ bản thử khó bảo trì, thiếu tài liệu, xử lý lỗi hoặc chưa đạt chuẩn hiệu năng.</Nho></Buoc>
      </>,
    },
    {
      id:'chuyen-giao', ten:'Giao từng phần để khách dùng thật',
      nguon:'Bài 2, trang 41–44', buoc:3,
      noiDung:<>
        <p>Phát triển dần cho phép chủ sân góp ý từng bản. Chuyển giao dần (incremental delivery) đưa từng phần vào dùng thật.</p>
        <Buoc n={2}><DayViec ten="Lặp từ lúc phát triển từng phần đến khi giao đủ" viec={['Chia yêu cầu theo ưu tiên','Thiết kế kiến trúc','Làm và thử từng phần','Tích hợp','Thử toàn hệ thống','Triển khai']}/></Buoc>
        <Buoc n={3}><Nho>Chốt phần đang làm, dành góp ý cho đợt sau. Phần quan trọng giao sớm, được thử nhiều lần nên ít rủi ro.</Nho></Buoc>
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
        <p>Tuân đã thử hai người cùng đặt. Nhưng nếu khách cọc đúng lúc hết 10 phút giữ chỗ thì sao?</p>
        <Buoc n={2}><SoSanh cot={['Cân nhắc','Khi dùng xoắn ốc']} hang={[
          ['Điểm mạnh','Dự án lớn có thể dùng bản mẫu ở bất kỳ vòng nào để giảm rủi ro sớm.'],
          ['Giới hạn','Cần chuyên gia đánh giá rủi ro. Khó thuyết phục khách rằng nhóm kiểm soát được dự án.'],
        ]}/></Buoc>
      </>,
    },
    {
      id:'rup', ten:'RUP có bốn pha, mỗi pha vẫn có thể lặp',
      nguon:'Bài 2, trang 49–53', buoc:2,
      noiDung:<>
        <p>RUP (Rational Unified Process) bắt nguồn từ UML và Unified Software Development Process, kết hợp ba mô hình tổng quát.</p>
        <SoSanh cot={['Góc nhìn động','Mục tiêu theo thời gian']} hang={[
          ['Khởi động (Inception)','Lập luận chứng kinh doanh. Làm SCB có đáng không?'],
          ['Phát triển (Elaboration)','Làm rõ vấn đề và dựng kiến trúc.'],
          {b:2,o:['Xây dựng (Construction)','Thiết kế, viết mã và kiểm thử.']},
          {b:2,o:['Chuyển tiếp (Transition)','Triển khai cho người dùng.']},
        ]}/>
        <Buoc n={2}><Nho>Có thể lặp trong từng pha hoặc qua nhiều pha.</Nho></Buoc>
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
        <p>RUP có ba góc nhìn. Động cho biết khi nào làm, tĩnh cho biết làm gì, thực hành (practice) chỉ cách làm.</p>
        <SoSanh cot={['Ở SCB','Hai thực hành đi cùng nhau']} hang={[
          ['Hậu chọn việc','Lặp và giao phần ưu tiên trước. Ghi yêu cầu, theo dõi thay đổi.'],
          {b:2,o:['Bảo và Tuân thiết kế','Thiết kế thành phần dùng lại được. Vẽ UML mô tả cấu trúc và hành vi.']},
          {b:3,o:['Nhóm duyệt bản giao','Kiểm tra chuẩn chất lượng. Quản lý thay đổi bằng công cụ cấu hình.']},
        ]}/>
      </>,
    },
    {
      id:'ho-tro', ten:'Tạo bản thử nhanh hơn vẫn cần người duyệt logic',
      nguon:'Quy trình phần mềm, trang 8–9', buoc:2,
      noiDung:<>
        <p>AI giúp Đăng dựng nhanh nút hoàn cọc. Đăng vẫn phải kiểm tra số tiền trả khách.</p>
        <SoSanh cot={['Công việc','Khi có AI hỗ trợ']} hang={[
          ['Viết mã','Viết lời nhắc cho trợ lý hoặc giao việc cho tác nhân.'],
          ['Làm bản mẫu','Tạo đặc tả và sinh mã. Bản mẫu có thể mất vài giờ thay vì vài ngày.'],
          {b:2,o:['Kiểm soát chất lượng','Viết kiểm thử trước. Soát mã sai, bảo mật và bản quyền.']},
          {b:2,o:['Giảm nợ kỹ thuật','Tái cấu trúc và cập nhật tài liệu thường xuyên.']},
        ]}/>
      </>,
    },
    {
      id:'chon-mo-hinh', ten:'Chọn quy trình bằng cách chỉ ra điều dễ sai nhất',
      nguon:'Bài 2, trang 59–61', buoc:2,
      noiDung:<>
        <p>Làm theo nhóm trên giấy. Chọn quy trình cho từng hệ thống và giải thích vì sao.</p>
        <ViDu ten="Năm tình huống">
          Phanh chống bó cứng, thay hệ thống kế toán đại học, lập hành trình ít hại môi trường, ngân hàng di động dựa trên web và ATM, robot lau nhà.
        </ViDu>
        <Buoc n={2}><HoiNhanh hoi="SCB thì sao?" dapAn="Phát triển từng phần để chủ sân góp ý sớm. Thử nguy cơ đặt trùng trước khi cho đặt cọc."/></Buoc>
      </>,
    },
    {
      id:'tong-ket', ten:'Nhớ bốn việc, rồi chọn cách sắp chúng',
      nguon:'Bài 2, trang 4–7, 35–53', buoc:2,
      noiDung:<>
        <p>Từ lúc chốt luật giữ sân đến khi sửa cách hoàn cọc, nhóm làm bốn việc nào?</p>
        <Buoc n={2}><Nho>Đặc tả, phát triển, thẩm định, cải tiến. Thác nước làm tuần tự. Phát triển dần làm đan xen. Tái sử dụng ghép phần có sẵn.</Nho>
          <HoiNhanh hoi="Mô hình nào chọn việc theo rủi ro?" luaChon={['Thác nước','Xoắn ốc','RUP']}
            dapAn="Xoắn ốc. Mỗi vòng đặt mục tiêu, giảm rủi ro, phát triển và thẩm định rồi lập kế hoạch."/>
        </Buoc>
      </>,
    },
  ],
}
