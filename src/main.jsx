import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './so-tay.css'
import { BuocHienTai } from './khung'
import { DE_THI } from './du-lieu/de-thi'
import { baiHoc, mucLuc, chuDe, cauHoi, link, linkVideo } from './danh-muc'

window.__slides = Object.fromEntries(baiHoc.map(b=>[b.id,b.slides.map(s=>s.id)]))
const so = n => String(n).padStart(2,'0')
const icon = {
  vo:'M4 3h15a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4zM8 3v18M2 7h3M2 12h3M2 17h3M11 8h6M11 12h4',
  trang:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
  nang:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
  lon:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  muc:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
  trai:'M20 12H4m7-7-7 7 7 7', phai:'M4 12h16m-7-7 7 7-7 7', dong:'M5 5l14 14M5 19 19 5',
  play:'M7 5l12 7-12 7z',
}
function BieuTuong({id}) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden><path d={icon[id]}/></svg>
}

function Nut({ten,id,onClick}) {
  return <button type="button" className="icon" title={ten} aria-label={ten} onClick={onClick}><BieuTuong id={id}/></button>
}

function Dau({children}) {
  const [nen,dat] = useState(document.documentElement.dataset.nen)
  const dungToi = nen==='toi'
  function chuyen() {
    const moi = dungToi?'sang':'toi'
    document.documentElement.dataset.nen=moi
    localStorage.setItem('nen',moi)
    dat(moi)
  }
  return <header className="dau"><a href="#/" aria-label="Trang chủ" className="logo">
    <BieuTuong id="vo"/><span>Nhập môn CNPM</span></a>
    {children}<Nut ten={dungToi?'Bật nền sáng':'Bật nền tối'} id={dungToi?'nang':'trang'} onClick={chuyen}/>
  </header>
}

function Hop({ten,dong,children}) {
  const ref=useRef()
  useEffect(()=>{
    const dialog=ref.current
    const opener=document.activeElement
    dialog.showModal()
    return ()=>{
      dialog.close()
      if (opener?.isConnected) opener.focus({preventScroll:true})
    }
  },[])
  return <dialog ref={ref} aria-label={ten} onCancel={dong} onClick={e=>{if(e.target===ref.current)dong()}}>
    <div><div className="hang-dau"><h2>{ten}</h2><Nut id="dong" ten="Đóng" onClick={dong}/></div>
      {children}</div>
  </dialog>
}

function DanhSach({ds}) {
  const links = new Map(ds.flatMap(c=>c.lienKet.map(l=>[l.href,l])))
  return <>
    {!!links.size && <nav>{[...links.values()].map(l=><a key={l.href} href={l.href}>Bài {l.bai.so} · {l.ten}</a>)}</nav>}
    {!links.size && <p>Chưa có slide cho chủ đề này.</p>}
    {ds.map(c=><p key={c.ma}><a className="ma-de" href={'#/de-thi/'+c.de.ma}>{c.ma}</a> · {c.noiDung}</p>)}
  </>
}

function Nhom({ten,phu,children}) {
  return <section>
    <div className="hang-dau"><h2>{ten}</h2><span>{phu}</span></div>
    <div className="plate">{children}</div>
  </section>
}

