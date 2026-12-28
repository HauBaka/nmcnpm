import './bai.css'
import {BaiMau, Thi, HoiNhanh, SoSanh} from '../../khung'
import {Luong, ChuV, Bien, Vong, Tai} from './hinh'

const muc='23h2/I.2', pha='24h1/I.2b', vv='23h1/I.2a', tdd='26h1/I.2', tai='26h1/I.4'
const v=['24h1/I.2a','22h3-b/1a','26h1/I.3']
const ca=['23h1/II.2b','23h2/II.3','24h1/II.2b','22h3-b/2c','26h1/II.4a']
function s(id,ten,trang,noiDung,buoc=1,thi=[]){
  return {id,ten,nguon:trang==='Bổ sung'||trang.startsWith('Testing')?trang:'Bài 9, trang '+trang,noiDung:<div className={'kt9 '+id}>{noiDung}</div>,buoc,thi}
}
function day(id,ten,trang,chu,ds,thi=[],cuoi){
  return s(id,ten,trang,<><p>{chu}</p><Luong ds={ds}/>{cuoi}</>,ds.length,thi)
}
function mau(ma,ten,trang,noiDung,hinh){
  return s('mau-'+ma.toLowerCase().replace(/[/\.]/g,'-'),ten,trang,<>{hinh}<BaiMau><ol style={{listStyle:'decimal outside',paddingLeft:'1.4em'}}>{noiDung}</ol></BaiMau></>,1,[ma])
}
export default {
 id:'kiem-thu',so:9,ten:'Kiểm thử phần mềm',
 tomTat:'Từ một đồng thiếu trong ví đến quyết định đưa SCB vào sử dụng.',
 slides:[
 day('coc','Khách bấm cọc hai lần, ví bị trừ mấy lần?','1–6',
 <>Đơn 130.000đ cần cọc 30%. Hậu dùng ví thử nghiệm rồi gửi cùng yêu cầu hai lần. Kiểm thử phần mềm (software testing) cho ta bằng chứng rằng chương trình <Thi>đáp ứng yêu cầu</Thi> hoặc giúp <Thi>phát hiện lỗi</Thi> trước khi khách mất tiền.</>,
 [['Đầu vào','Ví có 500.000đ'],['SCB xử lý','Hai lượt bấm cho một đơn'],['Mong đợi','Ví còn 461.000đ'],['Nếu còn 422.000đ','SCB đã trừ hai lần']],[muc],
 <p>Ca mô phỏng cách dùng bình thường giúp xác nhận yêu cầu (validation testing). Ca cố làm lộ sai sót là kiểm thử tìm lỗi (defect testing). Chạy đạt mọi ca đã chọn vẫn có thể sót lỗi.</p>),
 day('doi-chieu','SCB tính đúng cọc mà khách vẫn không đặt được sân','7–8',
 <>Đặc tả ghi cọc 30%. Hậu kiểm tra phép tính, rồi nhờ người mới tự đặt sân. Hai việc này thuộc V&amp;V. Mức tin cậy cần đạt tùy mục đích phần mềm, mong đợi của khách và môi trường kinh doanh.</>,
 [['Kiểm định · Verification',<>So với <Thi>đặc tả</Thi>. Cọc có đúng 39.000đ?</>],['Thẩm định · Validation',<>So với <Thi>nhu cầu thật</Thi>. Khách có tự tìm ra nút cọc không?</>]],[vv],
 <HoiNhanh hoi="Đặc tả bỏ sót nhu cầu xem hạn giữ chỗ. Cách nào dễ phát hiện hơn?" luaChon={['Kiểm định','Thẩm định']} dapAn="Thẩm định. Khi thử đặt sân, khách sẽ hỏi mình còn bao lâu để cọc."/>),
 mau(vv,'Verification và validation khác gì? Vì sao cần cả hai?','4–13',<>
 <li>Kiểm định (verification) hỏi ta xây sản phẩm có đúng đặc tả không. Nhóm có thể rà thiết kế và chạy thử để xác nhận SCB trừ đúng 30% tiền sân.</li>
 <li>Thẩm định (validation) hỏi ta có xây đúng sản phẩm người dùng cần không. Nhóm cho khách thử đặt sân để biết họ có tự cọc kịp hạn hay không.</li>
 <li>Cần cả hai suốt quá trình phát triển vì đặc tả có thể thiếu nhu cầu, còn mã có thể sai dù yêu cầu đúng. Rà yêu cầu sớm, đối chiếu thiết kế rồi thử từng bản với khách giúp phát hiện cả hai loại sai lệch trước khi bàn giao.</li></>),
 day('thanh-tra','Đọc mã có thể thấy lỗi mà lần chạy đầu che mất','9–13',
 'Nếu đăng nhập hỏng, Hậu chưa chạy tới bước cọc. Khi thanh tra (inspection), người đọc vẫn thấy phép so sánh sai trong mã ví. Cách kiểm tra tĩnh này dùng được ngay với bản dở dang và còn giúp tìm thuật toán kém hiệu quả.',
 [['Thanh tra tĩnh','Rà yêu cầu, UML, kiến trúc, lược đồ dữ liệu, mã và dữ liệu thử'],['Kiểm thử động','Chạy bản mẫu hoặc chương trình để quan sát số dư và thời gian phản hồi']]),
 day('quy-trinh','Một ca kiểm thử bắt đầu bằng kết quả dự kiến','14–18',
 <>Trước khi chạy, Hậu ghi rõ dấu hiệu để kết luận đạt hay trượt. Giữ cả kết quả thực tế trong báo cáo để người khác có thể kiểm tra lại.</>,
 [[<Thi>Thiết kế ca</Thi>,'Ví đủ thì cọc được'],[<Thi>Chuẩn bị dữ liệu</Thi>,'Ví có 39.000đ'],[<Thi>Chạy chương trình</Thi>,'Ghi số dư thực tế'],[<Thi>Đối chiếu</Thi>,'Ví còn 0đ mới đạt']],[pha,muc]),
 day('giai-doan','Ai kiểm thử và họ muốn biết điều gì?','15–18, 41–42, 52–53, 60',
 'Cùng ca đặt cọc, Tuân muốn tìm lỗi khi ghép ví với đơn. Nhóm kiểm tra bản sắp giao cần biết bản ấy đã đủ tin cậy chưa. Chủ sân lại quan tâm liệu có thể dùng SCB trong ca trực đông khách.',
 [[<Thi>Trong phát triển</Thi>,'Nhóm phát triển tìm lỗi từ hàm đến hệ thống.'],[<Thi>Bản phát hành</Thi>,'Nhóm độc lập đối chiếu đặc tả.'],[<Thi>Người dùng</Thi>,'Khách thử và góp ý trong công việc thực tế.']],[pha,muc]),
 day('don-vi','Muốn biết hàm tính cọc sai ở đâu, hãy thử riêng nó','19–25',
 'Kiểm thử đơn vị (unit testing) cô lập một hàm, phương thức, lớp hoặc thành phần có giao diện xác định. Hãy thử cả dữ liệu thường lẫn bất thường. Công cụ như JUnit tự chạy và tự kiểm tra mỗi ca qua ba bước.',
 [['Thiết lập · Setup','Tạo đơn 130.000đ'],['Gọi · Call','Chạy hàm tính cọc'],['Xác nhận · Assert','So kết quả với 39.000đ']]),
 day('trang-thai','Thử một lớp cần đi qua cả các trạng thái của nó','20–22',
 'Với lớp trạm thời tiết, ta đặt rồi đọc mã trạm, thử riêng từng phương thức như reportWeather và reportStatus. Sau đó lần theo sơ đồ trạng thái để chọn chuỗi sự kiện phủ mọi trạng thái. Nếu có kế thừa, phải tìm cả hành vi nằm ở lớp cha.',
 [['Đang chạy','Đồng hồ báo đến giờ'],['Thu thập','Nhận xong dữ liệu, trở về chạy'],['Tổng hợp','Có yêu cầu báo cáo'],['Truyền tin','Gửi xong, trở về chạy']],
 [],<p>Thử thêm chuỗi tắt → khởi động → tắt và cấu hình → chạy → tự kiểm tra → truyền tin → chạy.</p>),
 s('bien','Chỉ thiếu 1đ là ví chuyển sang vùng bị từ chối','25–29',<>
 <p>Các giá trị mà chương trình xử lý cùng cách tạo thành một phân vùng tương đương (equivalence partition). Chọn đại diện mỗi vùng đầu vào và kiểm tra cả các nhóm kết quả. Ở sát ranh giới, hãy thử ngay dưới, đúng mốc và ngay trên mốc.</p><Bien/>
 <HoiNhanh hoi="Lập trình viên viết số dư > tiền cọc. Giá trị nào làm lộ lỗi?" luaChon={['38.999đ','39.000đ','39.001đ']} dapAn="39.000đ. Dấu > loại nhầm khách vừa đủ tiền."/>
 </>,3),
 day('diem','Phải xét điểm từng phần trước khi xếp loại tổng','29, 32–33',
 'Bài tập generate_grading nhận hai số nguyên. Hãy viết ca cho từng vùng, gồm cả đầu vào sai. Chẳng hạn, điểm thi 76 và bài tập 0 phải báo FM dù tổng đủ xếp loại A. Với mỗi mốc xếp loại, thử hai tổng sát nhau.',
 [['Điểm thi','0 đến 75, ngoài khoảng báo FM'],['Điểm bài tập','0 đến 25, ngoài khoảng báo FM'],['Cộng hai điểm hợp lệ','D dưới 30, C từ 30 đến 49, B từ 50 đến 69, A từ 70']],
 [],<p>Ví dụ, giữ bài tập ở 20. Điểm thi 49 cho B, còn 50 cho A.</p>),
 day('chi-dan','Kinh nghiệm chọn ca giúp phát hiện lỗi ngoài biên số','26, 29–31',
 'Kiểm thử theo chỉ dẫn (guideline-based testing) dùng kinh nghiệm về lỗi thường gặp. Với danh sách cho phép 4 đến 10 phần tử, thử độ dài 3, 4, 7, 10, 11. Nếu mỗi số phải từ 10.000 đến 99.999, thử thêm 9.999 và 100.000.',
 [['Chuỗi','Thử rỗng, một phần tử và nhiều độ dài. Đọc đầu, giữa, cuối.'],['Lặp và quá dài','Lặp cùng dữ liệu, kiểm tra cách xử lý khi tràn bộ đệm.'],['Đầu ra','Kích hoạt từng thông báo lỗi, thử kết quả sai miền, quá lớn hoặc quá nhỏ.']]),
 day('giao-dien','Hai thành phần đúng riêng lẻ vẫn có thể gọi sai nhau','34–39',
 'Một thành phần (component) gồm nhiều đối tượng phối hợp. Sau khi thử từng đối tượng, hãy gọi qua giao diện công khai để kiểm tra cam kết giữa hai bên. Giao diện ở đây là cách truyền tham số, dùng chung bộ nhớ, gọi thủ tục hoặc gửi thông điệp.',
 [['Dùng sai','Đơn đảo thứ tự mã ví và số tiền.'],['Hiểu sai','Đơn tưởng gửi yêu cầu là ví đã trừ tiền.'],['Sai thời điểm','Hai lượt cọc cùng đọc số dư cũ.']],
 [],<p>Thử tham số sát biên, con trỏ null và tình huống bên nhận báo lỗi. Gửi dồn thông điệp hoặc đổi thứ tự chạy khi dùng chung bộ nhớ.</p>),
 day('he-thong','Lần theo một lượt đặt sân để kiểm tra cả hệ thống','40–45',
 'Kiểm thử hệ thống (system testing) ghép cả phần mới lẫn phần dùng lại. Nhóm phát triển hoặc nhóm độc lập lần theo ca sử dụng (use-case testing) và biểu đồ tuần tự để xem dữ liệu có đến đúng nơi, đúng lúc như khi trạm thời tiết gửi báo cáo không.',
 [['Khách xác nhận','Web gửi mã đơn'],['Đặt sân','Kiểm tra hạn giữ chỗ'],['Ví','Ghi giao dịch thành công'],['Đặt sân','Khóa giờ, báo đã cọc']],
 [],<p>Không thể thử mọi tổ hợp. Nhóm có thể quy định phải thử từng chức năng trên menu với dữ liệu đúng và sai, rồi thử phối hợp các chức năng cùng menu.</p>),
 day('viet-ca','Viết test case từ từng nhánh của U016 Đặt cọc','14, 26–29, 43–45 · SCB, Kịch bản kiểm thử §2–3',
 <>Đọc quy tắc rồi tách luồng thành công, ngoại lệ và giá trị biên. Mỗi ca chỉ cần làm rõ một tình huống. Ngoài thiếu tiền, thử đơn hết hạn, đơn người khác hoặc hai lần cọc đồng thời. Đếm lại số ca và số chức năng đề yêu cầu.</>,
 [[<Thi>1. Mã, tên, mô tả</Thi>,'Đặt tên theo tình huống cần kiểm tra.'],[<Thi>2. Tiền điều kiện</Thi>,'Ghi ai đăng nhập, đơn ở trạng thái nào.'],[<Thi>3. Dữ liệu và bước</Thi>,'Chọn số cụ thể rồi ghi từng thao tác.'],[<Thi>4. Kết quả mong đợi</Thi>,'Tính trước số dư, trạng thái và số giao dịch.']],ca),
 s('bang-ca','Hai ca ở biên chỉ thay đổi một đồng','14, 27–29 · SCB, Báo cáo kiểm thử §2.2–3',<>
 <SoSanh cot={['U016 · Đặt cọc','Ví vừa đủ','Ví thiếu 1đ']} hang={[
 ['Mã','COC-02','COC-03'],['Tên','Cọc hết số dư','Từ chối cọc thiếu tiền'],
 ['Mô tả','Kiểm tra dấu ≥ tại mốc cọc.','Kiểm tra ví không bị âm.'],
 ['Tiền điều kiện','A đã đăng nhập, đơn A chờ cọc và còn hạn.','B đã đăng nhập, đơn B chờ cọc và còn hạn.'],
 ['Dữ liệu vào','Đơn A 130.000đ, ví 39.000đ.','Đơn B 130.000đ, ví 38.999đ.'],
 ['Các bước','1. Mở đơn A. 2. Xác nhận cọc. 3. Xem đơn và lịch sử ví.','1. Mở đơn B. 2. Xác nhận cọc. 3. Xem đơn và lịch sử ví.'],
 ['Mong đợi','Đã đặt cọc, ví còn 0đ. Một giao dịch chuyển 39.000đ sang ví hệ thống.','Báo thiếu tiền, đơn vẫn chờ cọc. Ví còn 38.999đ, không phát sinh giao dịch.']
 ]}/></>,1,ca),
 s('tdd','Viết ca vừa đủ tiền trước khi sửa điều kiện cọc','46–49',<>
 <p>Trong phát triển theo hướng kiểm thử (test-driven development, TDD), nhóm <Thi>viết test trước khi cài đặt</Thi> từng hành vi nhỏ. Chạy để thấy test mới thất bại đúng lý do, viết vừa đủ mã để đạt, rồi sửa cấu trúc mà giữ nguyên hành vi.</p><Vong/>
 <p>Sau khi dọn mã, chạy lại cả bộ. Chỉ chuyển sang hành vi tiếp theo khi <Thi>mọi test đều đạt</Thi>.</p></>,3,[tdd]),
 day('hoi-quy','Sửa cọc có thể làm hỏng cả chức năng hoàn tiền','49–50',
 <>Hôm qua hủy sân vẫn hoàn tiền đúng. Hôm nay Tuân sửa hàm tính cọc mà chức năng hủy cũng dùng. <Thi>Kiểm thử hồi quy</Thi> (regression testing) chạy lại các ca cũ sau thay đổi để phát hiện chức năng từng chạy đúng nay bị hỏng. Chạy tay mỗi lần rất tốn công.</>,
 [['Thay đổi','Sửa cách tính cọc'],['Chạy tự động','Thử cả cọc lẫn hoàn tiền'],['Quyết định','Chỉ nhận thay đổi nếu mọi ca đạt']],[tdd],
 <HoiNhanh hoi="Test mới đạt nhưng hoàn tiền sai. Có nhận thay đổi?" luaChon={['Có','Chưa']} dapAn="Chưa. Phải sửa lỗi hồi quy và chạy lại cả bộ."/>),
 mau(tdd,'TDD có đặc trưng, điểm mạnh và điểm yếu gì?','47–50 · Bài 10, trang 26–29',<>
 <li>Đặc trưng. TDD đan xen kiểm thử và lập trình theo từng phần nhỏ. Viết test trước, thấy test thất bại rồi viết mã để đạt. Cải tiến cấu trúc, chạy lại mọi test và chỉ đi tiếp khi tất cả đều đạt.</li>
 <li>Điểm mạnh. Mỗi phần mới đều có test nên tăng độ bao phủ. Bộ test mô tả hành vi và tự động kiểm tra hồi quy. Nếu vừa sửa mà test hỏng, ta dễ khoanh vùng lỗi trong phần mới sửa.</li>
 <li>Điểm yếu. Lập trình viên dễ bỏ qua ca khó. Luồng chuyển màn hình phức tạp khó tách thành test đơn vị nhỏ. Mọi test đều đạt cũng chưa chứng minh bộ test đủ bao phủ.</li></>),
 day('release','Bản sắp giao cần bằng chứng đáp ứng từng yêu cầu','51–55',
 <>Nhóm độc lập thử bản phát hành (release testing) như một <Thi>hộp đen</Thi>. Họ suy ca từ đặc tả, quan sát đầu ra để xét chức năng, hiệu năng và độ tin cậy. Chẳng hạn, MHC-PMS phải cảnh báo đúng từng thuốc gây dị ứng khi kê đơn.</>,
 [['Không dị ứng','Không hiện cảnh báo.'],['Một hoặc nhiều thuốc','Thử kê riêng rồi kê cùng. Mỗi thuốc gây dị ứng phải có cảnh báo riêng.'],['Bỏ qua cảnh báo','Hệ thống phải yêu cầu nhập lý do.']],[pha,muc]),
 day('kich-ban','Một chuyến thăm bệnh nối nhiều yêu cầu trong một ca','56–57',
 'Từng chức năng của MHC-PMS có thể chạy đúng nhưng y tá vẫn mất ghi chú sau khi về phòng khám. Kiểm thử theo kịch bản (scenario testing) mô phỏng trọn một ngày làm việc để phát hiện chỗ đứt giữa các chức năng.',
 [['Trước khi đi','Đăng nhập, in lịch thăm, tải và mã hóa hồ sơ.'],['Tại nhà','Giải mã, tra tác dụng phụ trong cơ sở dữ liệu thuốc và ghi chú.'],['Kết thúc','Đặt nhắc hẹn, mã hóa lại rồi tải hồ sơ lên.'],['Về phòng khám','Kiểm tra danh sách cần gọi lại.']]),
 s('tai','Tăng tải để biết khi nào SCB chậm và khi nào ngừng trả lời','58',<>
 <p>SCB phải hiện trang tìm sân trong 3 giây ở 95% lượt tải. <Thi>Performance testing</Thi> tăng dần tải sát thực tế để đo hiệu năng. <Thi>Stress testing</Thi> cố đẩy hệ thống quá sức để quan sát cách nó lỗi.</p><Tai/>
 <p>Đồ thị minh họa, không phải số đo SCB. Phân vị 95 là thời gian mà 95% lượt tải không vượt quá.</p></>,3,[tai]),
 mau(tai,'Performance testing và stress testing khác nhau thế nào?','58',<>
 <li>Kiểm thử hiệu năng (performance testing) đo khả năng đáp ứng của hệ thống theo tải. Nhóm mô phỏng cách dùng thực tế và tăng tải đều để xác định lúc hiệu năng vượt giới hạn chấp nhận được. Ví dụ, đo xem 95% lượt tìm sân có hoàn tất trong 3 giây không.</li>
 <li>Kiểm thử sức chịu đựng (stress testing) là một dạng kiểm thử hiệu năng. Nhóm cố tình tạo quá tải để quan sát hành vi khi hệ thống gặp lỗi. Chẳng hạn, khi quá nhiều khách cùng đặt sân, SCB từ chối yêu cầu hay vẫn trừ tiền mà không ghi đơn?</li></>),
 day('nguoi-dung','Khách thử SCB ngay lúc sân đông','59–61',
 'Mạng chập chờn và thao tác vội tại quầy ảnh hưởng đến tốc độ, độ tin cậy, khả năng chịu lỗi và mức dễ dùng. Phòng thử khó tái hiện hết, nên sau khi thử bản phát hành vẫn cần người dùng thử và góp ý.',
 [[<Thi>Alpha</Thi>,'Khách cùng nhóm phát triển thử tại nơi phát triển.'],[<Thi>Beta</Thi>,'Khách dùng bản thử trong môi trường của mình rồi báo lỗi.'],[<Thi>Acceptance</Thi>,'Khách hàng kiểm tra để quyết định có nhận triển khai hay không.']],[pha,muc]),
 day('chap-nhan','Muốn nghiệm thu, hai bên phải thống nhất thế nào là đạt','62',
 'Chủ sân yêu cầu người mới tự tìm, đặt và cọc trong 5 phút. Với kiểm thử chấp nhận (acceptance testing), hai bên thỏa thuận cách đo trước khi thử. Nếu kết quả chưa đạt, khách và nhóm cùng xem báo cáo rồi quyết định có nhận bản này.',
 [['1. Đặt tiêu chí','2. Lập kế hoạch thử với người mới'],['3. Soạn ca','4. Chạy thử và ghi thời gian'],['5. Thương lượng kết quả','6. Chấp nhận hoặc từ chối']],
 [],<HoiNhanh hoi="Khách tự dùng bản thử rồi báo lỗi, chưa quyết định nghiệm thu. Đây là gì?" luaChon={['Alpha','Beta','Acceptance']} dapAn="Beta. Acceptance gắn với quyết định nhận hệ thống."/>),
 mau(pha,'Quy trình kiểm thử có những pha nào?','14–17, 52–53, 60–61',<>
 <li>Thiết kế ca kiểm thử. Từ yêu cầu, chọn tình huống và ghi kết quả mong đợi, chẳng hạn ví vừa đủ thì cọc thành công.</li>
 <li>Chuẩn bị dữ liệu. Tạo đơn còn hạn, cần cọc 39.000đ và ví có đúng 39.000đ.</li>
 <li>Thực thi. Chạy chương trình với dữ liệu đã chuẩn bị, ghi lại số dư và trạng thái đơn thực tế.</li>
 <li>Đối chiếu. So kết quả thực tế với dự kiến, kết luận đạt hay không và lập báo cáo.</li>
 <li>Xét theo vòng đời, nhóm phát triển thử để tìm lỗi, nhóm độc lập thử bản phát hành để xác nhận yêu cầu, người dùng thử để góp ý hoặc nghiệm thu.</li></>),
 mau(muc,'Kiểm thử nhằm mục đích gì và gồm những pha nào?','4–6, 14–17, 52–53, 60–61',<>
 <li>Mục đích. Kiểm thử cho người phát triển và khách hàng thấy phần mềm đáp ứng yêu cầu, đồng thời phát hiện hành vi sai trước khi sử dụng. Kiểm thử có thể chỉ ra lỗi tồn tại nhưng không chứng minh hết lỗi.</li>
 <li>Trong phát triển, nhóm thử đơn vị, thành phần và hệ thống đã tích hợp để tìm lỗi.</li>
 <li>Ở bản phát hành, nhóm độc lập đối chiếu bản sắp giao với đặc tả để xác nhận đủ điều kiện sử dụng.</li>
 <li>Ở pha người dùng, người dùng thử, góp ý hoặc quyết định chấp nhận triển khai.</li>
 <li>Trong mỗi đợt, ta thiết kế ca, chuẩn bị dữ liệu, chạy chương trình rồi so kết quả với dự kiến và báo cáo.</li></>),
 s('chu-v','Đi lên chữ V, ta kiểm tra gì?','63',<>
 <p>Bên trái, nhóm đi từ yêu cầu xuống mã và <Thi>lập kế hoạch kiểm thử sớm</Thi>. Từ đáy, nhóm thử từng đơn vị rồi ghép dần lên. Đọc ngang để biết mỗi phép thử đối chiếu với tài liệu nào.</p><ChuV/></>,5,v),
 mau(v[0],'Mô hình V tổ chức phát triển và kiểm thử thế nào?','63',<>
 <li>Nhánh xuống phân tích từ tổng thể đến chi tiết. Nhóm đặc tả yêu cầu, đặc tả hệ thống, thiết kế hệ thống rồi thiết kế chi tiết. Ngay khi làm mỗi mức, nhóm chuẩn bị cách kiểm tra tương ứng.</li>
 <li>Ở đáy, nhóm viết mã từng mô đun và kiểm thử đơn vị theo thiết kế chi tiết.</li>
 <li>Nhánh lên ghép các đơn vị và kiểm tra tích hợp hệ thống con theo thiết kế hệ thống. Sau đó kiểm tra tích hợp toàn hệ thống theo đặc tả hệ thống.</li>
 <li>Khách hàng kiểm thử chấp nhận theo yêu cầu ban đầu trước khi đưa phần mềm vào sử dụng.</li></>),
 mau(v[1],'V-Model có những pha nào? Vì sao gọi là chữ V?','63',<>
 <li>Nhánh trái đi xuống qua đặc tả yêu cầu, đặc tả hệ thống, thiết kế hệ thống và thiết kế chi tiết. Nhóm lập kế hoạch kiểm thử song song với các pha này.</li>
 <li>Đáy chữ V là nơi viết mã và thử từng đơn vị. Nhánh phải đi lên qua kiểm thử tích hợp hệ thống con, tích hợp hệ thống rồi kiểm thử chấp nhận trước khi vận hành.</li>
 <li>Tên gọi xuất phát từ <Thi>hai nhánh gặp nhau ở bước viết mã</Thi>. Phạm vi thu hẹp dần khi phân rã và mở rộng dần khi tích hợp. Mỗi mức kiểm thử đối chiếu với mức mô tả tương ứng bên trái.</li></>),
 mau(v[2],'Vẽ V-Model và nêu ngắn gọn các đặc điểm','63',<>
 <li>Nhánh trái phân rã yêu cầu đến thiết kế chi tiết. Nhóm chuẩn bị kế hoạch kiểm thử từ khi đặc tả và thiết kế.</li>
 <li>Hai nhánh gặp nhau ở bước viết mã nên tạo thành chữ V. Từ đáy, nhóm thử từng đơn vị rồi tích hợp dần thành hệ thống.</li>
 <li>Đường ngang nối mức kiểm thử với căn cứ đánh giá. Chẳng hạn khách hàng dùng yêu cầu ban đầu để kiểm thử chấp nhận trước khi vận hành.</li></>,<ChuV gon/>),
 day('ho-tro','AI có thể soạn ca và chạy thử U016','Testing With AI Assist, trang 1–6',
 'Đưa cho AI câu chuyện người dùng hoặc tiêu chí chấp nhận cùng một, hai ca mẫu. Yêu cầu tách luồng đúng, luồng lỗi và ca biên như nhập trống, ký tự lạ, quá dài hay hết phiên. Đối chiếu với quy tắc cọc trước khi nhập bảng CSV vào Jira hoặc TestRail.',
 [['Chạy xuyên suốt (E2E)','Cung cấp bước và bộ chọn phần tử để sinh mã Playwright hoặc Cypress.'],['Tìm lỗi','Tác nhân mở trình duyệt, chụp ảnh, đọc lỗi console và mạng để sửa kịch bản.'],['So giao diện','Applitools hoặc Percy so ảnh tìm chữ đè, sai màu, kích thước. BrowserStack thử nhiều trình duyệt và thiết bị.']],
 [],<p>Nếu cần xuất hiện trong tìm kiếm AI, kiểm tra robots.txt có chặn nhầm trình thu thập như GPTBot hay OAI-SearchBot không.</p>),
 day('tong-ket','Tự kiểm tra bằng cách lần theo một đồng còn thiếu','4–63',
 'Khách có 38.999đ, đơn cần cọc 39.000đ. Trước khi nhìn đáp án, hãy tự viết kết quả mong đợi, chỉ ra mức thử phù hợp rồi giải thích tại sao một phép thử hàm vẫn chưa đủ để giao SCB cho chủ sân.',
 [['Đơn vị','Hàm kiểm tra số dư phải trả về thiếu tiền.'],['Tích hợp','Ví và đơn giữ nguyên, không có giao dịch.'],['Người dùng','Khách hiểu lý do bị từ chối và biết đơn còn chờ cọc.']])
 ]}

