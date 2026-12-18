<p align="center"><img src="assets/logo.svg" width="420" alt="Logo Ga 990"></p>
<h1 align="center">Ga 990</h1>
<p align="center">Ứng dụng ôn TOEIC Listening và Reading bằng tiếng Việt, chạy ngay trên trình duyệt.</p>

![Bản đồ lộ trình](docs/ban-do.png)

## Tính năng

- **Từ vựng:** hơn 1.900 từ chọn theo các danh sách mở NGSL, TOEIC Service List và Business Service List. Học bằng thẻ ghi nhớ, trắc nghiệm nghĩa hoặc gõ từ. App tự nhắc ôn lại sau 1, 3, 7, 14 rồi 30 ngày.
- **Luyện đủ 7 Part:** 85 câu tự soạn, có giọng đọc, lời thoại và giải thích tiếng Việt.
- **Ba đề 100 câu tự soạn:** một đề Listening có giọng đọc và tranh, hai đề Reading. Câu hỏi hiện sẵn, chọn là thấy vì sao từng đáp án đúng hay sai, kèm từ vựng.
- **Thi thử rút gọn:** 25 phút, phần nghe chỉ phát một lần, có điểm ước tính.
- **Làm đề Reading của bạn:** mở file PDF đề ngay trong trình duyệt, tô phiếu 100 câu, bấm giờ 75 phút và chấm theo đáp án và giải thích của riêng bạn (dán vào hoặc chọn tệp). File PDF không rời khỏi máy.
- **Học tiếp trên điện thoại:** tạo mã hoặc liên kết lưu tiến độ, mở ở máy khác là học tiếp.
- **Câu sai và kết quả:** gom câu sai để luyện lại, xem tỉ lệ đúng theo Part và theo dạng ngữ pháp.
- Giao diện sáng và tối, dùng được trên điện thoại, cài được như ứng dụng và chạy khi mất mạng.

| Từ vựng | Luyện đề | Điện thoại |
|---|---|---|
| ![Từ vựng](docs/tu-vung.png) | ![Luyện đề](docs/luyen-de.png) | ![Điện thoại](docs/dien-thoai.png) |

## Chạy trên máy

Không cần cài đặt hay build. Mở `index.html`, hoặc:

```bash
python3 -m http.server 8000
```

rồi vào http://localhost:8000.

## Đưa lên GitHub Pages

1. Tạo repository mới và đẩy toàn bộ thư mục này lên nhánh `main`.
2. Vào **Settings → Pages**, phần **Source** chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
3. Đợi một lát, app sẽ chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Cấu trúc

```
index.html          khung trang
css/style.css       giao diện
js/questions.js     câu luyện tập theo từng Part
data/de-1.js, de-2.js, nghe-1.js   ba đề 100 câu
js/app.js           toàn bộ logic
data/words.js       từ vựng
data/SOURCES.md     nguồn và giấy phép dữ liệu
```

Tiến độ lưu trong trình duyệt của người học. Muốn chuyển máy, vào **Kết quả → Mã lưu tiến độ**.

`data/ets.js` để trống có chủ ý: repo không chứa đề, âm thanh hay đáp án của ETS.

## Giấy phép

Mã nguồn theo [MIT](LICENSE). Dữ liệu từ vựng có giấy phép riêng, xem [data/SOURCES.md](data/SOURCES.md).

TOEIC là nhãn hiệu đã đăng ký của ETS. Dự án này không do ETS thực hiện hay bảo trợ. Câu hỏi luyện tập là tự soạn, không phải đề chính thức.
