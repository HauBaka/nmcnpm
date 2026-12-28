import {Thi, BaiMau, HoiNhanh, SoSanh} from '../../khung'
import {BuocViec, Poker, Sprint, ConLai} from './hinh'

const xp='26h1/I.1', ag='22h3-a/I.1', xa='22h3-a/I.2', scrum='24h1/I.1b'
const soSanh=['23h1/I.2b','24h1/I.1a','23h2/I.1a']
function s(id,ten,trang,nd,buoc=1,thi=[]){
 return {id,ten,nguon:trang==='Bổ sung'||trang.startsWith('Quản')?trang:'Bài 10, trang '+trang,
 noiDung:<div className={"ag10 "+id}>{nd}</div>,buoc,thi}
}
function day(id,ten,trang,chu,ds,thi=[],cuoi){
 return s(id,ten,trang,<><p>{chu}</p><BuocViec ds={ds}/>{cuoi}</>,ds.length,thi)
}
function mau(id,ma,ten,trang,nd){
 return s(id,ten,trang,<BaiMau><ol>{nd}</ol></BaiMau>,1,[ma])
}
export default {
 id:'agile',so:10,ten:'Phương pháp linh hoạt',
 tomTat:'Theo một yêu cầu đặt cọc từ lúc khách góp ý đến khi nhóm giao bản chạy được.',
 slides:[
 day('giu-cho','Khách vừa bấm thử đã hỏi còn mấy phút để cọc','1–5, 8',
 'SCB giữ sân tối đa 10 phút. Khi thử đặt, khách muốn thấy đồng hồ đếm ngược. Nếu đợi làm xong cả hệ thống mới hỏi khách, nhóm sẽ phải sửa nhiều màn hình. Phát triển linh hoạt (agile) cho người dùng thử từng phần từ sớm.',
 [['Làm bản nhỏ','Khách chọn sân và giữ chỗ.'],['Cho khách dùng','Khách hỏi khi nào chỗ giữ hết hạn.'],['Sửa ở vòng sau','Nhóm thêm thời gian còn lại rồi mời khách thử lại.']]),
 s('ke-hoach','Hai cách làm khác nhau ở lúc chốt phần sẽ giao','4–8, 51',<>
 <p>Cuối thập niên 1990, nhiều nhóm muốn giảm thời gian làm tài liệu và đưa phần mềm ra sớm hơn. Họ dùng công cụ đồ họa trong môi trường lập trình để dựng nhanh giao diện rồi lấy phản hồi.</p>
 <SoSanh cot={['Điểm so','Hoạch định sẵn · Waterfall','Linh hoạt · Scrum']} hang={[
 ['Kế hoạch',<><Thi>Tách pha, định trước đầu ra.</Thi> Có thể lặp trong pha.</>,<><Thi>Đan xen đặc tả, thiết kế, lập trình và thử.</Thi></>],
 {b:2,o:['Khi yêu cầu đổi','Kiểm soát theo kế hoạch nên dễ theo dõi, nhưng sửa muộn tốn công.','Thương lượng từng vòng nên đổi nhanh, nhưng khó chốt trước toàn bộ phạm vi.']}
 ]}/><p>Waterfall là một ví dụ. Một quy trình hoạch định sẵn vẫn có thể giao sản phẩm từng phần.</p></>,2,soSanh),
 s('tuyen-ngon','Khi phải chọn, Tuyên ngôn Agile ưu tiên điều gì?','9',<>
 <p>Đăng có thể viết thêm tài liệu về đồng hồ hoặc cho khách đặt thử ngay. Tuyên ngôn Agile (Agile Manifesto) giúp nhóm cân nhắc khi thời gian có hạn. Cả hai cột đều có giá trị, nhóm ưu tiên cột bên trái.</p>
 <SoSanh cot={['Ưu tiên hơn','Vẫn có giá trị']} hang={[
 ['Cá nhân và tương tác','Quy trình và công cụ'],{b:2,o:['Phần mềm chạy được','Tài liệu đầy đủ']},
 {b:3,o:['Cộng tác với khách hàng','Thương lượng hợp đồng']},{b:4,o:['Đáp ứng thay đổi','Làm theo kế hoạch']}
 ]}/></>,4),
 day('khach','Khách chọn phần cần trước rồi dùng thử từng phần','10',
 <>Chủ sân muốn ngăn đặt trùng trước khi làm ghép đội. Hai nguyên lý đầu là <Thi>khách hàng tham gia</Thi> (customer involvement) và <Thi>giao dần từng phần</Thi> (incremental delivery). Người hiểu công việc quyết định thứ tự và đánh giá kết quả sau mỗi vòng.</>,
 [['Chọn ưu tiên','Chủ sân cần khóa giờ đã cọc.'],['Giao phần dùng được','Khách cọc xong, giờ đó ngừng nhận đơn.'],['Đánh giá','Chủ sân thử đặt lại cùng giờ rồi góp ý.']],[ag]),
 day('con-nguoi','Nhóm tự chọn cách làm để dễ sửa khi yêu cầu đổi','10',
 'Chủ sân có thể đổi chính sách cọc. Ba nguyên lý còn lại hướng dẫn nhóm tổ chức công việc và viết mã sao cho lần đổi tới ít tốn công. Nhóm tận dụng kinh nghiệm của từng người và bỏ những phần chưa cần.',
 [[<Thi>Con người hơn quy trình</Thi>,'Tận dụng sở trường của Tuân và Đăng, để cả hai tự chọn cách phối hợp.'],[<Thi>Chấp nhận thay đổi</Thi>,'Tách quy tắc tính cọc khỏi màn hình để đổi tỷ lệ ở một nơi.'],[<Thi>Giữ đơn giản</Thi>,'Bỏ cách tính trùng, chỉ giữ quy tắc đang dùng.']],[ag],
 <HoiNhanh hoi="Có mấy giá trị ưu tiên và mấy nguyên lý trong bài?" luaChon={['4 và 5','5 và 4']} dapAn="Tuyên ngôn nêu 4 cặp giá trị. Bài giảng dùng 5 nguyên lý để giải thích cách làm."/>),
 day('pham-vi','Có thể giao từng phần và gặp khách thường xuyên không?','11–13',
 <>Agile hợp với <Thi>sản phẩm nhỏ hoặc vừa</Thi>, nhóm nhỏ làm việc gần nhau. Với phần mềm đặt hàng, cần <Thi>khách cam kết tham gia</Thi> và ít ràng buộc bên ngoài. XP hướng dẫn kỹ thuật lập trình, còn Scrum giúp quản lý công việc từng vòng.</>,
 [['Chọn cách làm','Nhóm có thể kết hợp Scrum với Extreme Programming (XP).'],['Theo dõi','Nhóm ghi lại lượng việc hoàn thành từng vòng (velocity tracking).']],[ag],
 <p>Các phương pháp khác trong bài gồm Agile Modeling, AUP, DSDM, EssUP, FDD và OpenUP.</p>),
 mau('mau-nguyen-ly',ag,'Năm nguyên lý Agile và lúc áp dụng?','10–11',<>
 <li>Customer involvement. Customers set priorities and review each version.</li>
 <li>Incremental delivery. Customers choose useful features for each small release.</li>
 <li>People over process. Let skilled team members decide how to work together.</li>
 <li>Embrace change. Design for changing requirements to keep revisions affordable.</li>
 <li>Maintain simplicity. Simplify both the software and the process.</li>
 <li>When to apply. Agile suits small or medium products built by small, closely cooperating teams. For custom systems, use it when customers can participate throughout development and few external regulations constrain the work.</li></>),
 day('xp','XP rút ngắn cả vòng lập trình lẫn vòng giao phần mềm','14–17, 19–20',
 <>Trong Extreme Programming, khách chọn các câu chuyện cho đợt giao tới theo ưu tiên và thời gian. Nhóm <Thi>lập kế hoạch tăng dần</Thi>, tách việc rồi lập lịch. Mỗi <Thi>bản phát hành nhỏ</Thi> đều có một phần khách dùng được.</>,
 [['Chọn câu chuyện','Khách muốn cọc bằng ví.'],['Chia việc','Nhóm ước lượng rồi chốt lịch.'],['Làm và ghép','Có thể tạo nhiều bản mỗi ngày. Mọi test phải đạt.'],['Giao và đánh giá','Trong ví dụ XP, nhóm giao hai tuần một lần rồi chọn việc tiếp.']],[xp]),
 day('story','Từ lời khách, nhóm tách ra việc có thể ước lượng','17, 20–22',
 '“Tôi muốn đặt cọc bằng ví để chắc chắn có sân.” Đó là một câu chuyện người dùng (user story). Khách viết nhu cầu lên thẻ (story card). Nhóm chia câu chuyện thành tác vụ để ước lượng công sức và chi phí.',
 [['Kiểm tra đơn','Đơn còn trong hạn 10 phút?'],['Kiểm tra ví','Ví đủ 30% tổng tiền?'],['Ghi nhận','Chuyển tiền, khóa giờ và xác nhận đơn.']],[xp],
 <p>Trong ví dụ kê đơn, bác sĩ chọn thuốc cũ, thuốc mới hoặc tra danh mục. Nhóm tách việc đổi liều, chọn thuốc và kiểm tra giới hạn liều trước khi cho xác nhận.</p>),
 day('refactor','Đổi cấu trúc mã mà tiền cọc vẫn phải như cũ','17, 23–25',
 <>Thay vì đoán mọi chính sách tương lai, XP chọn <Thi>thiết kế đơn giản</Thi> đủ cho hiện tại. Nhóm thường xuyên <Thi>cải tiến mã</Thi> (refactoring), tức là làm mã dễ hiểu, dễ sửa mà giữ nguyên hành vi. Thay đổi lớn về kiến trúc vẫn có thể tốn kém.</>,
 [['Trước','Hai nơi cùng tính 130.000 × 30%.'],['Dọn mã','Đặt tên rõ và thay hai đoạn lặp bằng lời gọi hàm tính cọc.'],['Kiểm tra lại','Cả hai nơi vẫn trả về 39.000đ.']],[xp],
 <p>Nhóm cũng có thể sắp xếp lại cây kế thừa hoặc dùng hàm thư viện để bớt mã phải giải thích.</p>),
 day('test-first','Một ca viết trước giúp chốt nghĩa của “đủ tiền”','17–18, 26–29',
 <>Khách cùng nhóm viết ca chấp nhận cho từng câu chuyện. Khi <Thi>viết test trước</Thi> (test-first), lập trình viên phải chốt kết quả mong đợi trước khi viết hàm. Khi xong việc, nhóm <Thi>tích hợp liên tục</Thi> bằng cách ghép mã ngay và chạy mọi test cũ lẫn mới.</>,
 [['Viết ca tự chạy','Dùng JUnit kiểm tra ví vừa đủ.'],['Cài đặt','Cho phép cọc cả khi số dư bằng tiền cọc.'],['Ghép và chạy lại','Chỉ nhận bản khi mọi ca đạt.']],[xp],
 <p>Khách có thể bận hoặc ngại thử. Người viết dễ bỏ sót luồng chuyển màn hình phức tạp và khó biết bộ test đã đủ chưa.</p>),
 day('cap','Đổi cặp giúp nhiều người cùng hiểu mã ví','15, 18, 30–31',
 <>Khi <Thi>lập trình cặp</Thi> (pair programming), hai người cùng làm trên một đoạn mã. Một người viết, người kia rà ngay. Đổi cặp giúp mọi người học cách sửa mã của nhau và hỗ trợ <Thi>sở hữu tập thể</Thi>. Ai cũng có quyền sửa và chịu trách nhiệm về toàn bộ mã.</>,
 [['Tuân và Toàn','Toàn phát hiện điều kiện bỏ sót ví vừa đủ.'],['Toàn và Đăng','Cặp mới cùng sửa thông báo ở màn hình cọc.'],['Khi một người nghỉ','Vẫn có người hiểu cả quy tắc lẫn cách hiển thị.']],[xp],
 <p>Việc rà tại chỗ khuyến khích dọn mã. Năng suất của cặp có thể tương đương hai người làm riêng.</p>),
 day('ben-vung','Khách trả lời sớm giúp nhóm bớt làm lại sát hạn','15, 18–19, 28',
 <>Trong XP, <Thi>khách hàng tại chỗ</Thi> là đại diện người dùng làm cùng nhóm, luôn sẵn sàng quyết định yêu cầu. Nhóm giữ <Thi>nhịp làm việc bền vững</Thi> bằng cách tránh tăng ca kéo dài vì dễ giảm năng suất và chất lượng mã.</>,
 [['Chưa rõ quy tắc','Hủy trước đúng 24 giờ thì sao?'],['Khách chốt','Khách được hoàn 80% cọc.'],['Nhóm kiểm tra','Cọc 78.000đ thì hoàn 62.400đ.']],[xp],
 <HoiNhanh hoi="Bất kỳ cặp nào cũng được sửa mã ví. Đây là nguyên tắc gì?" luaChon={['Sở hữu tập thể','Tích hợp liên tục']} dapAn="Sở hữu tập thể nói về quyền sửa và trách nhiệm. Tích hợp liên tục nói về lúc ghép mã và chạy test."/>),
 mau('mau-xp',xp,'Nêu bốn nguyên tắc XP và đặc điểm của từng nguyên tắc','17–18',<>
 <li>Lập kế hoạch tăng dần. Khách hàng chọn các câu chuyện ưu tiên vừa với thời gian của đợt giao. Nhóm chia từng câu chuyện thành việc nhỏ để ước lượng.</li>
 <li>Phát hành nhỏ. Giao sớm tập chức năng tối thiểu có ích rồi bổ sung thường xuyên để nhận phản hồi, chẳng hạn cho đặt sân trước khi thêm ghép đội.</li>
 <li>Viết kiểm thử trước. Viết ca tự động mô tả kết quả mong đợi trước khi cài đặt chức năng, ví dụ ví vừa đủ phải được cọc.</li>
 <li>Lập trình cặp. Hai người cùng viết và rà mã, đổi cặp để chia sẻ kiến thức, phát hiện lỗi sớm và cùng chịu trách nhiệm.</li></>),
 day('scrum','Scrum quản lý việc giao phần mềm theo từng vòng','32–37',
 <>Nhóm vẫn phải giữ hạn giao và ngân sách. Scrum chia việc phát triển thành <Thi>các vòng có thời lượng cố định</Thi> gọi là sprint, thường <Thi>2 đến 4 tuần</Thi>. Nhóm chọn việc cho vòng tới dựa trên phần đã làm được và điều khách cần nhất.</>,
 [['Khởi đầu','Phác kế hoạch và kiến trúc.'],['Lặp sprint','Đánh giá, chọn việc, phát triển, duyệt kết quả rồi lặp lại.'],['Kết thúc dự án','Hoàn tất việc bàn giao.']],[scrum],
 <p>XP tập trung vào kỹ thuật viết mã. Đưa XP vào công ty có thể khó nếu quy trình quản lý đòi chốt sẵn mọi đợt giao.</p>),
 day('vai-tro','Ai chọn ưu tiên, ai gỡ vướng và ai làm sản phẩm?','35–36, 39–41 · SCB, Đề xuất dự án §4',
 <>Trong đồ án SCB, Hậu kiêm hai vai vì nhóm ít người. PO quyết định việc nào quan trọng, còn SM giúp nhóm làm việc thuận lợi. Theo bài giảng, nhóm phát triển nên có tối đa bảy người và <Thi>tự tổ chức</Thi> cách làm.</>,
 [[<Thi>Product Owner</Thi>,'PO đại diện nhu cầu nghiệp vụ, xếp ưu tiên và rà danh sách sản phẩm.'],[<Thi>Scrum Master</Thi>,'SM hướng dẫn Scrum, gỡ vướng và hạn chế gián đoạn từ bên ngoài.'],[<Thi>Development Team</Thi>,'Nhóm ước lượng, xây phần mềm và viết tài liệu cần thiết.']],[scrum],
 <p>PO có thể là khách hàng hoặc người quản lý sản phẩm. SM giúp nhóm làm đúng quy trình, không giao việc như một trưởng dự án.</p>),
 s('sprint','Thẻ “Cọc bằng ví” đi qua một sprint thế nào?','35–40',<>
 <p><Thi>Product backlog</Thi> chứa việc của cả sản phẩm, kể cả kiến trúc và tài liệu. Khi lập kế hoạch, nhóm cùng PO chọn việc ưu tiên và lập <Thi>sprint backlog</Thi> cho vòng này. Phần tăng thêm (increment) phải tích hợp xong, đã thử và <Thi>có thể bàn giao</Thi>.</p>
 <Sprint/></>,4,[scrum]),
 s('poker','Vì sao một người chọn 3 điểm, người khác chọn 13?','Quản lý dự án, trang 12',<>
 <p>Trong planning poker, PO đọc câu chuyện. Người phát triển và kiểm thử hỏi rõ tiêu chí chấp nhận. Mỗi người tự ước lượng công sức bằng điểm rồi cùng lật bài để tránh bị ý kiến đầu tiên chi phối.</p>
 <Poker/><p>Nếu lệch nhiều, người chọn thấp nhất và cao nhất giải thích rồi cả nhóm bầu lại đến khi thống nhất. Nếu điểm đã đồng đều, nhóm chốt ngay.</p></>,3),
 day('daily','Hôm nay nhóm cần gỡ vướng gì?','36, 38–42',
 <>Tại <Thi>Daily Scrum</Thi>, cả nhóm họp ngắn, tốt nhất là trực tiếp. Nhóm xem tiến độ và chọn việc trong ngày. Theo bài giảng, SM điều phối cuộc họp và liên lạc với khách hàng, quản lý bên ngoài.</>,
 [['Đã làm gì?','Đăng đã làm xong nút cọc.'],['Vướng ở đâu?','Web chưa biết mã lỗi thiếu tiền.'],['Hôm nay làm gì?','Tuân và Đăng thống nhất mã lỗi rồi thử cùng nhau.']],[scrum],
 <HoiNhanh hoi="Ai quyết định ưu tiên giữa cọc và ghép đội?" luaChon={['PO','SM','Người viết mã']} dapAn="PO xếp ưu tiên theo nhu cầu sản phẩm. Nhóm phát triển ước lượng và chọn lượng việc vừa sức."/>),
 s('burndown','Đường nằm ngang nghĩa là chưa xong thêm việc','Bổ sung',<>
 <p>Biểu đồ burndown cho biết còn bao nhiêu việc trong sprint. Ví dụ giả định, nhóm bắt đầu với 8 điểm. Nét đứt minh họa tiến độ đều. Nét liền chỉ giảm khi nhóm hoàn thành việc, dù mọi người vẫn có thể đang viết mã.</p>
 <ConLai/></>,3),
 day('review','Khách xem kết quả, nhóm xem lại cách làm','36–42 · SCB, Đề xuất dự án §4',
 <>Cuối sprint, nhóm trình diễn phần chạy được để <Thi>nhận phản hồi sớm</Thi>. Khi khách thấy góp ý của mình xuất hiện ở bản tiếp theo, hai bên dễ tin nhau hơn. Nhóm SCB lập kế hoạch năm sprint, mỗi vòng đều có bản chạy được.</>,
 [['Sprint Review','Khách thử cọc và đề nghị hiện hạn giữ chỗ.'],['Retrospective','Nhóm rút kinh nghiệm, quyết định thống nhất mã lỗi sớm hơn.'],['Sprint tiếp theo','PO cập nhật ưu tiên. Nhóm dựa vào lượng việc đã hoàn tất mỗi vòng (velocity) để chọn việc.']],[scrum]),
 mau('mau-scrum',scrum,'Scrum có đặc điểm, ưu điểm và nhược điểm gì?','34–43, 47–53',<>
 <li>Đặc điểm. Scrum tổ chức các sprint có độ dài cố định, thường 2 đến 4 tuần. PO xếp ưu tiên trong product backlog. Nhóm tự tổ chức, chọn việc cho sprint và họp ngắn hằng ngày. SM giúp gỡ vướng. Cuối vòng, nhóm trình bày phần mềm có thể bàn giao.</li>
 <li>Ưu điểm. Việc nhỏ dễ quản lý. Cả nhóm thấy tiến độ và xử lý trở ngại sớm. Khách nhận phần mềm thường xuyên, góp ý để nhóm điều chỉnh ưu tiên khi yêu cầu đổi.</li>
 <li>Nhược điểm. Nếu khách ít tham gia, nhóm dễ chọn sai việc. Nhóm phân tán khó trao đổi hằng ngày. Phạm vi thay đổi cũng khó khớp với hợp đồng chốt sẵn chức năng.</li></>),
 day('phan-tan','Làm ở nhà, làm sao biết bản của cả nhóm còn chạy?','43, 45–47, 56',
 <>Cùng một bản SCB, máy Đăng hiện nút cọc còn máy Tuân báo lỗi. Với Scrum phân tán (distributed Scrum), cả nhóm cần <Thi>môi trường phát triển chung</Thi> và <Thi>tích hợp liên tục</Thi> để mọi người thấy tình trạng cùng một bản.</>,
 [['Hỏi ngay','Nhắn tin hoặc gọi video để cùng xem lỗi.'],['Ghép mã','Hệ thống tự tạo bản mới và báo kết quả test cho cả nhóm.'],['Duyệt từ xa','PO họp video với nhóm để xem bản chạy và chốt phản hồi.']],[xa],
 <p>Nếu có thể, SM ngồi gần nhóm để biết khó khăn hằng ngày. PO nên gặp trực tiếp nhóm khi có dịp để xây dựng lòng tin.</p>),
 mau('mau-tu-xa',xa,'How can technology support distributed Scrum? What can go wrong?','43, 45–47, 56, 58',<>
 <li>Use video calls for daily meetings, sprint planning and reviews. Let the Product Owner watch the working software and give feedback. Use instant messaging for quick questions between meetings.</li>
 <li>Give everyone the same development environment. Use continuous integration to build and test changes automatically so everyone can see whether the shared version works.</li>
 <li>Time zones make live meetings difficult. Without informal conversations, misunderstandings last longer and the Scrum Master may miss blockers. Trust is harder to build remotely. Schedule regular contact with the Product Owner and arrange occasional visits when possible.</li></>),
 day('mo-rong','Mở rộng Agile cho hệ thống hay cho công ty?','44–46, 64',
 'Nếu nhiều nhóm cùng làm SCB, họ phải thống nhất cách ghép ví với đặt sân. Nếu cả công ty chuyển sang Agile, khó khăn còn nằm ở thói quen quản lý, chuẩn chất lượng và chênh lệch tay nghề.',
 [['Scaling up','Phối hợp nhiều nhóm để xây một hệ thống lớn.'],['Scaling out','Đưa Agile vào nhiều bộ phận của tổ chức đã quen làm theo kế hoạch.']],
 [],<p>Cả hai vẫn cần kế hoạch linh động, giao đều, tích hợp thường xuyên, viết test trước và trao đổi sát sao.</p>),
 s('hop-dong','Chốt toàn bộ chức năng từ đầu khiến đổi yêu cầu khó hơn','47–50',<>
 <p>Nếu hợp đồng SCB đã chốt từng màn hình, khách muốn thêm đồng hồ thì hai bên phải xem lại phạm vi. Cách tính tiền quyết định ai chịu rủi ro khi yêu cầu thay đổi.</p>
 <SoSanh cot={['Căn cứ thanh toán','Điều hai bên biết trước','Điểm khó']} hang={[
 ['Theo đặc tả','Khách biết chính xác phần phải giao.','Khó vừa làm vừa thương lượng chức năng.'],
 {b:2,o:['Theo thời gian','Khách trả theo thời gian nhóm làm việc.','Khó bảo đảm sẽ nhận đủ chức năng, dễ phát sinh tranh chấp.']}
 ]}/></>,2),
 day('bao-tri','Khi nhóm cũ rời đi, ai còn nhớ lý do hoàn 80%?','49–50, 55–57',
 'Nhiều tổ chức dành nhiều công sức cho bảo trì hơn phát triển mới. Với hệ thống dùng lâu, ít tài liệu và nhóm thay người, quy tắc dễ mất theo người viết. Muốn tiếp tục giao từng phần, nhóm mới cần biết lý do của quyết định cũ và gặp được khách hàng.',
 [['Tìm lại quyết định','Đọc tài liệu thiết kế và ca hủy đúng mốc 24 giờ.'],['Xác nhận thay đổi','Hỏi đại diện khách về chính sách mới.'],['Duy trì hiểu biết','Bàn giao quy tắc và cập nhật ca thử cùng mã.']]),
 s('can-bang','Phần nào cần chốt trước, phần nào có thể thử dần?','51–57',<>
 <p>Nhiều dự án kết hợp hai cách. SCB có thể chốt trước quy tắc dòng tiền và cho khách thử dần giao diện. Trước khi chọn, hãy xem ai cần duyệt và nhóm có đủ khả năng tự quyết đến đâu.</p>
 <SoSanh cot={['Xét yếu tố','Có thể làm dần','Nên hoạch định kỹ hơn']} hang={[
 ['Hệ thống','Nhỏ, giao được từng phần.','Lớn, dùng lâu, cần phân tích trước hoặc phải có tài liệu để được duyệt.'],
 {b:2,o:['Nhóm','Có kinh nghiệm, làm gần nhau, có công cụ theo dõi thay đổi thiết kế.','Phân tán, thuê ngoài hoặc cần thiết kế chi tiết để phối hợp.']},
 {b:3,o:['Tổ chức','Khách thường xuyên phản hồi.','Hợp đồng, văn hóa hoặc chuẩn nội bộ đòi đặc tả chi tiết.']}
 ]}/></>,3),
 day('xung-dot','Giao nhanh vẫn có thể lệch lịch kinh doanh','52–53',
 'Nhóm muốn chốt từng vòng nhưng bộ phận tiếp thị cần biết tính năng trước nhiều tháng. Người đại diện khách có thể quá bận hoặc khó nói thay cả chủ sân, khách và cơ quan quản lý. Khi các bên xếp ưu tiên khác nhau, nhóm khó chọn thay đổi cần làm trước.',
 [['Áp lực thời hạn','Nhóm bỏ qua việc đơn giản hóa mã.'],['Phối hợp dày đặc','Có người khó thích nghi với việc phải trao đổi liên tục.']],
 [],<HoiNhanh hoi="Một công ty đưa Agile vào tất cả phòng ban. Đó là gì?" luaChon={['Scaling up','Scaling out']} dapAn="Scaling out. Scaling up nói về việc xây một hệ thống lớn."/>),
 day('he-lon','Hệ thống lớn thường phải kết nối với phần mềm cũ','58–60, 62',
 'Giả sử SCB kết nối hệ thống kế toán cũ ở nhiều nơi. Đây là phát triển trên nền có sẵn (brownfield). Nhóm phải chốt trước giao diện giữa các hệ thống con. Nhiều việc chỉ là cấu hình để chúng trao đổi được dữ liệu.',
 [['Nhiều bên','Các nhóm khác múi giờ. Một PO khó đại diện mọi bên.'],['Ràng buộc','Quy định bên ngoài và thời gian mua sắm dài hạn chế thay đổi.'],['Vận hành lâu','Cần tài liệu kiến trúc vì khó giữ nguyên nhóm ban đầu.']]),
 day('ibm','Mô hình IBM mở rộng từ viết mã đến toàn bộ vòng đời','61',
 'Khi nhóm lớn dần, tự tổ chức vẫn cần đi cùng cơ chế quản lý phù hợp. Mô hình của IBM phân biệt ba phạm vi. Chẳng hạn, nhóm làm ví còn phải tính đến quy định mà cả hệ thống phải tuân thủ.',
 [['Core agile development','Nhóm tự tổ chức, tập trung xây phần có giá trị.'],['Disciplined agile delivery','Quản lý cả vòng đời bàn giao, cân nhắc giá trị và rủi ro.'],['Agility at scale','Điều chỉnh theo quy mô, địa lý, quy định và độ phức tạp của nghiệp vụ, công nghệ, tổ chức.']]),
 day('nhieu-nhom','Các nhóm phải hẹn ngày ghép bản trước khi trình diễn','62–64',
 'Nếu ví và đặt sân thuộc hai nhóm, mỗi bên có PO và SM riêng. Các kiến trúc sư cùng thống nhất thiết kế chung. Khi khó tích hợp liên tục toàn hệ thống, các nhóm vẫn cần tạo bản thường xuyên và giữ lịch phát hành đều.',
 [['Scrum of Scrums','Đại diện các nhóm gặp hằng ngày để nêu tiến độ và việc phụ thuộc nhau.'],['Release alignment','Hai bên hẹn cùng ngày giao để ghép thành bản hoàn chỉnh.'],['Demo','Chủ sân thử một lượt cọc qua cả hai phần.']]),
 day('nho','Tự kể lại một sprint bằng câu chuyện đặt cọc','9–11, 14–20, 34–46, 65',
 'Nếu thi hỏi nguyên lý Agile, nhớ năm cách làm từ khách tham gia đến giữ đơn giản. Nếu hỏi XP, giải thích từng kỹ thuật bằng một thao tác cụ thể. Với Scrum, hãy lần theo thẻ việc và chỉ ra ai quyết định ở từng bước.',
 [['Agile','Khách thử giữ chỗ và yêu cầu xem thời gian còn lại.'],['Scrum','PO xếp ưu tiên. Nhóm chọn việc, làm và trình diễn cuối sprint.'],['XP','Hai người viết test trước, ghép mã và chạy lại mọi ca.']])
 ]}

