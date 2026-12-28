import { Buoc, Nho, Thi, useBuoc } from '../../khung'
import './hinh.css'

const bac = ['Xác định yêu cầu','Thiết kế hệ thống và phần mềm','Lập trình và kiểm thử đơn vị','Tích hợp và kiểm thử hệ thống','Vận hành và bảo trì']
const nguoc = ['Sửa đặc tả','Đổi thiết kế','Sửa mã','Thử lại']
const xuoi = 'M12 14 V36 Q12 50 26 50 H114 Q128 50 128 64 V90 Q128 104 142 104 H230 Q244 104 244 118 V144 Q244 158 258 158 H346 Q360 158 360 172 V198 Q360 212 374 212 H462 Q476 212 476 226 V252 Q476 266 490 266 H590'
const lui = 'M358 224 H260 Q244 224 244 208 V186 Q244 170 228 170 H144 Q128 170 128 154 V132 Q128 116 112 116 H28 Q12 116 12 100 V66'

export function ThacNuoc() {
  const b=useBuoc()
  return <div className="cap-hinh">
    <div className="so-do" tabIndex={0} role="region" aria-label="Năm bậc thác nước">
      <svg width="700" height="324" viewBox="0 0 700 324" fill="currentColor" fontSize="18">
        {bac.map((ten,i)=><g key={ten} transform={`translate(${12+i*116} ${i*54})`}>
          <path d="M0 50H116" fill="none" stroke="var(--ke)" strokeWidth="6"/>
          <text x="10" y="35" fontWeight="600">{i+1}. {ten}</text>
        </g>)}
        <path d={xuoi} pathLength="1" className="dong-nuoc" fill="none" stroke="var(--nuoc)" strokeWidth="7"/>
        <circle r="6" fill="var(--nuoc)" className="cham-chay"><animateMotion path={xuoi} dur="3s" repeatCount="indefinite"/></circle>
        {b>=2 && <g key="loi">
          <path d={lui} pathLength="1" className="chay-nguoc" stroke="var(--loi)" fill="none" strokeWidth="5"/>
          <circle r="6" fill="var(--loi)" className="cham-chay"><animateMotion path={lui} dur="3s" repeatCount="indefinite"/></circle>
          {nguoc.map((s,i)=><text key={s} className="viec-lai" style={{animationDelay:(3-i)*.65+'s'}}
            x={15+i*116} y={143+i*54} fill="var(--loi)" fontSize="16" fontWeight="700">{s}</text>)}
        </g>}
      </svg>
    </div>
    <div>
      <p>Nhóm chốt luật hoàn cọc từ đầu. Theo mô hình thác nước (Waterfall), <Thi>xong pha trước mới sang pha sau</Thi>.</p>
      {b===1?<Nho>Dòng xanh đi từ yêu cầu đến vận hành. Nếu đến lúc ghép các phần lại, nhóm mới phát hiện đã hiểu sai luật hoàn cọc thì sao?</Nho>:
        <p className="loi">Đến pha 4, Hậu mới thấy khách huỷ trước đúng 24 giờ phải được hoàn 80% tiền cọc. Dòng đỏ chỉ những việc nhóm phải làm lại, từ sửa đặc tả đến kiểm thử.</p>}
    </div>
  </div>
}

const khu = [
  ['Chốt mục tiêu','Nhóm cần đảm bảo chỉ một khách giữ được sân. Tuân so sánh các cách khoá khung giờ trong tối đa 10 phút.'],
  ['Giảm rủi ro','Tuân dùng bản mẫu để mô phỏng hai khách cùng bấm giữ chỗ. Nếu cả hai đều thành công, cách khoá này chưa đạt.'],
  ['Phát triển và thẩm định','Nhóm chọn cách phát triển phù hợp, viết chức năng giữ chỗ rồi mời chủ sân kiểm tra kết quả.'],
  ['Lập kế hoạch','Nhóm xem lại kết quả và lên kế hoạch cho vòng sau. Chẳng hạn, chuyện gì xảy ra nếu khách cọc đúng lúc hết hạn giữ chỗ?'],
]
function cung(i) {
  return Array.from({length:41},(_,j)=>{
    const t = i+j/40, a = Math.PI*(1+t/2), r=14+t*17
    return (j?'L':'M')+(262+r*Math.cos(a))+' '+(180+r*Math.sin(a))
  }).join(' ')
}

