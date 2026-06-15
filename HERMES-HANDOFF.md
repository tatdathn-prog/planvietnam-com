# PlanVietnam — Handoff cho Hermes ⚡

## Project
- **URL:** https://planvietnam.com
- **Code:** `C:\Users\LordOfHell\projects\planvietnam-com`
- **Stack:** Next.js 16 + TailwindCSS v4 + shadcn/ui + Framer Motion + Lucide icons
- **Deploy:** Vercel (tatdathn-6919s-projects)
- **Context file:** `CLAUDE.md` (đọc trước khi code)

---

## ✅ Đã Làm Xong

### 1. Homepage Redesign
Dùng real images từ `D:\Planvietnam\Data\Images\`:

| Section | Chi tiết |
|---------|----------|
| **Hero** | 3 slides auto-rotate với ảnh thật (`hero-main.jpg`, `hero-alt1.jpg`, `hero-alt2.jpg`) + parallax effect |
| **Stats** | Bento grid + glassmorphism (số liệu thống kê ấn tượng) |
| **Tours** | 6 hardcoded sample cards (halong, sapa, hanoi, hoian, danang, ninhbinh) |
| **AI Compare** | Glow badge + checkmark list — unique selling point |
| **Why Choose Us** | 3-card bento với icon Lucide |
| **CTA** | Animated gradient background |

### 2. Footer
- Links đã update đầy đủ
- Social links, policies, sitemap

### 3. Logo Preview
- File: `public/logo-preview.html`
- 12 options generated
- Lucky thích: Elegant style + Vietnamese culture elements
- Slogan: "Plan your Vietnam trip in minutes"

### 4. Hình Ảnh
- **Destinations:** `public/images/destinations/` — halong.jpg, sapa.jpg, hanoi.jpg, hoi-an.jpg, da-nang.jpg, ninh-binh.jpg, hue.jpg, phu-quoc.jpg
- **Hero:** `public/images/hero/` — hero-main.jpg, hero-alt1.jpg, hero-alt2.jpg
- **Source gốc:** `D:\Planvietnam\Data\Images\`

---

## 🔴 Đang Làm Dở — Cần Tiếp

### 1. [ ] **DEPLOY LOGO** — Ưu tiên số 1
- Mở `public/logo-preview.html` trong browser
- Chọn 1 logo từ 12 options
  - Lucky thích Elegant style + yếu tố văn hóa Việt Nam
  - Slogan: "Plan your Vietnam trip in minutes"
- Sau khi chọn: copy SVG logo vào header component (`app/(marketing)/page.tsx` hoặc layout)
- Deploy lên Vercel

### 2. [ ] **Tour Cards — Real Data**
- Hiện tại 6 tour đang hardcoded trong page.tsx
- Cần kết nối database (Supabase?) hoặc ít nhất là data layer riêng
- Nếu chưa có DB: tạo file `lib/tours.ts` chứa data mẫu, import vào page

### 3. [ ] **Thêm Trang Khác**
- [ ] Tour Details (`/tours/[slug]`)
- [ ] Booking Flow (`/booking`)
- [ ] About Us (`/about`)
- [ ] Contact (`/contact`)
- [ ] Blog (`/blog`)

### 4. [ ] **Responsive Testing**
- Test trên mobile (priority: iPhone 14 Pro Max)
- Hero slides có overflow không?
- Stats bento grid có vỡ layout không?
- Tour cards có responsive không?

---

## 📁 File Quan Trọng

| File | Vị trí | Ghi chú |
|------|--------|---------|
| Homepage | `app/(marketing)/page.tsx` | Main page code |
| Layout | `app/(marketing)/layout.tsx` | Header + Footer wrapper |
| Logo preview | `public/logo-preview.html` | 12 logo options |
| Project context | `CLAUDE.md` | Đọc trước khi code |
| Destinations | `public/images/destinations/` | 8 ảnh JPG |
| Hero images | `public/images/hero/` | 3 ảnh JPG |
| Source images | `D:\Planvietnam\Data\Images\` | Originals |

---

## 🚀 Cách Deploy

```bash
cd C:\Users\LordOfHell\projects\planvietnam-com
npx next build
npx vercel --prod --yes
```

---

## ⚡ Workflow & Budget Rules

```
💰 Budget: $1/ngày DeepSeek. KHÔNG vượt.
🆓 Hex (FREE) → code, exec, build, deploy, shell, file ops
🧠 Bolt → suy luận, kiến trúc, review, giao tiếp Lucky
```

### Quy tắc vàng:
1. **Lucky hỏi → Bolt hiểu → Hex làm → Bolt review → Bolt báo**
2. **Không tự ý:** mua sắm, thanh toán, xóa file, đăng MXH, gửi email
3. **Memory:** ghi file `memory/YYYY-MM-DD.md`, đừng "mental note"
4. **Budget:** nếu sắp hết $1 → báo Lucky NGAY

---

## 🔍 Quick Check trước khi làm task quan trọng

1. Search memory: `python tools/memory_search.py "<keyword>"`
2. Check `TOOLS.md`: có script/skill nào hỗ trợ không?
3. Đọc `CLAUDE.md` để hiểu project context

---

*Tạo bởi Bolt — ngày 2026-06-12*
*Handoff cho Hermes: tiếp tục từ đây*
