// <C4 muc={Math.min(4, useBuoc())}/> trong slide có buoc: 4.
import { useState } from 'react'
import { SoDo } from './SoDo'

const hop = (x,y,ten,loai,phu) => ({x,y,w:184,h:80,ten,loai:'c4-'+loai,phu})
const lop = (x,y,ten,thuocTinh,phuongThuc) => ({x,y,w:208,h:128,ten,loai:'lop',thuocTinh,phuongThuc})
const mucDo = [
  {
    ten:'Bối cảnh hệ thống', mo:'scb',
    nut:{
      khach:hop(12,12,'Khách hàng','nguoi'),
      chu:hop(12,164,'Chủ sân','nguoi'),
      admin:hop(12,316,'Admin','nguoi'),
      scb:{...hop(364,128,'SCB','hethong','Sport Court Booking'),h:152},
      thu:hop(716,44,'Brevo','ngoai'), bd:hop(716,284,'OpenStreetMap','ngoai'),
    },
    noi:[
      {tu:'khach',den:'scb',nhan:'Đặt sân',denCanh:'trai'},
      {tu:'chu',den:'scb',nhan:'Quản lý sân'},
      {tu:'admin',den:'scb',nhan:'Cấp tiền',denCanh:'trai'},
      {tu:'scb',den:'thu',nhan:'Gửi email'}, {tu:'scb',den:'bd',nhan:'Bản đồ'},
    ],
  },
  {
    ten:'Ứng dụng và kho dữ liệu', mo:'api',
    nut:{
      web:hop(12,228,'Web React','container','Trình duyệt'),
      api:hop(364,228,'API','container','Python FastAPI'),
      db:hop(716,228,'Cơ sở dữ liệu','container','MariaDB'),
      map:hop(12,16,'OpenStreetMap','ngoai'),thu:hop(364,16,'Brevo','ngoai'),
    },
    noi:[
      {tu:'web',den:'api',nhan:'REST/JSON và JWT'}, {tu:'api',den:'db',nhan:'Đọc, ghi'},
      {tu:'web',den:'map',nhan:'Tải bản đồ'}, {tu:'api',den:'thu',nhan:'OTP, xác nhận'},
    ],
  },
  {
    ten:'Các thành phần của API', mo:'don',
    nut:{
      tk:hop(16,32,'Xác thực và phân quyền','component'),
      san:hop(16,280,'Sân và bảng giá','component'),
      don:hop(364,108,'Đặt sân và giữ chỗ','component'),
      vi:hop(712,32,'Ví và dòng tiền','component'),
      huy:{...hop(712,260,'Hủy, kết toán, ghép đội','component'),h:104},
      nen:{...hop(364,288,'Tiến trình nền nhả giữ chỗ','component'),h:96},
    },
    noi:[{tu:'don',den:'tk'},{tu:'don',den:'san'},{tu:'don',den:'vi'},
      {tu:'huy',den:'don',tuCanh:'trai',denCanh:'phai'},{tu:'nen',den:'don'}],
  },
  {
    ten:'Các lớp đặt sân minh hoạ, đã rút gọn',
    nut:{
      khach:lop(8,8,'KhachHang',['- maKhach'],['+ datSan()']),
      don:lop(352,8,'DonDatSan',['- trangThai'],['+ huy()']),
      kg:lop(696,8,'KhungGioDat',['- gioBatDau'],['+ giuCho()']),
      san:lop(696,184,'SanCon',['- maSan'],['+ conTrong()']),
      qt:lop(352,184,'QuyTacGia',['- heSo'],['+ tinhGia()']),
      ...Object.fromEntries(['GioCaoDiem','CuoiTuan','NgayLe'].map((ten,i)=>
        [ten,{...lop(8,156+i*84,ten,[],['+ tinhGia()']),h:80}])),
    },
    noi:[
      {tu:'khach',den:'don',kieu:'lienKet',soTu:'1',soDen:'0..*'},
      {tu:'don',den:'kg',kieu:'hopThanh',soTu:'1',soDen:'1..*'},
      {tu:'kg',den:'san',kieu:'lienKet',soDen:'1'},
      {tu:'don',den:'qt',kieu:'phuThuoc'},
      ...['GioCaoDiem','CuoiTuan','NgayLe'].map(tu=>({tu,den:'qt',kieu:'keThua',denCanh:'trai'})),
    ],
  },
]

export function C4({muc=1}) {
  const [cu,doi] = useState(muc)
  const [truoc,luu] = useState(null)
  if (cu!==muc) {
    luu(cu)
    doi(muc)
  }
  const tiep = mucDo[muc-1], dau = mucDo[truoc-1]
  const dich = dau?.nut[dau.mo]
  const zoom = truoc===muc-1 && dich
  return <div className="so-do" tabIndex={0} role="region" aria-label={tiep.ten}>
    <div className="c4" key={muc}>
      {zoom && <div className="phong" onAnimationEnd={e=>{
        if (e.target===e.currentTarget) luu(null)
      }} style={{'--dx':(456-dich.x-dich.w/2)+'px','--dy':(204-dich.y-dich.h/2)+'px',transformOrigin:`${dich.x+dich.w/2}px ${dich.y+dich.h/2}px`}} aria-hidden>
        <SoDo w={912} h={408} {...dau}/>
      </div>}
      <div className={zoom?'muc-sau':''}><SoDo w={912} h={408} {...tiep}/></div>
    </div>
  </div>
}