export function XoanOc() {
  const b=useBuoc()
  return <div className="cap-hinh">
    <div className="so-do" tabIndex={0} role="region" aria-label="Bốn phân khu xoắn ốc">
      <svg width="524" height="368" fill="currentColor" fontSize="17" textAnchor="middle">
        <path d="M262 4V366 M4 180H520" stroke="var(--ke)" strokeDasharray="5 4"/>
        {['1. Mục tiêu','2. Rủi ro','3. Phát triển','4. Kế hoạch'].map((s,i)=>
          <text key={s} x={[94,430,430,94][i]} y={i<2?28:346} fill={b===i+1?'var(--xanh)':'currentColor'} fontWeight="700">{s}</text>)}
        {Array.from({length:b===5?8:b},(_,i)=><g key={i}>
          <path d={cung(i)} pathLength="1" fill="none" stroke={i>=4||b<5?'var(--xanh)':'var(--net)'}
            strokeWidth="5" className="phan-tu" style={{animationDelay:Math.max(0,i-4)*.6+'s'}}/>
        </g>)}
        <circle r="6" fill="var(--xanh)" className="cham-chay" key={b}>
          <animateMotion dur={b===5?'2.4s':'.6s'} fill="freeze" path={b===5?[4,5,6,7].map(cung).join(' '):cung(b-1)}/>
        </circle>
      </svg>
    </div>
    <div>
      <p>Hai khách cùng đặt sân lúc 19 giờ. Theo mô hình xoắn ốc Boehm (spiral model), nhóm xử lý nguy cơ trùng lịch thế nào?</p>
      {b<=4?<div className="vi-du"><strong>{b}. {khu[b-1][0]}</strong>{khu[b-1][1]}</div>:
        <Nho>Mỗi vòng là một pha. Các pha không cố định từ đầu. Sau mỗi vòng, nhóm chọn việc tiếp theo dựa trên rủi ro còn lại.</Nho>}
    </div>
  </div>
}

const viec = [
  ['Nghiệp vụ','0 0 8 26 20 24 S50 6 120 5 S330 0 480 0'],
  ['Yêu cầu','0 0 38 26 80 26 S160 3 270 5 S360 0 480 0'],
  ['Phân tích, thiết kế','0 0 45 2 72 8 S143 34 202 18 S245 24 304 11 S380 0 480 0'],
  ['Cài đặt','0 0 98 1 134 6 S228 23 286 24 S363 30 392 11 S434 0 480 0'],
  ['Kiểm thử','0 0 66 0 108 6 S125 0 175 8 S203 1 251 10 S298 1 330 16 S380 1 480 0'],
  ['Triển khai','0 0 230 0 300 2 S354 7 411 21 S458 2 480 0'],
  ['Cấu hình, thay đổi','0 0 40 3 140 6 S240 21 390 14 S450 12 480 0'],
  ['Quản lý dự án','0 0 8 19 50 10 S83 19 125 10 S180 22 230 12 S302 19 340 10 S370 23 415 12 S460 24 480 0'],
  ['Môi trường, công cụ','0 0 32 17 90 10 S192 7 324 3 S400 2 480 0'],
]
export function KhoiLuong() {
  const b=useBuoc()
  return <div className="cap-hinh">
    <div className="so-do" tabIndex={0} role="region" aria-label="Khối lượng tương đối qua bốn pha RUP">
      <svg width="686" height="376" fill="currentColor" fontSize="16">
        {['Khởi động','Phát triển','Xây dựng','Chuyển tiếp'].map((ten,i)=>
          <g key={ten}><text x={265+i*120} y="22" textAnchor="middle" fontWeight="600">{ten}</text>
            <path d={`M${205+i*120} 30V365`} stroke="var(--ke)" strokeDasharray="4 3"/></g>)}
        {viec.map(([s,d],i)=><g key={s} transform={`translate(0 ${66+i*37})`}>
          <text y="-5">{s}</text>
          <path d="M205 0H685" stroke="var(--ke)"/>
          {b>=1+Math.floor(i/3) && <path className="khoi" d={'M0 0 C'+d+' Z'} transform="translate(205 0) scale(1 -1)"
            fill={['var(--ink-2)','var(--nuoc)','var(--net)'][Math.floor(i/3)]}/>}
        </g>)}
      </svg>
    </div>
    <div>
      <p>Mỗi hàng là một luồng công việc (workflow). Dải màu càng cao, nhóm càng dành nhiều công sức cho việc đó.</p>
      {b===1 && <p>Nhóm dùng use case để mô tả công việc, người tham gia và yêu cầu. Khi thiết kế, nhóm vẽ kiến trúc, các thành phần, đối tượng và trình tự trao đổi giữa chúng.</p>}
      {b===2 && <p>Nhóm có thể sinh mã từ mô hình rồi ghép các phần thành hệ con. Nhóm vừa lập trình vừa kiểm thử, sau đó thử toàn hệ thống trước khi phát hành và cài đặt.</p>}
      <Buoc n={3}><p>Nhóm kiểm thử từ sớm, thử nhiều nhất khi xây dựng và tiếp tục thử khi triển khai.</p></Buoc>
      <Buoc n={3}><p>RUP gọi cách xem dự án theo từng công việc là góc nhìn tĩnh (static perspective). Ba luồng hỗ trợ giúp nhóm kiểm soát thay đổi, quản lý tiến độ và chuẩn bị công cụ.</p></Buoc>
    </div>
  </div>
}
