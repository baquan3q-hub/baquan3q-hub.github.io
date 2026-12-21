# Portfolio cá nhân (React + Vite)

Portfolio kiểu "poster cắt dán giấy": nền giấy nhàu có ô kẻ, chữ PORTF◉LIO với ảnh mực trong chữ O, chữ ký tự viết, khung chọn kiểu Figma, dải giấy đen xé có chữ chạy, dự án dạng ảnh polaroid. Xem tốt trên điện thoại, máy tính bảng và máy tính.

## 1. Sửa nội dung

Mọi chữ trên trang nằm trong `src/data/`:

| File | Nội dung |
|---|---|
| `src/data/profile.ts` | Tên, nhãn trên đầu, đoạn HELLO, About, học vấn, email, GitHub, **LinkedIn**, chữ chạy trên dải đen |
| `src/data/skills.ts` | Công cụ (tên + icon), hard skills, soft skills |
| `src/data/projects.ts` | 8 dự án ở tab Product & BA: thời gian (`start`/`end`), nhãn bối cảnh (`context`), vấn đề, cách tư duy, cách dùng AI, kết quả, tag, công cụ, link, màu bìa. Trường tùy chọn `parts` đặt nhiều dự án con trong một thẻ (thẻ 08 "3D Product Story - Web & Video": A Day with Quan + City SchoolBus); mỗi dự án con có tên, thời gian, phụ đề, các ý chính, khóa ảnh trong `projectPhotos` và link Web / GitHub / Video. Thẻ có `parts` thì ẩn nút link chính. |
| `src/data/experience.ts` | Kinh nghiệm làm việc |
| `src/data/awards.ts` | Giải thưởng và chứng chỉ |
| `src/data/ui.ts` | Chữ giao diện (menu, tiêu đề mục, ghi chú nhỏ), tên nhãn bối cảnh dự án, bản dịch tag |

**Hai ngôn ngữ (EN / VI):** nút `EN | VI` ở góc trên phải chuyển toàn bộ trang. Chữ nào có hai bản được viết dạng `{ en: '...', vi: '...' }`; sửa bản nào thì bản đó đổi. Trang nhớ lựa chọn của người xem; gửi link `https://baquan3q-hub.github.io/?lang=vi` để mở thẳng bản tiếng Việt. Dự án có `ai: []` thì phần "how I used AI" tự ẩn.

Ảnh:
- `public/img/portrait-tight.webp`: ảnh đã tách nền (PNG/WebP trong suốt), cắt sát người, dùng ở khung chọn. Ảnh luôn hiện trọn, không bị cắt.
- `public/img/tools/`: icon thật của từng ứng dụng (lấy từ website chính thức, ô vuông 128px). Thêm công cụ mới: chép icon vào đây rồi thêm `{ name, icon }` vào `skills.ts`.
- `public/img/face.webp`: ảnh vuông khuôn mặt, dùng trong chữ O (tự chuyển sang hiệu ứng mực).
- **Ảnh dự án, kinh nghiệm, giải thưởng:** khai báo trong `src/data/gallery.ts`. Mỗi ảnh gồm 2 file WebP trong `public/img/<thư mục>/`: `ten.webp` (cạnh dài 1600px, hiện khi phóng to) và `ten-t.webp` (560px, ảnh nhỏ). Thêm ảnh: chép 2 file vào, rồi thêm `ph('<thư mục>/ten', rộng, cao, 'chú thích')` vào đúng nhóm:
  - `projectPhotos['Tên ngắn dự án']`: ảnh đầu tiên làm bìa polaroid, cả dãy hiện trong bảng chi tiết dự án. Dự án không có ảnh thì trang tự làm bìa chữ.
  - Dự án con (`parts`) dùng khóa riêng, ví dụ `projectPhotos['City SchoolBus']`, ghi ở trường `photos` của dự án con.
  - `experienceGroups`: các nhóm ảnh Liberal Technology (Team, Rewards, Work, Training, Moments); ảnh đầu mỗi nhóm nằm trong chồng ảnh trên thẻ kinh nghiệm.
  - `awardPhotos`: gắn vào giải qua `photos: awardPhotos.ten` trong `awards.ts`. Giải có ảnh sẽ bấm được để xem.
- Bấm vào ảnh nào cũng mở khung xem ảnh (Lightbox): phím ← →, vuốt trên điện thoại, Esc hoặc bấm ra ngoài để đóng.
- **LinkedIn:** điền link vào `socials.linkedin` trong `profile.ts`; để trống thì nút LinkedIn tự ẩn.

## 2. Chạy trên máy

Cần cài [Node.js](https://nodejs.org) bản LTS.

```bash
npm install     # chỉ cần lần đầu
npm run dev     # mở http://localhost:5173
```

Sửa file và lưu, trang tự cập nhật. Kiểm tra bản build thật:

```bash
npm run build
npm run preview
```

## 3. Đưa lên mạng bằng GitHub Pages

1. Trên GitHub, tạo repo mới tên **đúng** `baquan3q-hub.github.io` (Public, không tick thêm README).
2. Trong thư mục dự án này, chạy:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/baquan3q-hub/baquan3q-hub.github.io.git
   git push -u origin main
   ```
3. Vào repo → **Settings → Pages** → mục **Source** chọn **GitHub Actions**.
4. Vào tab **Actions**, đợi workflow "Deploy to GitHub Pages" chạy xong (dấu tích xanh, khoảng 1–2 phút).
5. Mở **https://baquan3q-hub.github.io/** để xem.

Từ giờ, mỗi lần bạn `git push` lên `main`, website tự cập nhật.

## 4. Gắn link vào GitHub profile

- Vào trang profile → **Edit profile** → ô **Website** → dán `https://baquan3q-hub.github.io/` → **Save**.
- (Tuỳ chọn) Ghim các repo nổi bật: trên profile bấm **Customize your pins**.
- (Tuỳ chọn) Tạo repo `baquan3q-hub/baquan3q-hub` với một `README.md` ngắn có dòng:
  `🌐 Portfolio: https://baquan3q-hub.github.io/` — nội dung này hiện ngay trên trang profile.

## Cấu trúc

```
src/
  data/        ← nội dung (bạn sửa ở đây)
  components/  ← PosterHeader, HelloBlock, SelectionFrame, MarqueeBand, Work (polaroid + cửa sổ dự án), Story (kinh nghiệm, giải thưởng, kỹ năng, liên hệ)
  lib/torn.ts  ← tạo mép giấy xé
  styles/      ← global.css: màu, bố cục, hiệu ứng (tắt hết khi máy bật "giảm chuyển động")
.github/workflows/deploy.yml  ← tự build và đăng lên GitHub Pages
```
