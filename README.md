# thinhdt.github.io

Trang cá nhân tĩnh, cùng các mục với [stevenf7.github.io](https://stevenf7.github.io/): giới thiệu, công việc, học vấn, bài viết, dự án, kỹ năng, liên hệ. Có tiếng Việt / tiếng Anh và giao diện sáng / tối.

Nội dung, ảnh và tiểu sử của trang mẫu không nằm trong folder này. Chữ trên trang là nội dung mẫu để bạn thay.

## Sửa nội dung

Mọi chữ nằm trong `js/content.js`. Sửa `vi` và `en`, lưu file, rồi tải lại trang.

Xem trên máy:

```bash
cd thinhdt.github.io
python3 -m http.server 4173
```

Mở http://localhost:4173

## Đưa lên GitHub Pages

1. Tạo repo **public** đúng tên `thinhdt.github.io` (trùng username GitHub).
2. Đẩy nội dung folder này lên nhánh `main`.
3. Vào **Settings → Pages → Build and deployment → Source**, chọn **Deploy from a branch**, nhánh `main`, folder `/ (root)`.
4. Vài phút sau trang ở https://thinhdt.github.io/

File `.nojekyll` để GitHub Pages không chạy Jekyll.
