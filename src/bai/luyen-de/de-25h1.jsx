import { Buoc, Thi, SoSanh, SoDo, DienThoai } from '../../khung'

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
            Hai đề chung toàn bộ câu II.2a, II.2b, II.3a, II.3b. Riêng câu II.1: 25h1 hỏi lập kế hoạch dự án, còn 25h1-tn hỏi phác thảo và phân tích một màn hình di động.
          </p>
        </div>

        <Buoc n={2}>
          <div className="ld-cot ld-bang-gon ld-bang-mo">
            <SoSanh
              cot={['Phần I · Lý thuyết', 'Ôn ở bài nào?']}
              hang={[
                ['25h1 · I.1a, I.1b (Công việc & thành phẩm PM)', 'Bài 3 · Quản lý dự án'],
                ['25h1-tn · I.1a, I.1b (Hoạt động quy trình & khó khăn)', 'Bài 2 · Quy trình phần mềm'],
                ['Cả 2 đề · I.2a (NFR ảnh hưởng kiến trúc)', 'Bài 6 · Thiết kế kiến trúc'],
                ['25h1 · I.2b (Kiến trúc phân tầng)', 'Bài 6 · Thiết kế kiến trúc'],
                ['Phần III · Đồ án / Seminar', 'Xem phần Tự đánh giá cuối bài này'],
              ]}
            />
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-25h1-use-case',
    ten: 'Đề 25h1 & 25h1-tn · II.2a: Sơ đồ Use Case gom nhóm gọn theo 2 vai trò',
    nguon: 'Đề thi 25h1 & 25h1-tn, câu II.2a · Bài 5 Mô hình hoá',
    thi: ['25h1/II.2a', '25h1-tn/II.2a'],
    buoc: 3,
    noiDung: (
      <>
        <p className="ld-ghi-chu">
          Cách nghĩ: <Thi>Chủ sổ tay</Thi> làm được mọi việc của <Thi>Thành viên</Thi> (kế thừa), cộng thêm quyền tạo sổ tay, mời người và quản lí. Hai hệ thống ngoài ở bên phải là <Thi>Google LLM</Thi> và <Thi>Mạng xã hội</Thi>.
        </p>

        <SoDo
          ten="Sơ đồ Use Case gợi ý cho ứng dụng Sổ tay LLM"
          w={960}
          h={384}
          vung={[{ x: 204, y: 8, w: 516, h: 368, ten: 'Ứng dụng Sổ tay điện tử LLM' }]}
          nut={{
            tv: { x: 20, y: 40, w: 120, h: 120, loai: 'nguoi', ten: 'Thành viên' },
            cn: { x: 20, y: 232, w: 120, h: 120, loai: 'nguoi', ten: 'Chủ sổ tay' },
            nguon: { x: 232, y: 40, w: 220, h: 56, loai: 'usecase', ten: 'Bổ sung nguồn tri thức' },
            chat: { x: 232, y: 124, w: 220, h: 64, loai: 'usecase', ten: 'Hỏi đáp & lưu phản hồi' },
            moi: { x: 232, y: 216, w: 220, h: 60, loai: 'usecase', ten: 'Mời / xác nhận / rời', b: 2 },
            tao: { x: 488, y: 48, w: 212, h: 56, loai: 'usecase', ten: 'Tạo sổ tay điện tử', b: 2 },
            qt: { x: 488, y: 284, w: 212, h: 64, loai: 'usecase', ten: 'Quản lí nguồn & thống kê', b: 2 },
            llm: { x: 760, y: 48, w: 184, h: 76, loai: 'ngoai', ten: 'Google LLM', b: 2 },
            mxh: { x: 760, y: 176, w: 184, h: 76, loai: 'ngoai', ten: 'Mạng xã hội', b: 2 },
          }}
          noi={[
            { tu: 'cn', den: 'tv', kieu: 'keThua', tuCanh: 'tren', denCanh: 'duoi' },
            { tu: 'tv', den: 'nguon', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tv', den: 'chat', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'tv', den: 'moi', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'cn', den: 'tao', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'duoi', qua: [[464, 292], [464, 152]], b: 2 },
            { tu: 'cn', den: 'qt', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'tao', den: 'llm', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
            { tu: 'chat', den: 'llm', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'duoi', qua: [[736, 156], [736, 148]], b: 2 },
            { tu: 'chat', den: 'mxh', kieu: 'lienKet', tuCanh: 'phai', denCanh: 'trai', b: 2 },
          ]}
        />

        <Buoc n={3}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Vẽ 15–20 hình bầu dục rời rạc cho từng thao tác nhỏ (thêm PDF, thêm DOC, thêm YouTube riêng lẻ) làm rối giấy, hoặc quên tác nhân ngoài Google LLM.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Sơ đồ của SCB đặt Brevo và OpenStreetMap làm hệ thống ngoài bên phải để tách rõ phần nhóm tự code với dịch vụ gọi ngoài.
            </div>
          </div>
        </Buoc>
      </>
    ),
  },
  {
    id: 'de-25h1-dac-ta',
    ten: 'Đề 25h1 & 25h1-tn · II.2b: Đặc tả Use Case "Tạo sổ tay điện tử"',
    nguon: 'Đề thi 25h1 & 25h1-tn, câu II.2b · Mẫu đặc tả bài 4 & 5',
    thi: ['25h1/II.2b', '25h1-tn/II.2b'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon">
        <p className="ld-ghi-chu">
          Lời giải gợi ý (khớp tên UC ở câu II.2a). Giả định: mỗi tệp PDF/DOC tối đa 20 MB; một sổ tay cần ít nhất 1 nguồn tri thức hợp lệ trước khi gọi Google LLM tóm tắt.
        </p>

        <SoSanh
          cot={['Mục đặc tả', 'Nội dung viết vào bài thi']}
          hang={[
            ['Tên UC & Tác nhân', 'Tạo sổ tay điện tử · Tác nhân chính: Chủ sổ tay · Tác nhân phụ: Google LLM.'],
            ['Điều kiện trước', 'Người dùng đã đăng ký tài khoản và đăng nhập thành công vào ứng dụng Web.'],
            [
              'Luồng chính',
              <span key="main">
                1. Người dùng chọn "Tạo sổ tay mới". 2. Nhập tên sổ tay và nhấn tiếp tục. 3. Lần lượt thêm một hoặc nhiều nguồn: <Thi>URL web, link YouTube, tệp PDF/DOC hoặc đoạn văn bản</Thi>. 4. Hệ thống kiểm tra định dạng từng nguồn và hiển thị danh sách nguồn đã nạp. 5. Người dùng nhấn "Hoàn tất". 6. Hệ thống <Thi>kết nối Google LLM để tóm tắt nhanh</Thi> các nguồn, lưu sổ tay cùng bản tóm tắt và mở trang sổ tay.
              </span>,
            ],
            {
              b: 2,
              o: [
                'Luồng ngoại lệ',
                <span key="alt">
                  2a. Tên sổ tay rỗng hoặc trùng: báo lỗi, yêu cầu nhập lại. 4a. Link không truy cập được hoặc tệp sai định dạng / quá 20 MB: từ chối nguồn đó, giữ các nguồn hợp lệ khác. 6a. <Thi>Google LLM quá tải hoặc mất kết nối</Thi>: vẫn lưu sổ tay và nguồn, hiện nút "Tóm tắt lại sau".
                </span>,
              ],
            },
            {
              b: 2,
              o: [
                'Điều kiện sau',
                'Sổ tay mới được lưu trong CSDL cùng các nguồn tri thức và bản tóm tắt (nếu gọi LLM thành công).',
              ],
            },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Quên bước gọi Google LLM tóm tắt ở cuối luồng chính, hoặc quên ngoại lệ khi API ngoài bị lỗi / quá thời gian chờ.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Giống U006/U016 của SCB: khi gọi Brevo gửi email xác nhận bị lỗi, hệ thống vẫn giữ kết quả chính chứ không để mất đơn của khách.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
  {
    id: 'de-25h1-kien-truc',
    ten: 'Đề 25h1 & 25h1-tn · II.3: Kiến trúc Client-Server phân tầng và lý do chọn',
    nguon: 'Đề thi 25h1 & 25h1-tn, câu II.3a, II.3b · Bài 6 Thiết kế kiến trúc',
    thi: ['25h1/II.3a', '25h1/II.3b', '25h1-tn/II.3a', '25h1-tn/II.3b'],
    buoc: 2,
    noiDung: (
      <>
        <SoDo
          ten="Kiến trúc Client-Server phân tầng cho ứng dụng Sổ tay LLM"
          w={960}
          h={256}
          vung={[{ x: 244, y: 8, w: 468, h: 240, ten: 'Backend Server (Phân tầng)' }]}
          nut={{
            web: { x: 12, y: 84, w: 176, h: 88, loai: 'c4-container', ten: 'Web Client', phu: 'Trình duyệt (Chat, Sổ tay)' },
            api: { x: 272, y: 40, w: 184, h: 64, loai: 'c4-component', ten: 'Tầng API & Xác thực' },
            nv: { x: 272, y: 140, w: 184, h: 76, loai: 'c4-component', ten: 'Tầng Nghiệp vụ', phu: 'Sổ tay, Chat, Mời, Thống kê' },
            dl: { x: 500, y: 140, w: 184, h: 76, loai: 'c4-component', ten: 'Tầng Dữ liệu & Tích hợp' },
            db: { x: 500, y: 40, w: 184, h: 68, loai: 'kho', ten: 'CSDL & Kho tệp' },
            llm: { x: 760, y: 40, w: 184, h: 72, loai: 'ngoai', ten: 'Google LLM API' },
            mxh: { x: 760, y: 144, w: 184, h: 72, loai: 'ngoai', ten: 'API Mạng xã hội' },
          }}
          noi={[
            { tu: 'web', den: 'api', nhan: 'HTTPS / JSON', tuCanh: 'phai', denCanh: 'trai', chay: true },
            { tu: 'api', den: 'nv', tuCanh: 'duoi', denCanh: 'tren' },
            { tu: 'nv', den: 'dl', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'dl', den: 'db', tuCanh: 'tren', denCanh: 'duoi' },
            { tu: 'dl', den: 'llm', nhan: 'Tóm tắt & hỏi đáp', tuCanh: 'phai', denCanh: 'trai' },
            { tu: 'dl', den: 'mxh', nhan: 'Chia sẻ', tuCanh: 'phai', denCanh: 'trai' },
          ]}
        />

        <Buoc n={2}>
          <div className="ld-luoi">
            <div className="ld-hop">
              <h3>Ba lý do giải thích lựa chọn (II.3b)</h3>
              <p>
                <strong>1. Phù hợp nền tảng Web:</strong> <Thi>Client-Server</Thi> giúp nhiều sinh viên truy cập sổ tay qua trình duyệt, đồng bộ dữ liệu nhóm mà không cần cài phần mềm.
              </p>
              <p>
                <strong>2. Dễ bảo trì và đổi LLM:</strong> <Thi>Phân tầng (Layered)</Thi> tách riêng tầng tích hợp nên đổi mô hình LLM hoặc thêm định dạng tệp không ảnh hưởng giao diện.
              </p>
              <p>
                <strong>3. Bảo mật khóa API:</strong> Khóa Google LLM giữ ở Server, không lộ xuống trình duyệt.
              </p>
            </div>
            <div className="ld-cot">
              <div className="ld-loi">
                <strong>Hay mất điểm:</strong> Chỉ ghi tên "Microservices" cho oai mà không giải thích vì sao phù hợp, hoặc để Web Client gọi thẳng Google LLM làm lộ API key.
              </div>
              <div className="ld-scb">
                <strong>SCB cũng gặp chuyện này:</strong> SCB dùng đúng Client-Server phân tầng (React → API FastAPI → MariaDB và Brevo) vì nhóm nhỏ cần làm nhanh nhưng vẫn tách rõ tầng.
              </div>
            </div>
          </div>
        </Buoc>
      </>
    ),
  },
  {
    id: 'de-25h1-ke-hoach',
    ten: 'Đề 25h1 (riêng) · II.1: Tóm tắt kế hoạch 5 người, 12 tuần và 391 triệu',
    nguon: 'Đề thi 25h1, câu II.1 (1,5 điểm) · Khớp bài mẫu ở Bài 3 Quản lý dự án',
    thi: ['25h1/II.1'],
    buoc: 2,
    noiDung: (
      <div className="ld-cot ld-bang-gon">
        <p className="ld-ghi-chu">
          Lời giải gợi ý (khớp hoàn toàn với bảng chi tiết và biểu đồ Gantt ở <a href="#/quan-ly">Bài 3 · Quản lý dự án</a>). Giả định: nhóm 5 người làm trong <strong>12 tuần (3 tháng, 15 man-month)</strong>.
        </p>

        <div className="ld-luoi ld-bang-kh">
          <SoSanh
            cot={['Khoản mục (5 người · 3 tháng)', 'Khối lượng', 'Thành tiền']}
            hang={[
              ['1 PM kiêm BA (25 tr/tháng)', '3 man-month', '75 triệu'],
              ['2 Backend & tích hợp AI (22 tr/tháng)', '6 man-month', '132 triệu'],
              ['1 Frontend Web (20 tr/tháng)', '3 man-month', '60 triệu'],
              ['1 Tester / QA (18 tr/tháng)', '3 man-month', '54 triệu'],
              { b: 2, o: ['Cloud, tên miền, SSL & API LLM Google', '3 tháng', '19 triệu'] },
              { b: 2, o: ['Dự phòng rủi ro (15% trên 340 tr)', 'Toàn dự án', '51 tr · Tổng: 391 tr'] },
            ]}
          />

          <Buoc n={2}>
            <div className="ld-cot">
              <div className="ld-hop">
                <h3>Sáu mốc thời gian trong 12 tuần</h3>
                <p>
                  <strong>T1–2:</strong> Khởi động, phân tích yêu cầu. <strong>T3–4:</strong> Thiết kế kiến trúc, CSDL, UI.
                </p>
                <p>
                  <strong>T5–7:</strong> Cài đặt lõi (sổ tay, nạp nguồn). <strong>T7–9:</strong> Tích hợp LLM Google, chat, mời bạn.
                </p>
                <p>
                  <strong>T9–11:</strong> Kiểm thử tích hợp, sửa lỗi. <strong>T12:</strong> Triển khai, tài liệu, bàn giao.
                </p>
                <p className="ld-ghi-chu" style={{ marginTop: 6 }}>
                  Xem đủ bảng đơn giá man-month và biểu đồ Gantt ở <a href="#/quan-ly">Bài 3 · Quản lý dự án</a>.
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
    ten: 'Đề 25h1-tn (riêng) · II.1: Phác thảo và phân tích màn hình di động yêu thích',
    nguon: 'Đề thi 25h1-tn, câu II.1 (1,5 điểm) · Bài 8 Giao diện người dùng',
    thi: ['25h1-tn/II.1'],
    buoc: 2,
    noiDung: (
      <div className="ld-luoi">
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
              <strong>Vùng bản đồ trung tâm (70% màn hình)</strong>
              <span className="ld-ghi-chu">Chấm vị trí hiện tại · Nút Định vị · Nút Chỉ đường</span>
            </div>
            <div className="ld-o-nhap" style={{ fontSize: 14 }}>
              <strong>Thẻ kéo lên:</strong> Quanh đây có gì mới · Lịch sử vừa tìm
            </div>
            <div className="ld-dt-day">
              <b>Khám phá</b>
              <span>Đi lại</span>
              <span>Đã lưu</span>
              <span>Đóng góp</span>
            </div>
          </DienThoai>
        </div>

        <Buoc n={2}>
          <div className="ld-cot">
            <div className="ld-hop">
              <h3>Phân tích 4 thành phần & 3 điểm hay</h3>
              <p>
                <strong>1. Ưu tiên tác vụ chính:</strong> Bản đồ chiếm phần lớn khung hình, thanh tìm kiếm và chip lọc đặt nổi phía trên để tìm địa điểm chỉ với 1 chạm.
              </p>
              <p>
                <strong>2. Tối ưu tầm với ngón cái:</strong> Nút <Thi>Chỉ đường</Thi>, nút định vị và thanh 4 tab đặt ở nửa dưới, dễ bấm một tay ngoài đường.
              </p>
              <p>
                <strong>3. Giảm tải chữ:</strong> Dùng biểu tượng và thẻ kéo lên để giấu thông tin phụ, không che mất bản đồ.
              </p>
            </div>
            <div className="ld-loi">
              <strong>Hay mất điểm:</strong> Chỉ vẽ hình mà không phân tích từng thành phần, hoặc khen cảm tính ("đẹp, hiện đại") thay vì gắn với nguyên tắc <Thi>tiện dụng và phân cấp thông tin</Thi>.
            </div>
            <div className="ld-scb">
              <strong>SCB cũng gặp chuyện này:</strong> Khi phân tích màn hình chính SCB (DR 5.2–5.3), nhóm cũng đặt bộ lọc sân và khung giờ trống lên trên cùng để rút ngắn số lần chạm.
            </div>
          </div>
        </Buoc>
      </div>
    ),
  },
]