function TrangChu() {
  const [chon,dat] = useState(null)
  return <>
    <Dau><a className="den-de" href="#danh-sach-de" onClick={e=>{
      e.preventDefault()
      document.getElementById('danh-sach-de').focus()
    }}>Xem {DE_THI.length} đề thi</a></Dau>
    <main className="trang-chu">
      <section className="bia">
        <div><h1>Nhập môn Công nghệ phần mềm</h1>
          <p>Học qua web đặt sân SCB. Phần <mark>tô vàng</mark> từng ra thi.</p>
        </div>
        <svg aria-hidden viewBox="0 0 196 120" width="196" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
          <path d="M8 86Q62 71 48 97T110 86M175 56l13-3m-17-6 10-8m-18 0 4-12" strokeDasharray="5 7"/>
          <g transform="rotate(9 126 60)">
            <rect x="94" y="10" width="64" height="100" fill="var(--nhat)"/>
            <path d="M102 10v100m48-100v100M94 31h64M94 89h64M126 31v58M88 60h76"/>
            <circle cx="142" cy="78" r="8" fill="var(--giay)"/>
          </g>
          <path d="m12 47 17 11 28-37" strokeWidth="6"/>
        </svg>
      </section>
      <div className="hai-cot">
        <Nhom ten="Mục lục 11 bài" phu="Số đề">
          <ol>{mucLuc.map(({ten,so:n,bai,soDe})=>{
            if (bai?.video) return <li key={n}><div className="bai co-video">
              <a className="mo-slide" href={link(bai)} title={bai.tomTat}><span>{so(n)}</span><b>{ten}</b></a>
              <a className="nut-video" href={linkVideo(bai)} aria-label={`Xem video bài ${n}, ${bai.video.phut} phút`}>
                <BieuTuong id="play"/><span>{bai.video.phut} phút</span></a>
              <BieuTuong id="phai"/><span>{soDe} đề</span>
            </div></li>
            const muc=<><span>{so(n)}</span><b>{ten}</b>
              {bai?<BieuTuong id="phai"/>:<small>đang soạn</small>}<span>{soDe} đề</span></>
            return <li key={n}>{bai?<a className="bai" href={link(bai)} title={bai.tomTat}>{muc}</a>:<div className="bai mo">{muc}</div>}</li>
          })}</ol>
        </Nhom>
        <Nhom ten="Chủ đề từng thi" phu={'Trong '+DE_THI.length+' đề'}>
          {chuDe.map(c=><button key={c.id} className="tan-suat" onClick={()=>dat(c)}>
            <span>{c.ten}</span><span><i style={{width:c.soDe/DE_THI.length*100+'%'}}/></span><b>{c.soDe}</b>
          </button>)}
        </Nhom>
      </div>
      <section id="danh-sach-de" tabIndex={-1}><h2>Đề thi các năm</h2>
        {DE_THI.map(d=><a key={d.ma} className="ma-de" href={'#/de-thi/'+d.ma} title={d.ten} aria-label={d.ma+' · '+d.ten}>{d.ma}</a>)}
      </section>
    </main>
    {chon && <Hop ten={chon.ten} dong={()=>dat(null)}><DanhSach ds={chon.ds}/></Hop>}
  </>
}

function DeThi({de}) {
  return <>
    <Dau><a className="den-de" href="#/">Mục lục</a></Dau>
    <main className="de-thi">
      <h1>{de.ten} <span className="ma-de">{de.ma}</span></h1>
      {de.ghiChu && <p><em>{de.ghiChu}</em></p>}
      {de.tinhHuong && <section className="vi-du"><h2>{de.tinhHuong.ten}</h2>
        {de.tinhHuong.moTa.map((s,i)=><p key={i}>{s}</p>)}</section>}
      {de.cau.map(c=>{
        const ds = cauHoi.get(de.ma+'/'+c.cau).lienKet
        return <article key={c.cau}><p><b>{c.cau} {c.diem!=null && '('+c.diem+' điểm)'} </b>{c.noiDung}</p>
          {ds.length?ds.map(l=><a key={l.href} href={l.href}>Bài {l.bai.so} · {l.ten}</a>):<small>Đang soạn</small>}
        </article>
      })}
    </main>
  </>
}

function toanMan() {
  if (document.fullscreenElement) document.exitFullscreen()
  else document.documentElement.requestFullscreen?.().catch(()=>{})
}

