import test from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { resolve } from 'node:path'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToString } from 'react-dom/server'

test('Bài giảng', async t => {
  const vite = await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'})
  t.after(()=>vite.close())
  const {baiHoc,cauHoi} = await vite.ssrLoadModule('/src/danh-muc.js')
  const {BuocHienTai,C4} = await vite.ssrLoadModule('/src/khung/index.jsx')
  const {kiemTra} = await vite.ssrLoadModule('/src/khung/duong.js')
  const slug = /^[a-z]+(?:-[a-z0-9]+)*$/
  assert.ok(baiHoc.length)
  assert.equal(new Set(baiHoc.map(b=>b.id)).size,baiHoc.length)
  assert.equal(new Set(baiHoc.map(b=>b.so)).size,baiHoc.length)
  function thu(node,buoc) {
    const loi = []
    const bao = console.error
    console.error=(...args)=>loi.push(args.join(' '))
    try {
      const html=renderToString(h(BuocHienTai.Provider,{value:buoc},node))
      assert.ok(html.trim())
      assert.deepEqual(loi,[])
      return html
    } finally {
      console.error=bao
    }
  }
  for (const bai of baiHoc) {
    assert.match(bai.id,slug)
    assert.ok(bai.slides.length)
    if (bai.video) {
      await t.test(bai.id+'/video',()=>{
        assert.ok(bai.video.tep?.trim(),'Thiếu video.tep')
        assert.ok(Number.isFinite(bai.video.phut) && bai.video.phut>0,'Thiếu video.phut')
        const tep = resolve('public', bai.video.tep)
        const info = statSync(tep)
        assert.ok(info.isFile(),'Không phải tệp video')
        assert.ok(info.size>0 && info.size < 95*1024*1024,'Video vượt quá 95 MB')
      })
    }
    const ma = new Set()
    for (const s of bai.slides) {
      await t.test(bai.id+'/'+s.id,()=>{
        assert.match(s.id,slug)
        assert.notEqual(s.id,'video','Không dùng mã slide video')
        assert.ok(!ma.has(s.id),'Trùng mã slide')
        ma.add(s.id)
        assert.ok(s.nguon?.trim())
        assert.ok(s.ten?.trim())
        const n = s.buoc??1
        assert.ok(Number.isInteger(n) && n>=1)
        for (const c of s.thi??[]) assert.ok(cauHoi.has(c),'Sai mã câu '+c)
        for (let i=1;i<=n;i++) {
          const html=thu(s.noiDung,i)
          if (html.includes('<mark>')) assert.ok(s.thi?.length,'Tô dạ quang thiếu mã câu')
        }
      })
    }
  }
  await t.test('Bảy câu có bài mẫu',()=>{
    const ds=baiHoc.find(b=>b.id==='quy-trinh').slides
    for (const ma of ['23h2/I.1a','23h2/I.1b','24h1/I.1a','23h1/I.2b','22h3-b/1b','25h1-tn/I.1a','25h1-tn/I.1b']) {
      const mau=ds.filter(s=>s.thi?.includes(ma) && thu(s.noiDung,s.buoc??1).includes('class="bai-mau"'))
      assert.ok(mau.length,ma)
      for (const s of mau) {
        assert.match(s.ten,/\?$/,ma)
        const html=thu(s.noiDung,s.buoc??1)
        assert.match(html,/Viết vào bài thi/,ma)
        assert.match(html,/<ol>.*<li>/s,ma)
        assert.match(html,/<mark>/,ma)
      }
    }
  })
  await t.test('C4 của SCB',()=>{
    for (const muc of [1,2,3,4]) assert.match(thu(h(C4,{muc}),1),/data-nut/)
  })
  await t.test('Phát hiện chồng lấn, sai khung và mã nút',()=>{
    const a={x:0,y:0,w:60,h:32}
    assert.equal(kiemTra({a,b:{...a,x:56}},[{tu:'a',den:'c'}],100,80).length,3)
  })
})
