# Game luyện não (React + TypeScript + Vite + Tailwind CSS)

Cần Node.js 20 trở lên.

    npm install
    npm run dev      # chạy thử
    npm run build    # tạo thư mục dist/ để deploy

Deploy: Vercel/Netlify chọn lệnh build `npm run build`, thư mục xuất `dist`.

## Mở rộng
- Đổi giao diện: class Tailwind dùng chung ở `src/ui.ts`, màu ở `src/index.css`
- Thêm câu hỏi: `src/data.ts`
- Thêm trò tốc độ: thêm một mục vào `SPEED_GAMES` trong `src/games/questions.ts`
- Lưu điểm: `src/storage.ts`
