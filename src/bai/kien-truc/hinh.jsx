import { useId } from 'react'
import { SoDo, useBuoc } from '../../khung'

function Hinh({ten, cao, children}) {
  const id = useId()
  return <svg viewBox={'0 0 1160 '+cao} style={{width:'100%',maxHeight:440}} role="img" aria-label={ten}
    fontSize="20" textAnchor="middle" fill="currentColor">
    <defs><marker id={id} orient="auto" markerWidth="8" markerHeight="8" refX="7" refY="4">
      <path d="M0 0L8 4 0 8Z" fill="var(--xanh)"/>
    </marker></defs>
    {children('url(#'+id+')')}
  </svg>
}

export function Tang({thuVien=false}) {
  const b=useBuoc()
  const ds=thuVien ? [
    ['Trình duyệt','Gửi từ khóa'],['Quản lý biểu mẫu','Kiểm tra quyền'],
    ['Tìm kiếm','Gộp kết quả'],['Kho tài liệu','Tra từng kho']
  ] : [
    ['Web','Gửi mã đơn'],['API','Kiểm tra quyền'],
    ['Nghiệp vụ','Tính cọc 30%'],['Dữ liệu','Ghi giao dịch']
  ]
  const dangXuLy=thuVien ? -1 : 3-Math.abs(4-b)
  const cach=thuVien?60:76
  return <Hinh ten="Yêu cầu đi xuống, kết quả đi lên qua bốn tầng" cao={thuVien?232:296}>{mui=><>
    {ds.map(([ten,viec],i)=><g key={ten} transform={'translate(0 '+(4+i*cach)+')'}>
      <rect x="224" width="712" height={thuVien?44:52} rx="4" fill="var(--card)"
        stroke={i===dangXuLy?'var(--xanh)':'var(--net)'} strokeWidth={i===dangXuLy?3:1.5}/>
      <text x="412" y="30" fontWeight="700">{ten}</text>
      <text x="768" y="30">{viec}</text>
      {i<3 && <g fill="none" stroke="var(--xanh)" strokeWidth="2" markerEnd={mui}>
        <path d={'M224 32H164V'+(cach+12)+'H220'} opacity={thuVien||b>=i+2?1:0.2}/>
        <path d={'M936 '+(cach+12)+'H996V32H940'} opacity={(thuVien?b===2:b>=7-i)?1:0.2}/>
      </g>}
    </g>)}
    <text x="88" y={cach*2}>Yêu cầu</text>
    <text x="1072" y={cach*2}>Kết quả</text>
  </>}</Hinh>
}

export function MVC() {
  const b=useBuoc()
  return <Hinh ten="Controller cập nhật Model, Model báo View vẽ lại lịch" cao={292}>{mui=><>
    {[[408,8,'Model','Trạng thái và quy tắc giữ chỗ'],[24,196,'View','Lịch ngày hoặc lịch tuần'],[792,196,'Controller','Xử lý yêu cầu giữ chỗ']].map(([x,y,ten,viec])=>
      <g key={ten} transform={'translate('+x+' '+y+')'}>
        <rect width="344" height="88" rx="4" stroke="var(--net)" fill="var(--card)"/>
        <text x="172" y="36" fontWeight="700">{ten}</text>
        <text x="172" y="64">{viec}</text>
      </g>)}
    {[
      ['M368 224H788',580,212,'1. Gửi thao tác giữ chỗ'],
      ['M1040 196V64Q1040 52 1028 52H756',892,40,'2. Yêu cầu giữ chỗ'],
      ['M408 52H132Q120 52 120 64V192',264,40,'3. Báo lịch thay đổi'],
      ['M288 196V148Q288 136 300 136H480V100',388,164,'4. Đọc lại lịch'],
      ['M792 264H372',580,288,'Chọn màn hình']
    ].map(([d,x,y,ten],i)=> (i<2||b===2) && <g key={d}>
      <path d={d} stroke="var(--xanh)" fill="none" strokeWidth="2" markerEnd={mui}/>
      <text x={x} y={y}>{ten}</text>
    </g>)}
  </>}</Hinh>
}

