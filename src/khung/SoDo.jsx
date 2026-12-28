// <SoDo w={400} h={100} nut={{a:{x:8,y:8,w:160,h:64,ten:'SCB'}}} noi={[]} />
import { useId, useMemo } from 'react'
import { useBuoc } from './index'
import { dinhTuyen, kiemTra } from './duong'

const mauC4 = {
  'c4-nguoi':'#08427b', 'c4-hethong':'#1168bd', 'c4-container':'#438dd5',
  'c4-component':'#85bbf0', 'c4-ngoai':'#8a8a8a',
}

function tach(chu,rong,co=18) {
  if (!chu) return []
  const n = Math.max(4,Math.floor(rong/(co*.61)))
  return chu.split('\n').flatMap(s=>{
    const kq = ['']
    for (const tu of s.split(' ')) {
      if (kq.at(-1) && kq.at(-1).length+tu.length>=n) kq.push('')
      kq[kq.length-1] = (kq.at(-1)+' '+tu).trim()
    }
    return kq
  })
}

export function LopUML({w,h,ten,thuocTinh=[],phuongThuc=[]}) {
  const y = 52+thuocTinh.length*24
  return <>
    <rect width={w} height={h} fill="var(--card)" stroke="var(--net)" strokeWidth="1.6"/>
    <path d={'M0 40H'+w+' M0 '+y+'H'+w} stroke="var(--net)"/>
    <text x={w/2} y="26" textAnchor="middle" fontWeight="700">{ten}</text>
    {[thuocTinh,phuongThuc].map((phan,i)=>phan.map((s,j)=>
      <text key={i+'-'+j} x="12" y={(i?y:40)+23+j*24}>{s}</text>))}
  </>
}

function Hinh({loai,w,h}) {
  const c4=mauC4[loai]
  const chung = {
    fill:c4?'var(--nen-c4)':loai==='nhan'?'var(--nen-nut)':'var(--card)',
    stroke:c4?'var(--vien-c4)':loai==='nhan'?'var(--xanh)':'var(--net)',
    strokeWidth:loai==='nhan'?2.5:1.7,
  }
  const x=w/2,y=h/2
  switch(loai) {
    case 'kho': return <path {...chung} d={`M0 12a${x} 12 0 0 1 ${w} 0V${h-12}a${x} 12 0 0 1 -${w} 0Z M0 12a${x} 12 0 0 0 ${w} 0`}/>
    case 'nguoi': return <g fill="none" stroke="var(--ink-2)" strokeWidth="3">
      <circle cx={x} cy="12" r="10"/><path d={`M${x} 22v25l-16 18m16-18 16 18M${x-22} 32h44`}/>
    </g>
    case 'c4-nguoi': return <path {...chung} d={`M${x-13} 36a19 19 0 1 1 26 0H${w-16}q16 0 16 16V${h}H0V52Q0 36 16 36Z`}/>
    case 'usecase': return <ellipse {...chung} cx={x} cy={y} rx={x} ry={y}/>
    case 'quyetdinh': return <polygon {...chung} points={`${x},0 ${w},${y} ${x},${h} 0,${y}`}/>
    case 'batdau': case 'ketthuc': return <>
      <ellipse {...chung} cx={x} cy={y} rx={x} ry={y}/>
      <ellipse fill="currentColor" cx={x} cy={y} rx={loai==='batdau'?x:x-5} ry={loai==='batdau'?y:y-5}/>
    </>
    default: return <rect {...chung} width={w} height={h} rx="5" strokeDasharray={loai==='ngoai'?'6 4':undefined}/>
  }
}

function Nut({n}) {
  const {loai='thuong',x,y,w,h,ten,phu} = n
  const rong = loai==='quyetdinh'?w*.6:w-16
  const chinh = tach(ten,rong,19), moTa = tach(phu,rong,16)
  const le = ({nguoi:68,'c4-nguoi':36,kho:14})[loai]||0
  const dau = (h+le-(chinh.length+moTa.length)*24)/2+18
  const chu = loai==='nhan'?'var(--xanh)':'currentColor'
  return <g data-nut={loai} style={mauC4[loai]?{'--mau-c4':mauC4[loai]}:undefined} transform={`translate(${x} ${y})`} className="nut">
    {loai==='lop'?<LopUML {...n}/>:<>
      <Hinh loai={loai} w={w} h={h}/>
      {[...chinh,...moTa].map((s,i)=><text key={i} x={w/2} y={dau+i*24} textAnchor="middle" fill={chu}
        fontWeight={i<chinh.length?700:400} fontSize={i<chinh.length?19:16}>{s}</text>)}
    </>}
  </g>
}