function MayChieu({bai,viTri,batDau}) {
  const {slides} = bai, slide = slides[viTri], cuoi=slide.buoc??1
  const [b,dat] = useState(batDau?cuoi:1)
  const [hop,mo] = useState(null)
  const cham = useRef()
  const het = viTri===slides.length-1 && b===cuoi
  function qua(i) {
    if (slides[i]) location.hash=link(bai,slides[i])
    else if (i===slides.length) location.hash='#/'
  }
  function di(d) {
    if (b+d>=1 && b+d<=cuoi) dat(b+d)
    else qua(viTri+d)
  }
  useLayoutEffect(()=>{
    function phim(e) {
      if (e.altKey||e.metaKey||e.ctrlKey) return
      const k=e.key.toLowerCase()
      if (k==='m') {mo(hop?null:'muc');return}
      if (hop || (k===' ' && e.target.closest('button,a') && e.target.matches(':focus-visible'))) return
      const lenh = {
        arrowright:()=>di(1), ' ':()=>di(1), arrowleft:()=>di(-1),
        pagedown:()=>qua(viTri+1), pageup:()=>qua(viTri-1),
        h:()=>dat(cuoi),f:toanMan,
      }
      if (Object.hasOwn(lenh,k)) {e.preventDefault();lenh[k]()}
    }
    window.addEventListener('keydown',phim)
    return ()=>window.removeEventListener('keydown',phim)
  })
  function vuot(e) {
    if (!cham.current) return
    const p=e.changedTouches[0], dx=p.clientX-cham.current.clientX
    if (Math.abs(dx)>54 && Math.abs(dx)>Math.abs(p.clientY-cham.current.clientY)*1.6) di(dx<0?1:-1)
    cham.current=null
  }
  const ma = slide.thi??[]
  const nhan = het?'Trang chủ':b<cuoi?'Tiếp':'Trang sau'
  return <div className="may-chieu">
    <Dau><span className="chuong">Bài {bai.so} · {bai.ten}</span>
      {bai.video && <a className="nut-dau" href={linkVideo(bai)} title="Xem video" aria-label="Xem video"><BieuTuong id="play"/><span>Video</span></a>}
      <button title="Mục lục (M)" aria-label="Mục lục (M)" onClick={()=>mo('muc')}><BieuTuong id="muc"/><span>Mục lục</span></button>
      <Nut id="lon" ten="Toàn màn hình (F)" onClick={toanMan}/>
    </Dau>
    <main data-slide={slide.id} onTouchStart={e=>{
      const khung=e.target.closest('.so-do')
      cham.current=e.touches.length===1 && !(khung && khung.scrollWidth>khung.clientWidth)?e.touches[0]:null
    }} onTouchEnd={vuot}>
      <div className="tieu-de">
        <h1>{slide.ten}</h1>
        {!!ma.length && <aside>
          {ma.slice(0,3).map(c=><button key={c} onClick={()=>mo(c)}><mark>{c.replace('/',' · ')}</mark></button>)}
          {ma.length>3 && <div className="them-de">
            <button type="button" aria-label={`Xem thêm ${ma.length-3} mã đề`}><mark>+{ma.length-3}</mark></button>
            <div className="ds-them">{ma.map(c=><button key={c} onClick={()=>mo(c)}><mark>{c.replace('/',' · ')}</mark></button>)}</div>
          </div>}
        </aside>}
      </div>
      <div className="noi-dung"><BuocHienTai.Provider value={b}>{slide.noiDung}</BuocHienTai.Provider></div>
      <div className="nguon">{slide.nguon}</div>
    </main>
    <footer>
      <div className="thu-tu" aria-live="polite"><b>{so(viTri+1)}</b> / {slides.length}</div>
      <div className="tien-do"><i style={{width:(viTri+b/cuoi)/slides.length*100+'%'}}/></div>
      {cuoi>1 && <button className="hien-het" title="Hiện hết các bước (H)" onClick={()=>dat(cuoi)}>
        Bước {b}/{cuoi} <kbd>H</kbd></button>}
      <button className="lui" aria-label="Lùi" disabled={b===1&&!viTri} onClick={()=>di(-1)}><BieuTuong id="trai"/></button>
      <button className="tiep" onClick={()=>di(1)}>{nhan}<BieuTuong id="phai"/></button>
    </footer>
    {hop && <Hop ten={hop==='muc'?bai.ten:'Đề '+hop.replace('/',' · Câu ')} dong={()=>mo(null)}>
      {hop==='muc'?<nav>{slides.map((s,i)=><a key={s.id} href={link(bai,s)} onClick={()=>mo(null)}
        aria-current={i===viTri?'page':undefined}>{so(i+1)} · {s.tomTat ? s.thi.join(', ')+' · '+s.tomTat : s.ten}</a>)}</nav>:
        <><p>{cauHoi.get(hop)?.noiDung}</p><a href={'#/de-thi/'+cauHoi.get(hop)?.de.ma}>Mở đề thi</a></>}
    </Hop>}
  </div>
}

