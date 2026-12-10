# dtruongthinh2409.github.io

Trang portfolio cá nhân song ngữ (VI / EN) tập trung vào 3 vị trí: **Simulation Robotics Engineer**, **Simulation Engineer** và **Digital Twins**.

Địa chỉ khi bật GitHub Pages: https://dtruongthinh2409.github.io/

## Cấu trúc trang

- **Hero:** nền 3D wireframe canvas + hiệu ứng gõ chữ qua 3 vị trí mục tiêu (hỗ trợ thay ảnh nền bằng `heroImage` trong `js/content.js`).
- **Kinh nghiệm (`#experience`):** CAD → SimReady assets đa nền tảng (URDF, MJCF, SDF, OpenUSD), khảo sát nhà máy, dựng môi trường & animation trên Blender, tách lớp MuJoCo làm physics engine & Blender làm rendering engine, bàn giao đội thuật toán.
- **Chuyên môn (`#focus`):** 3 trụ cột tương ứng 3 vị trí mục tiêu theo hướng độc lập nền tảng.
- **Dự án trọng tâm (`#projects`):** 5 dự án xây dựng theo lộ trình với bộ lọc theo vị trí, trạng thái (`planned`, `in_progress`, `completed`), sơ đồ kỹ thuật (hoặc ảnh/video demo thật), hạng mục kỹ thuật và tiêu chí kiểm chứng.
- **Kỹ năng (`#skills`):** lưới thẻ icon gồm MuJoCo, Gazebo, Blender, Isaac Sim/Lab, URDF/MJCF/SDF/OpenUSD, đa vật lý cơ–điện–nhiệt, Virtual Sensing, ROS 2, MQTT/OPC UA, MCAP/Foxglove và Docker/SIL CI.

## Cập nhật khi hoàn thành từng dự án

Mọi nội dung nằm trong `js/content.js`:

1. Đổi `status` từ `"planned"` sang `"in_progress"` hoặc `"completed"`.
2. Gắn link repo vào `repo: "https://github.com/dtruongthinh2409/<ten-repo>"` (và xóa `isBaselineRepo` nếu có).
3. Thay `validation` bằng số đo benchmark thực tế của bạn.
4. Khi có ảnh render Blender hoặc video demo `.mp4`/`.webm`, đặt vào thư mục `assets/` và thêm `media: "assets/<ten-file>"` (hoặc `heroImage: "assets/<anh-hero>"`).

## Xem trên máy

```bash
cd dtruongthinh2409.github.io
python3 -m http.server 4173
```

Mở http://localhost:4173

## Đưa lên GitHub Pages

1. Đẩy nhánh `main` lên repo `dtruongthinh2409/dtruongthinh2409.github.io`.
2. Vào **Settings → Pages → Build and deployment → Source**, chọn **Deploy from a branch**, nhánh `main`, folder `/ (root)`.
3. Sau vài phút trang sẽ hoạt động tại https://dtruongthinh2409.github.io/.
