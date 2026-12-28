import { Buoc, Thi, BaiMau, SoSanh, SoDo, DienThoai } from '../../khung'

export const de25h1Slides = [
  {
    id: 'de-25h1-mo',
    ten: 'Đề 25h1 & 25h1-tn · Sổ tay LLM: chung tình huống, khác câu II.1',
    nguon: 'Đề thi HK1 2024-2025 (25h1 đại trà và 25h1-tn Tài năng · 90 phút)',
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <div className="ld-cot">
          <div className="ld-de">
            <span className="ld-nhan">Tình huống chung · Sổ tay điện tử Web</span>
            <p>
              Người dùng tạo tài khoản, đăng nhập và <u>tạo sổ tay</u> (đặt tên, thêm nguồn: <u>URL web, YouTube, PDF/DOC, văn bản</u>). Xong thì ứng dụng gọi <u>Google LLM</u> để <u>tóm tắt và lưu</u>.
            </p>
            <p>
              Thành viên vào sổ tay <u>hỏi đáp qua chat</u>, đánh giá, lưu, xóa hoặc <u>chia sẻ lên mạng xã hội</u>. Chủ sổ tay <u>mời bạn bè</u> (xác nhận trong <u>3 ngày</u>), loại nguồn/thành viên và <u>xem thống kê</u>; người được mời có thể rời sổ tay bất kỳ lúc nào.
            </p>
          </div>
          <p className="ld-ghi-chu">
            Hai đề chung toàn bộ II.2a, II.2b, II.3a, II.3b. Riêng II.1: 25h1 hỏi lập kế hoạch, còn 25h1-tn hỏi phác thảo màn hình di động.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-mo">
            <SoSanh
              cot={['Phần I · Lý thuyết', 'Ôn ở bài nào?']}
              hang={[
                ['25h1 · I.1a, I.1b (Việc & thành phẩm PM)', 'Bài 3 · Quản lý dự án'],
                ['25h1-tn · I.1a, I.1b (Quy trình & khó khăn)', 'Bài 2 · Quy trình phần mềm'],
                ['Cả 2 đề · I.2a (NFR ảnh hưởng kiến trúc)', 'Bài 6 · Thiết kế kiến trúc'],
                ['25h1 · I.2b (Kiến trúc phân tầng)', 'Bài 6 · Thiết kế kiến trúc'],
                ['Phần III · Đồ án / Seminar', 'Phần Tự đánh giá cuối bài này'],
              ]}
            />
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-25h1-use-case',
    ten: 'Đề 25h1 & 25h1-tn · II.2a: Chủ sổ và người được mời có những quyền nào?',
    nguon: 'Đề thi 25h1 & 25h1-tn, câu II.2a · Bài 5 Mô hình hoá',
    thi: ['25h1/II.2a', '25h1-tn/II.2a'],
    buoc: 2,
    noiDung: (
      <BaiMau>
        <SoDo
          ten="Sơ đồ Use Case gợi ý cho ứng dụng Sổ tay LLM"
          w={1040}
          h={464}
          vung={[{ x: 196, y: 8, w: 600, h: 448, ten: 'Sổ tay điện tử' }]}
          nut={{
            nd: { x: 4, y: 4, w: 152, h: 100, loai: 'nguoi', ten: 'Người dùng' },
            tv: { x: 4, y: 128, w: 152, h: 124, loai: 'nguoi', ten: 'Người được\nmời' },
            cn: { x: 4, y: 320, w: 152, h: 116, loai: 'nguoi', ten: 'Chủ sổ' },
            tao: { x: 236, y: 36, w: 512, h: 64, loai: 'usecase', ten: 'Đăng ký, đăng nhập và tạo sổ' },
            moi: { x: 236, y: 108, w: 512, h: 64, loai: 'usecase', ten: 'Xác nhận lời mời, rời sổ' },
            chung: { x: 236, y: 180, w: 512, h: 132, loai: 'usecase', ten: 'Thêm nguồn, hỏi đáp\nĐánh giá và lưu phản hồi\nXóa hoặc chia sẻ phản hồi đã lưu', b: 2 },
            qt: { x: 236, y: 332, w: 512, h: 96, loai: 'usecase', ten: 'Mời bạn, loại thành viên,\nxóa nguồn và xem thống kê', b: 2 },
            llm: { x: 832, y: 88, w: 192, h: 80, loai: 'ngoai', ten: 'Google LLM', b: 2 },
            mxh: { x: 832, y: 256, w: 192, h: 80, loai: 'ngoai', ten: 'Mạng xã hội', b: 2 },
          }}
          noi={[
            { tu: 'nd', den: 'tao', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tv', den: 'moi', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tv', den: 'chung', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'cn', den: 'chung', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'cn', den: 'qt', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'chung', den: 'mxh', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'chung', den: 'llm', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'tao', den: 'llm', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
          ]}
        />
      </BaiMau>
    ),
  },
  {
    id: 'de-25h1-use-case-luu-y',
    ten: 'Đề 25h1 & 25h1-tn · II.2a: Cách nghĩ và lỗi hay gặp ở sơ đồ Use Case',
    nguon: 'Đề thi 25h1 & 25h1-tn, câu II.2a · Bài 5 Mô hình hoá',
    thi: ['25h1/II.2a', '25h1-tn/II.2a'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <div className="ld-hop">
          <h3>Người tạo sổ trở thành chủ sổ</h3>
          <p>
            <Thi>Người được mời</Thi> có 3 ngày để xác nhận. Khi đã là thành viên, họ có thể rời sổ bất cứ lúc nào. Chủ sổ không cần nhận lời mời vào sổ của mình.
          </p>
          <p>
            Nối cả hai vai trò với <Thi>các quyền chung</Thi>. Google LLM tóm tắt nguồn và hỗ trợ hỏi đáp. Người dùng có thể chia sẻ phản hồi đã lưu qua mạng xã hội.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Tách 15–20 hình bầu dục cho từng thao tác nhỏ (thêm PDF, thêm DOC, thêm YouTube riêng lẻ) làm rối giấy, hoặc quên tác nhân ngoài Google LLM.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Sơ đồ của SCB đặt Brevo và OpenStreetMap sang bên phải để tách rõ phần nhóm tự code với dịch vụ gọi ngoài.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-25h1-dac-ta',
    ten: 'Đề 25h1 & 25h1-tn · II.2b: Đặc tả "Tạo sổ tay điện tử" (luồng chính)',
    nguon: 'Đề thi 25h1 & 25h1-tn, câu II.2b · Mẫu đặc tả bài 4 & 5',
    thi: ['25h1/II.2b', '25h1-tn/II.2b'],
    buoc: 1,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Giả định: mỗi tệp PDF/DOC tối đa 20 MB; sổ tay cần ít nhất 1 nguồn hợp lệ trước khi gọi Google LLM tóm tắt.
        </p>

        <BaiMau>
          <SoSanh
            cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
            hang={[
              ['Tên UC & Tác nhân', 'Tạo sổ tay điện tử · Tác nhân chính: Người dùng tạo sổ · Tác nhân phụ: Google LLM.'],
              ['Điều kiện trước', 'Người dùng đã đăng ký tài khoản và đăng nhập vào ứng dụng Web.'],
              [
                'Luồng chính',
                <div className="ld-dong-buoc" key="main">
                  <p>1. Người dùng chọn "Tạo sổ tay mới", nhập tên sổ tay và nhấn tiếp tục.</p>
                  <p>2. Người dùng thêm một hoặc nhiều nguồn: <Thi>URL web, YouTube, PDF/DOC hoặc văn bản</Thi>.</p>
                  <p>3. Hệ thống kiểm tra định dạng từng nguồn và hiển thị danh sách nguồn đã nạp.</p>
                  <p>4. Người dùng nhấn "Hoàn tất".</p>
                  <p>5. Hệ thống <Thi>gọi Google LLM để tóm tắt nhanh</Thi> các nguồn, lưu sổ tay cùng bản tóm tắt và mở trang sổ tay.</p>
                </div>,
              ],
            ]}
          />
        </BaiMau>
      </div>
    ),
  },
  {
    id: 'de-25h1-dac-ta-ngoai-le',
    ten: 'Đề 25h1 & 25h1-tn · II.2b: Luồng ngoại lệ, điều kiện sau và lưu ý',
    nguon: 'Đề thi 25h1 & 25h1-tn, câu II.2b · Mẫu đặc tả bài 4 & 5',
    thi: ['25h1/II.2b', '25h1-tn/II.2b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <BaiMau>
          <SoSanh
            cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
            hang={[
              [
                'Luồng ngoại lệ',
                <div className="ld-dong-buoc" key="alt">
                  <p>1a. Tên sổ tay rỗng hoặc trùng: hệ thống báo lỗi, yêu cầu nhập lại.</p>
                  <p>3a. Link không truy cập được hoặc tệp sai định dạng / quá 20 MB: từ chối nguồn đó, giữ các nguồn hợp lệ.</p>
                  <p>5a. <Thi>Google LLM quá tải hoặc mất kết nối</Thi>: vẫn lưu sổ tay và nguồn, hiện nút "Tóm tắt lại sau".</p>
                </div>,
              ],
              [
                'Điều kiện sau',
                'Sổ tay mới được lưu trong CSDL cùng các nguồn tri thức và bản tóm tắt (nếu gọi LLM thành công).',
              ],
            ]}
          />
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên bước gọi Google LLM tóm tắt ở cuối luồng chính, hoặc quên ngoại lệ khi API ngoài bị lỗi.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Khi Brevo gửi email xác nhận bị lỗi ở U016, SCB vẫn giữ đơn đặt cọc của khách chứ không hủy ngang.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-25h1-kien-truc',
    ten: 'Đề 25h1 & 25h1-tn · II.3a: Sơ đồ kiến trúc Client-Server phân tầng',
    nguon: 'Đề thi 25h1 & 25h1-tn, câu II.3a · Bài 6 Thiết kế kiến trúc',
    thi: ['25h1/II.3a', '25h1-tn/II.3a'],
    buoc: 1,
    noiDung: (
      <BaiMau>
        <SoDo
          ten="Kiến trúc Client-Server phân tầng cho ứng dụng Sổ tay LLM"
          w={1140}
          h={336}
          vung={[{ x: 316, y: 12, w: 452, h: 312, ten: 'Backend Server (Phân tầng)' }]}
          nut={{
            web: { x: 12, y: 44, w: 168, h: 92, loai: 'c4-container', ten: 'Web Client', phu: 'Trình duyệt' },
            api: { x: 340, y: 52, w: 188, h: 76, loai: 'c4-component', ten: 'Tầng API &\nXác thực' },
            nv: { x: 340, y: 196, w: 188, h: 92, loai: 'c4-component', ten: 'Tầng Nghiệp vụ', phu: 'Sổ tay, Chat, Mời' },
            dl: { x: 560, y: 196, w: 188, h: 92, loai: 'c4-component', ten: 'Tầng Dữ liệu\n& Tích hợp' },
            db: { x: 560, y: 52, w: 188, h: 76, loai: 'kho', ten: 'CSDL & Kho tệp' },
            llm: { x: 944, y: 52, w: 184, h: 80, loai: 'ngoai', ten: 'Google LLM API' },
            mxh: { x: 944, y: 200, w: 184, h: 80, loai: 'ngoai', ten: 'API Mạng xã hội' },
          }}
          noi={[
            { tu: 'web', den: 'api', nhan: 'HTTPS/JSON', tuCanh: 'phai', denCanh: 'trai', chay: true },
            { tu: 'api', den: 'nv', tuCanh: 'duoi', denCanh: 'tren' },
            { tu: 'nv', den: 'dl', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'dl', den: 'db', tuCanh: 'tren', denCanh: 'duoi' },
            { tu: 'dl', den: 'llm', nhan: 'Tóm tắt,\nhỏi đáp', tuCanh: 'phai', denCanh: 'trai', qua: [[788, 224], [788, 92]] },
            { tu: 'dl', den: 'mxh', nhan: 'Chia sẻ', tuCanh: 'phai', denCanh: 'trai' },
          ]}
        />
      </BaiMau>
    ),
  },
  {
    id: 'de-25h1-kien-truc-ly-do',
    ten: 'Đề 25h1 & 25h1-tn · II.3b: Ba lý do giải thích lựa chọn kiến trúc',
    nguon: 'Đề thi 25h1 & 25h1-tn, câu II.3b · Bài 6 Thiết kế kiến trúc',
    thi: ['25h1/II.3b', '25h1-tn/II.3b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <BaiMau>
          <ol>
            <li>
              <strong>Phù hợp nền tảng Web</strong>
              <Thi>Client-Server</Thi> cho phép nhiều sinh viên truy cập sổ tay qua trình duyệt và đồng bộ dữ liệu nhóm mà không cần cài ứng dụng.
            </li>
            <li>
              <strong>Dễ bảo trì, đổi LLM</strong>
              <Thi>Phân tầng (Layered)</Thi> tách riêng tầng tích hợp nên đổi mô hình LLM hoặc thêm định dạng tệp không ảnh hưởng giao diện.
            </li>
            <li>
              <strong>Bảo mật khóa API</strong>
              Khóa Google LLM đặt ở Server, không lộ xuống trình duyệt người dùng.
            </li>
          </ol>
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Chọn "Microservices" mà không giải thích vì sao phù hợp, hoặc để Web Client gọi thẳng Google LLM làm lộ API key.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> SCB dùng Client-Server phân tầng (React → API FastAPI → MariaDB và Brevo) vì nhóm nhỏ cần làm nhanh nhưng vẫn tách rõ tầng.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-25h1-ke-hoach',
    ten: 'Đề 25h1 (riêng) · II.1: Kế hoạch 5 người, 12 tuần và 391 triệu',
    nguon: 'Đề thi 25h1, câu II.1 (1,5 điểm) · Khớp bài mẫu ở Bài 3 Quản lý dự án',
    thi: ['25h1/II.1'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot">
        <p className="ld-ghi-chu">
          Khớp bảng chi tiết và biểu đồ Gantt ở <a href="#/quan-ly">Bài 3 · Quản lý dự án</a>. Nhóm 5 người làm 12 tuần (15 man-month).
        </p>

        <div className="ld-luoi ld-bang-kh">
          <BaiMau>
            <SoSanh
              cot={['Khoản mục', 'Khối lượng', 'Thành tiền']}
              hang={[
                ['1 PM kiêm BA (25 tr/th)', '3 MM', '75 tr'],
                ['2 Backend & AI (22 tr/th)', '6 MM', '132 tr'],
                ['1 Frontend Web (20 tr/th)', '3 MM', '60 tr'],
                ['1 Tester / QA (18 tr/th)', '3 MM', '54 tr'],
                { b: 2, o: ['Cloud, tên miền, API LLM', '3 tháng', '19 tr'] },
                { b: 2, o: ['Dự phòng 15%', 'Toàn dự án', '51 tr · Tổng 391 tr'] },
              ]}
            />
          </BaiMau>

          <Buoc n={2}>
            <div className="ld-cot">
              <div className="ld-hop">
                <h3>Sáu mốc thời gian (12 tuần)</h3>
                <p>
                  <strong>T1–2:</strong> Khởi động, yêu cầu. <strong>T3–4:</strong> Kiến trúc, CSDL, UI.
                </p>
                <p>
                  <strong>T5–7:</strong> Lõi sổ tay, nạp nguồn. <strong>T7–9:</strong> LLM Google, chat, mời bạn.
                </p>
                <p>
                  <strong>T9–11:</strong> Kiểm thử, sửa lỗi. <strong>T12:</strong> Triển khai, bàn giao.
                </p>
              </div>
              <div className="ld-loi">
                <strong>Hay mất điểm:</strong> Quên <Thi>chi phí Cloud / API LLM</Thi> hoặc quên <Thi>dự phòng rủi ro 10–20%</Thi>.
              </div>
            </div>
          </Buoc>
        </div>
      </div>
    ),
  },
  {
    id: 'de-25h1-tn-giao-dien',
    ten: 'Đề 25h1-tn (riêng) · II.1: Phác thảo và phân tích màn hình di động',
    nguon: 'Đề thi 25h1-tn, câu II.1 (1,5 điểm) · Bài 8 Giao diện người dùng',
    thi: ['25h1-tn/II.1'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
        <BaiMau>
          <div className="ld-dt-wrap" aria-label="Bản phác màn hình chính Google Maps">
            <DienThoai>
              <div className="ld-dt-dau">
                <span>Tìm kiếm địa điểm...</span>
                <span>[Mic] [Ảnh]</span>
              </div>
              <div className="ld-hang-nut" style={{ margin: '8px 0' }}>
                <span className="ld-nut-gia chinh">Quán ăn</span>
                <span className="ld-nut-gia">Cà phê</span>
                <span className="ld-nut-gia">Trạm xăng</span>
              </div>
              <div className="ld-dt-so-du" style={{ minHeight: 112, display: 'grid', placeItems: 'center', textAlign: 'center' }}>
                <strong>Vùng bản đồ trung tâm (70%)</strong>
                <span>Chấm vị trí · Định vị · Chỉ đường</span>
              </div>
              <div className="ld-o-nhap">
                <strong>Thẻ kéo lên:</strong> Quanh đây có gì mới · Lịch sử tìm
              </div>
              <div className="ld-dt-day">
                <b>Khám phá</b>
                <span>Đi lại</span>
                <span>Đã lưu</span>
                <span>Đóng góp</span>
              </div>
            </DienThoai>
          </div>
        </BaiMau>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Phân tích 3 điểm hay khi viết bài</h3>
              <p>
                <strong>1. Ưu tiên tác vụ chính:</strong> Bản đồ chiếm phần lớn khung, thanh tìm kiếm và chip lọc đặt trên cùng để tìm nhanh với 1 chạm.
              </p>
              <p>
                <strong>2. Tối ưu tầm ngón cái:</strong> Nút <Thi>Chỉ đường</Thi>, định vị và thanh 4 tab đặt ở nửa dưới, dễ bấm một tay.
              </p>
              <p>
                <strong>3. Giấu thông tin phụ:</strong> Dùng thẻ kéo lên để không che mất bản đồ.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Chỉ vẽ hình mà không phân tích từng thành phần, hoặc khen cảm tính ("đẹp") thay vì gắn với <Thi>tính tiện dụng</Thi>.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
]