function XemVideo({bai}) {
  const [loi,datLoi] = useState(false)
  const ref = useRef()
  const tiep = baiHoc.find(b=>b.so>bai.so && b.video)
  const src = import.meta.env.BASE_URL + bai.video.tep.replace(/^\/+/,'')
  useEffect(()=>{
    const v = ref.current
    if (!v) return
    v.focus({preventScroll:true})
    v.play?.().catch(()=>{})
  },[])
  return <div className="xem-video">
    <Dau><span className="chuong">Bài {bai.so} · {bai.ten}</span></Dau>
    <main>
      {loi ? <div className="loi-video">
        <p>Không tải được video của bài này.</p>
        <a className="tiep" href={link(bai)}>Mở slide</a>
      </div> : <video ref={ref} controls autoPlay preload="metadata" playsInline src={src} onError={()=>datLoi(true)}/>}
    </main>
    <footer>
      <a className="lui" href={link(bai)}>Mở slide</a>
      {tiep && <a className="tiep" href={linkVideo(tiep)} title={`Bài ${tiep.so} · ${tiep.ten}`}>Video bài tiếp theo<BieuTuong id="phai"/></a>}
    </footer>
  </div>
}

function dinhVi() {
  const [,id,ma] = location.hash.split('/')
  const bai = baiHoc.find(b=>b.id===id)
  if (bai && ma==='video' && bai.video) return {bai,video:true}
  return {bai,viTri:bai&&Math.max(0,bai.slides.findIndex(s=>s.id===ma)),de:id==='de-thi'&&DE_THI.find(d=>d.ma===ma)}
}

function App() {
  const [trang,dat] = useState(dinhVi)
  useLayoutEffect(()=>{
    function vuaKhung() {
      const tiLe = Math.max(1, Math.min(innerWidth/1366,innerHeight/768))
      document.documentElement.style.setProperty('--ti-le',tiLe)
    }
    vuaKhung()
    window.addEventListener('resize',vuaKhung)
    return ()=>window.removeEventListener('resize',vuaKhung)
  },[])
  useEffect(()=>{
    const doi = ()=> {
      const moi=dinhVi()
      dat(cu=>({...moi,batDau:cu.bai===moi.bai && moi.viTri<cu.viTri}))
    }
    window.addEventListener('hashchange',doi)
    return ()=>window.removeEventListener('hashchange',doi)
  },[])
  const {bai,viTri,de,batDau,video}=trang
  useEffect(()=>{
    document.title=(video?`Video · ${bai.ten}`:bai?.slides[viTri]?.ten||de?.ten||'Sổ tay')+' · Nhập môn CNPM'
    window.scrollTo(0,0)
  },[trang])
  if (video) return <XemVideo key={bai.id} bai={bai}/>
  if (viTri>=0) return <MayChieu key={bai.id+viTri} {...{bai,viTri,batDau}}/>
  if (de) return <DeThi de={de}/>
  return <TrangChu/>
}

if (!location.hash) history.replaceState(null,'','#/')
createRoot(document.getElementById('root')).render(<App/>)
