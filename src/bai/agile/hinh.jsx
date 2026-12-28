import {useBuoc} from '../../khung'
import './bai.css'

export function BuocViec({ds}){
 const b=useBuoc()
 return <div className="ag-viec">{ds.map(([nhan,chiTiet],i)=>
   <div key={i} style={{visibility:i<b?'visible':'hidden'}}><strong>{nhan}</strong><div>{chiTiet}</div></div>
 )}</div>
}

export function Sprint(){
 const b=useBuoc()
 const ten=['Product backlog','Sprint backlog','Sprint','Increment']
 return <svg viewBox="0 0 1000 236" role="img" aria-label="Thẻ Cọc bằng ví đi từ danh sách sản phẩm đến phần mềm dùng được" style={{width:'100%'}} fill="currentColor" textAnchor="middle" fontSize="19">
  {ten.map((t,i)=><g key={t} transform={'translate('+(124+252*i)+' 0)'}>
   <text y="28" fontWeight="600">{t}</text>
   <rect x="-108" y="48" width="216" height="108" rx="8" fill="none" stroke="var(--xanh)"/>
   <text y="136">{['PO xếp ưu tiên','Nhóm chọn việc','Lập trình và thử','Có thể bàn giao'][i]}</text>
   {i>0&&<text x="-126" y="104" fontSize="28">→</text>}
  </g>)}
  <g style={{transform:'translateX('+(124+252*(b-1))+'px)',transition:'transform .35s ease-out'}}>
   <rect x="-96" y="60" width="192" height="44" rx="8" fill="var(--xanh)"/>
   <text y="88" fill="var(--giay)" fontWeight="600">Cọc bằng ví</text>
  </g>
  {b===4&&<><path d="M880 160V204H124V160l-8 12m8 -12l8 12" fill="none" stroke="currentColor" strokeWidth="2"/><rect x="244" y="180" width="512" height="44" fill="var(--giay)"/><text x="500" y="212">Review · Khách muốn xem thêm hạn giữ chỗ</text></>}
 </svg>
}

export function Poker(){
 const b=useBuoc()
 return <div className="ag-poker">{['Tuân','Đăng','Bảo'].map((t,i)=><div key={t}>
 <div>{b===1?'?':b===2?[3,5,13][i]:5}</div>{t}</div>)}
 <p>{['Mỗi người úp một lá bài.','Tuân tính dùng lại hàm ví. Bảo còn tính cả việc sửa dữ liệu cũ.','Sau khi xác định phần dữ liệu cần sửa, cả ba cùng chọn 5 điểm.'][b-1]}</p></div>
}
export function ConLai(){
 const b=useBuoc()
 return <svg viewBox="0 0 960 232" style={{width:'100%'}} role="img" aria-label="Việc còn lại giảm từ tám xuống năm, chững một ngày rồi về không" fill="currentColor" fontSize="20" textAnchor="middle">
  <path d="M112 16V184H888M104 24H112M104 84H112" stroke="currentColor" fill="none" strokeWidth="2"/>
  <text x="48" y="32">8 điểm</text><text x="48" y="92">5 điểm</text><text x="80" y="192">0</text>
  <path d="M112 24L832 184" stroke="currentColor" strokeDasharray="6 8" fill="none"/>
  <path d={['M112 24L352 84','M112 24L352 84H592','M112 24L352 84H592L832 184'][b-1]} fill="none" stroke="var(--xanh)" strokeWidth="5"/>
  {[24,84,84,184].map((y,i)=><g key={i}><text x={112+240*i} y="220">{i?'Ngày '+i:'Đầu kỳ'}</text>{i<=b&&<circle cx={112+240*i} cy={y} r="7" fill="var(--xanh)"/>}</g>)}
  {b>=2&&<text x="484" y="52">Chưa xong thêm việc</text>}
 </svg>
}
