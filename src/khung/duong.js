// Dùng trong SoDo. Ví dụ dinhTuyen(nut, [{ tu: 'a', den: 'b', qua: [[200,80]] }]).
const huong = { trai: [-1,0], phai: [1,0], tren: [0,-1], duoi: [0,1] }
const tam = n => [n.x+n.w/2,n.y+n.h/2]
const doDai = ([x,y],[u,v]) => Math.abs(x-u)+Math.abs(y-v)

export function kiemTra(nut, noi, w, h) {
  const loi = []
  const ds = Object.entries(nut)
  for (const [i,[id,a]] of ds.entries()) {
    if (![a.x,a.y,a.w,a.h].every(Number.isFinite) || a.w<=0 || a.h<=0 ||
      a.x<0 || a.y<0 || a.x+a.w>w || a.y+a.h>h) loi.push('Nút ngoài khung: '+id)
    for (const [ten,b] of ds.slice(i+1)) {
      if (a.x < b.x+b.w && b.x < a.x+a.w && a.y < b.y+b.h && b.y < a.y+a.h)
        loi.push('Nút đè nhau: '+id+' và '+ten)
    }
  }
  for (const {tu,den} of noi) {
    for (const id of [tu,den]) if (!Object.hasOwn(nut,id)) loi.push('Sai mã nút: '+id)
  }
  return loi
}

function canh(a,[x,y]) {
  const [u,v] = tam(a)
  const dx = Math.abs(x-u)-a.w/2, dy = Math.abs(y-v)-a.h/2
  return dx >= dy ? (x<u?'trai':'phai') : (y<v?'tren':'duoi')
}

function cong(n, side, tiLe, dich) {
  const [dx,dy] = huong[side]
  const [x,y] = tam(n)
  let r = 1
  if (n.loai === 'usecase') r = Math.sqrt(1-4*tiLe**2)
  if (n.loai === 'quyetdinh') r = 1-2*Math.abs(tiLe)
  const p = [x+n.w*(dx?dx*r/2:tiLe), y+n.h*(dy?dy*r/2:tiLe)]
  const khoang = (dich[0]-p[0])*dx+(dich[1]-p[1])*dy
  const ra = Math.min(18,Math.max(8,khoang/2))
  return [p, [p[0]+dx*ra,p[1]+dy*ra]]
}

function cat([x,y],[u,v],n) {
  return Math.max(x,u)>n.x && Math.min(x,u)<n.x+n.w &&
    Math.max(y,v)>n.y && Math.min(y,v)<n.y+n.h
}

// Tìm đường ngắn trên lưới các mép hộp. Phạt mỗi lần rẽ hoặc đi trùng nét đã vẽ.
function tim(a,b,hop,net) {
  const tap = arr => [...new Set(arr)].sort((x,y)=>x-y)
  const xs = tap([a[0],b[0],(a[0]+b[0])/2,...hop.flatMap(n=>[n.x,n.x+n.w])])
  const ys = tap([a[1],b[1],(a[1]+b[1])/2,...hop.flatMap(n=>[n.y,n.y+n.h])])
  const doi = [{p:a, diem:0, ds:[a]}], tot = new Map()
  while (doi.length) {
    doi.sort((u,v)=>v.diem-u.diem)
    const {p,diem,ds,truc} = doi.pop()
    if (!doDai(p,b)) return ds
    const key = p.join()+'-'+truc
    if (tot.has(key)) continue
    tot.set(key,diem)
    for (const [dx,dy] of Object.values(huong)) {
      const q = [xs[xs.indexOf(p[0])+dx],ys[ys.indexOf(p[1])+dy]]
      if (q.includes(undefined) || hop.some(n=>cat(p,q,n))) continue
      const t = Math.abs(dx)
      if (tot.has(q.join()+'-'+t)) continue
      const trung = net.some(([u,v]) => t
        ? u[1]===p[1] && v[1]===p[1] && Math.max(u[0],v[0])>Math.min(p[0],q[0]) && Math.min(u[0],v[0])<Math.max(p[0],q[0])
        : u[0]===p[0] && v[0]===p[0] && Math.max(u[1],v[1])>Math.min(p[1],q[1]) && Math.min(u[1],v[1])<Math.max(p[1],q[1]))
      doi.push({p:q,truc:t,ds:[...ds,q],diem:diem+doDai(p,q)+(truc!=null && truc!==t?28:0)+(trung?120:0)})
    }
  }
  return [a,[b[0],a[1]],b]
}

function gon(ds) {
  const kq = []
  for (const p of ds) {
    const a = kq.at(-2), b = kq.at(-1)
    if (b && !doDai(b,p)) continue
    if (a && doDai(a,b)+doDai(b,p)===doDai(a,p) && (a[0]===p[0] || a[1]===p[1])) kq.pop()
    kq.push(p)
  }
  return kq
}

function boGoc(ds) {
  let d = 'M'+ds[0]
  for (let i=1;i<ds.length-1;i++) {
    const p = ds[i], a = ds[i-1], b = ds[i+1]
    const r = Math.min(10,doDai(a,p)/2,doDai(b,p)/2)
    const rut = q => p.map((x,j)=>x+(q[j]-x)*r/doDai(p,q))
    d+=' L'+rut(a)+' Q'+p+' '+rut(b)
  }
  return d+' L'+ds.at(-1)
}

export function dinhTuyen(nut, noi) {
  const nhom = new Map(), net = []
  const hop = Object.values(nut).map(n=>({ x:n.x-8,y:n.y-8,w:n.w+16,h:n.h+16 }))
  function gan(id,side,dich,khac) {
    const n = nut[id], s = side || canh(n,dich), key = id+'-'+s
    const ds = nhom.get(key) || []
    const k = huong[s][0]?1:0
    const viTri = {giaTri:dich[k]}
    ds.push(viTri)
    nhom.set(key,ds)
    return () => {
      ds.sort((a,b)=>a.giaTri-b.giaTri)
      const [dx,dy] = huong[s]
      const mep = khac ? [dich[0]-dx*khac.w/2,dich[1]-dy*khac.h/2] : dich
      return cong(n,s,(ds.indexOf(viTri)+1)/(ds.length+1)-.5,mep)
    }
  }
  const cap = noi.map(({tu,den,tuCanh,denCanh,qua=[]}) => {
    const moc = qua.map(p=>Array.isArray(p)?p:[p.x,p.y])
    return [gan(tu,tuCanh,moc[0]||tam(nut[den]),!moc.length&&nut[den]),gan(den,denCanh,moc.at(-1)||tam(nut[tu]),!moc.length&&nut[tu]),moc]
  })
  return cap.map(([tu,den,moc])=>{
    const [p,a] = tu(), [q,b] = den(), qua = [a,...moc,b]
    const ds = gon([p,...qua.slice(1).flatMap((v,i)=>tim(qua[i],v,hop,net)),q])
    const doan = ds.slice(1).map((v,i)=>[ds[i],v])
    net.push(...doan)
    const [u,v] = doan.sort((a,b)=>doDai(...b)-doDai(...a))[0]
    return {d:boGoc(ds), ds, x:(u[0]+v[0])/2, y:(u[1]+v[1])/2, rong:Math.abs(u[0]-v[0])}
  })
}