function DauNoi({id}) {
  const kieu = {
    mui:<path d="M1 1L13 7 1 13Z" fill="var(--ink-2)"/>,
    flux:<path d="M1 1L13 7 1 13Z" fill="var(--xanh)"/>,
    keThua:<path d="M1 1L13 7 1 13Z" stroke="currentColor" fill="var(--giay)"/>,
    hopThanh:<path d="M0 7L7 2 14 7 7 12Z" fill="currentColor"/>,
    ketTap:<path d="M1 7L7 2 13 7 7 12Z" stroke="currentColor" fill="var(--giay)"/>,
    phuThuoc:<path d="M1 1L13 7 1 13" stroke="currentColor" strokeWidth="2" fill="none"/>,
  }
  return <defs>{Object.entries(kieu).map(([k,h])=><marker key={k} id={id+k}
    markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="13" refY="7" orient="auto-start-reverse">{h}</marker>)}</defs>
}

function BoiSo({so,p,q}) {
  if (!so) return null
  const dx=Math.sign(q[0]-p[0]),dy=Math.sign(q[1]-p[1])
  return <text x={p[0]+(dx?dx*20:24)} y={p[1]+(dy?dy*26:-10)} textAnchor="middle">{so}</text>
}

function Duong({e,t,id}) {
  const {d,ds,x,y,rong} = t
  const k = (e.kieu||(e.chay?'flux':'mui')).replace(/-(.)/g,(_,c)=>c.toUpperCase())
  const dau = ['hopThanh','ketTap'].includes(k)
  const net = e.net===true||e.net==='dut'||k==='phuThuoc'?'7 5':undefined
  const dong = tach(e.nhan,rong?Math.min(184,Math.max(50,rong-16)):164,16)
  const w = Math.max(0,...dong.map(s=>s.length))*10+10
  const cao = dong.length*22
  const nhanY = rong>0 ? (y-cao-6>=0 ? y-cao-6 : y+6) : y-dong.length*11
  return <g>
    <path d={d} stroke={e.chay?'var(--xanh)':'var(--ink-2)'} strokeWidth="2" fill="none" strokeDasharray={net||1}
      pathLength={net?undefined:1} className={net?'nut':'duong'}
      markerStart={dau?'url(#'+id+k+')':undefined}
      markerEnd={dau||k==='lienKet'?undefined:'url(#'+id+k+')'}/>
    {e.chay && <circle r="5" fill="var(--xanh)" className="cham-chay">
      <animateMotion dur="2.4s" repeatCount="indefinite" path={d}/>
    </circle>}
    {!!dong.length && <g transform={`translate(${x} ${nhanY})`}>
      <rect x={-w/2} width={w} height={cao} fill="var(--giay)"/>
      {dong.map((s,i)=><text key={i} textAnchor="middle" y={17+i*22}>{s}</text>)}
    </g>}
    <BoiSo so={e.soTu} p={ds[0]} q={ds[1]}/><BoiSo so={e.soDen} p={ds.at(-1)} q={ds.at(-2)}/>
  </g>
}

export function SoDo({nut,noi=[],vung=[],w=960,h=400,ten='Sơ đồ'}) {
  const b = useBuoc(), id=useId().replace(/[^a-z0-9]/gi,'')
  const duong = useMemo(()=>{
    if (import.meta.env.DEV) for (const loi of kiemTra(nut,noi,w,h)) console.error(loi)
    const hopLe = noi.filter(e=>Object.hasOwn(nut,e.tu)&&Object.hasOwn(nut,e.den))
    return dinhTuyen(nut,hopLe).map((t,i)=>({t,e:hopLe[i]}))
  },[nut,noi,w,h])
  const hien = n => (n.b||1)<=b
  return <div className="so-do" tabIndex={0} role="region" aria-label={ten}>
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{'--rong-lon': Math.round(w*1.18)+'px'}} fill="currentColor" fontSize="16" role="img" aria-label={ten}>
      <DauNoi id={id}/>
      {vung.filter(hien).map(({x,y,w,h,ten},i)=><g key={i}>
        <rect x={x} y={y} width={w} height={h} fill="none" stroke="currentColor" strokeDasharray="6 5"/>
        <text x={x+12} y={y+24}>{ten}</text>
      </g>)}
      {Object.entries(nut).map(([key,n])=>hien(n)&&<Nut n={n} key={key}/>)}
      {duong.map(({e,t},i)=>hien(e)&&hien(nut[e.tu])&&hien(nut[e.den])&&<Duong key={i} e={e} t={t} id={id}/>)}
    </svg>
  </div>
}
