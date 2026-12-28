import {useBuoc} from '../../khung'

const xanh='var(--xanh)', nen='var(--giay)'
export function Luong({ds}) {
  const b=useBuoc()
  return <div style={{display:'flex',alignItems:'center',margin:'.7em 0',gap:12}}>
    {ds.map(([ten,vd],i)=><div key={i} style={{flex:1,display:'flex',alignItems:'center',gap:12,visibility:i<b?'visible':'hidden'}}>
      {!!i && <span aria-hidden>→</span>}
      <div style={{flex:1,textAlign:'center',padding:'.7em .3em',border:'2px solid '+xanh,borderRadius:12,background:'none'}}>
        <strong>{ten}</strong><div style={{marginTop:10,fontSize:'.88em'}}>{vd}</div>
      </div>
    </div>)}
  </div>
}

function Ve({ten,h,children}){
  return <svg role="img" aria-label={ten} viewBox={'0 0 1000 '+h} style={{width:h===232?'82%':h===320?'72%':h===252?'73%':'78%',display:'block',margin:'0 auto'}} fill="currentColor" fontSize="21" textAnchor="middle">{children}</svg>
}

export function ChuV({gon=false}){
  const b=useBuoc()
  return <Ve ten="Đi xuống để thiết kế, đi lên để kiểm thử từng mức" h={gon?232:320}>
    <path d={gon?'M120 24L500 204L880 24':'M120 24L500 284L880 24'} fill="none" stroke={xanh} strokeWidth="4" strokeDasharray={gon||b>=2?'none':'470 500'}/>
    {['Đặc tả yêu cầu','Đặc tả hệ thống','Thiết kế hệ thống','Thiết kế chi tiết'].map((l,i)=>{
      const x=120+i*84,y=24+i*(gon?44:64),show=gon||b>=5-i
      return <g key={l} transform={'translate(0 '+y+')'}>
        {show&&<path d={'M'+x+' 0H'+(1000-x)} stroke="currentColor" strokeDasharray="5 6"/>}
        {[0,1].map((_,j)=>j&&!show?null:<g key={j} transform={'translate('+(j?1000-x:x)+' 0)'}>
          <rect x="-116" y="-20" width="232" height="40" rx="8" fill={nen} stroke={xanh} strokeWidth="2"/>
          <text y="7" fontSize="19">{j?['Kiểm thử chấp nhận','Tích hợp hệ thống','Tích hợp hệ thống con','Kiểm thử đơn vị'][i]:l}</text>
        </g>)}
      </g>
    })}
    <rect x="424" y={gon?184:264} width="152" height="40" rx="8" fill="var(--nhat)"/>
    <text x="500" y={gon?212:292}>Viết mã</text>
  </Ve>
}

export function Bien(){
  const b=useBuoc()
  return <Ve ten="Hai miền số dư tách tại 39.000 đồng" h={192}>
    <path d="M40 96H960l-16 -8m16 8l-16 8" stroke="currentColor" fill="none" strokeWidth="3"/>
    <path d="M48 84H496" stroke="currentColor" strokeDasharray="8 4" strokeWidth="8"/>
    <path d="M500 84H928" stroke={xanh} strokeWidth="8"/>
    <text x="252" y="48">Dưới 39.000đ · Từ chối</text><text x="732" y="48">Từ 39.000đ · Cho cọc</text>
    {['38.999đ','39.000đ','39.001đ'].map((v,i)=>b>=i+1&&<g key={v} transform={'translate('+(316+184*i)+' 96)'}><circle r="8"/><text y="48">{v}</text></g>)}
  </Ve>
}

export function Tai(){
  const b=useBuoc()
  return <Ve ten="Minh họa thời gian phản hồi tăng rồi hệ thống ngừng trả lời" h={252}>
    <path d="M120 16V208H948" stroke="currentColor" fill="none"/><path d="M120 112H912" stroke="currentColor" strokeDasharray="6 6"/>
    <text x="60" y="120">3 giây</text><text x="264" y="36">Thời gian ở phân vị 95</text><text x="876" y="240">Tải tăng →</text>
    <path d="M120 188Q480 184 600 112" stroke={xanh} strokeWidth="6" fill="none"/>
    <text x="336" y="152">Đạt yêu cầu</text>
    {b>=2&&<><path d="M600 112Q680 64 696 24" stroke="currentColor" strokeDasharray="8 4" strokeWidth="6" fill="none"/>
      <text x="504" y="88">Sát ngưỡng</text></>}
    {b>=3&&<><path d="M712 16l20 20m0 -20l-20 20" stroke="currentColor" strokeDasharray="8 4" strokeWidth="5"/><text x="856" y="36">Ngừng phản hồi</text><text x="836" y="164">Quá tải có chủ đích</text></>}
  </Ve>
}

export function Vong(){
  const b=useBuoc()
  return <Ve ten="Viết test thất bại, làm cho đạt, dọn mã rồi lặp lại" h={232}>
    {['Đỏ · Test thất bại','Xanh · Test đạt','Refactor · Dọn mã'].map((v,i)=>b>i&&<g key={v} transform={'translate('+(168+332*i)+' 80)'}>
      <rect x="-148" y="-56" width="296" height="112" rx="16" stroke={i===1?xanh:'currentColor'} strokeWidth="4" strokeDasharray={i===0?"8 6":"none"} fill={nen}/>
      <text y="-12">{v}</text><text y="28">{['Ví vừa đủ lại bị từ chối','Sửa điều kiện > thành ≥','Đặt tên hàm đủTiền'][i]}</text>
      {!!i&&<text x="-166" y="8">→</text>}
    </g>)}
    {b>=3&&<><path d="M832 140V192H168V144l-8 12m8 -12l8 12" stroke="currentColor" fill="none" strokeWidth="3"/><rect x="352" y="176" width="296" height="36" fill={nen}/><text x="500" y="200">Chọn hành vi tiếp theo</text></>}
  </Ve>
}