export function HaiTruc() {
  const b=useBuoc()
  return <Hinh ten="C4 tăng độ chi tiết theo chiều ngang. Bốn góc nhìn cùng soi kịch bản cọc theo chiều dọc." cao={256}>{mui=><>
    <text x="124" y="32" fontWeight="700">C4 · Phóng to</text>
    <path d="M244 24H1136" fill="none" stroke="var(--xanh)" strokeWidth="2" markerEnd={mui}/>
    {['Context · SCB','Container · API','Component · Đặt sân','Code · DonDatSan'].map((s,i)=>
      <text key={s} x={324+i*232} y="60">{s}</text>)}
    {b===2 && <>
      <text x="124" y="156" fontWeight="700">4+1 · Đổi góc nhìn</text>
      <text x="124" y="188">+1 · Đặt cọc</text>
      <path d="M244 88V240" stroke="var(--xanh)" strokeWidth="3"/>
      {['Logical|Đơn liên hệ với Ví thế nào?','Process|Yêu cầu nào khóa ví trước?',
        'Development|Gói Đặt sân cần gói nào?','Physical|Máy nào chạy MariaDB?'].map((s,i)=>
        <g key={s} transform={'translate(244 '+(104+i*40)+')'} textAnchor="start">
          <circle r="6" fill="var(--xanh)"/>
          <text x="36" y="8" fontWeight="700">{s.split('|')[0]}</text>
          <text x="316" y="8">{s.split('|')[1]}</text>
        </g>)}
    </>}
  </>}</Hinh>
}

const nut=(x,y,ten,b=1)=>({x,y,ten,w:264,h:84,b})

export function Api() {
  return <SoDo w={1160} h={356} ten="Sáu thành phần cùng chạy trong API"
    vung={[{x:4,y:4,w:1152,h:348,ten:'API của SCB · Python FastAPI'}]}
    nut={{
      quyen:nut(24,56,'Xác thực và phân quyền'),san:nut(24,240,'Sân và bảng giá'),
      dat:{...nut(448,56,'Đặt sân và giữ chỗ'),h:112,loai:'nhan'},
      nen:nut(448,240,'Tiến trình nền nhả giữ chỗ'),
      vi:nut(872,56,'Ví và dòng tiền'),huy:nut(872,240,'Hủy, kết toán, ghép đội')
    }}
    noi={[
      {tu:'dat',den:'quyen',nhan:'Kiểm quyền'},
      {tu:'dat',den:'vi',nhan:'Chuyển cọc'},
      {tu:'dat',den:'san',nhan:'Tra giá',qua:[[360,140],[360,280]]},
      {tu:'huy',den:'dat',nhan:'Hủy đơn',qua:[[800,280],[800,140]]},
      {tu:'nen',den:'dat',nhan:'Nhả chỗ'}
    ]}/>
}

export function Kho() {
  return <SoDo w={1160} h={268} ten="Mỗi công cụ chỉ trao đổi với kho dự án"
    nut={{
      uml:nut(8,8,'Trình sửa UML'),ma:nut(8,176,'Trình sửa mã'),
      kho:{...nut(448,80,'Kho dự án'),loai:'kho',h:108},
      sinh:nut(888,8,'Bộ sinh mã',2),bao:nut(888,176,'Bộ tạo báo cáo',2)
    }}
    noi={[
      {tu:'uml',den:'kho',nhan:'Ghi mô hình',qua:[[388,48],[388,112]]},
      {tu:'ma',den:'kho',nhan:'Lưu mã',qua:[[388,216],[388,156]]},
      {tu:'kho',den:'sinh',nhan:'Đọc mô hình',qua:[[772,112],[772,48]]},
      {tu:'kho',den:'bao',nhan:'Đọc mã',qua:[[772,156],[772,216]]}
    ]}/>
}

export function MayChu() {
  return <SoDo w={1160} h={256} ten="Ba máy khách truy cập các máy chủ qua Internet"
    nut={{
      a:nut(8,8,'Máy khách A'),b:nut(448,8,'Máy khách B',2),c:nut(888,8,'Máy khách C',2),
      mang:{x:8,y:108,w:1144,h:40,ten:'Internet',loai:'nhan'},
      phim:nut(8,164,'Máy chủ danh mục'),video:nut(448,164,'Máy chủ video',2),anh:nut(888,164,'Máy chủ ảnh',2)
    }}
    noi={['a','b','c','phim','video','anh'].map(tu=>({tu,den:'mang',kieu:'lienKet'}))}/>
}

export function Ong() {
  return <SoDo w={1160} h={244} ten="Đối chiếu rồi chia hai luồng theo tình trạng thanh toán"
    nut={{
      doc:nut(8,80,'Đọc hóa đơn'),so:nut(392,80,'Đối chiếu khoản trả'),
      bien:nut(888,8,'In biên nhận'),nhac:nut(888,152,'Gửi thư nhắc',2)
    }}
    noi={[{tu:'doc',den:'so',nhan:'Mã, tiền'},
      {tu:'so',den:'bien',nhan:'Đã trả',qua:[[720,100],[720,48]]},
      {tu:'so',den:'nhac',nhan:'Quá hạn',qua:[[720,144],[720,196]]}]}/>
}
