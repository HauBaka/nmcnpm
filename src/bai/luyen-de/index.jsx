import './luyen-de.css'
import { moDauSlides } from './mo-dau'
import { de26h1Slides } from './de-26h1'
import { de25h1Slides } from './de-25h1'
import { de24h1Slides } from './de-24h1'
import { de23h2Slides } from './de-23h2'
import { de23h1Slides } from './de-23h1'
import { de22h3aSlides } from './de-22h3a'
import { de22h3bSlides } from './de-22h3b'
import { tuDanhGiaSlides } from './tu-danh-gia'
import { tuKiemSlides } from './tu-kiem'

export default {
  id: 'luyen-de',
  so: 11,
  ten: 'Luyện đề',
  tomTat: 'Cấu trúc đề 90 phút và lời giải gợi ý phần thực hành của các đề thật.',
  slides: [
    ...moDauSlides,
    ...de26h1Slides,
    ...de25h1Slides,
    ...de24h1Slides,
    ...de23h2Slides,
    ...de23h1Slides,
    ...de22h3aSlides,
    ...de22h3bSlides,
    ...tuDanhGiaSlides,
    ...tuKiemSlides,
  ],
}
