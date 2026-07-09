# أثر (Athar) — موقع مفهومي لنزل تراثي فاخر في الدرعية

React + Vite + TypeScript + Tailwind CSS v4، بتصميم كامل RTL، مبني بمستوى حرفية awwwards.

## التشغيل محليًا

```bash
npm install
npm run dev
```

ثم افتح الرابط الذي يظهر في الطرفية (عادة `http://localhost:5173`).

## البناء للإنتاج

```bash
npm run build
npm run preview
```

## البنية

- `src/App.tsx` — الغلاف الرئيسي: يفعّل Lenis (التمرير السلس) على مستوى الموقع كامل، ويحدد طبقة الخلفية المنفصلة (parallax) عن طبقة المحتوى.
- `src/components/Preloader.tsx` — شاشة تحميل قفل/مفتاح تُعرض مرة واحدة لكل جلسة (sessionStorage)، قابلة للتخطي بالنقر.
- `src/components/Hero.tsx` — المشهد الرئيسي بعمق ثلاثي الطبقات (خلفية/اسم/مبنى).
- `src/components/Story.tsx` — قسم "قصتنا" المثبّت (pinned) مع رسم تخطيطي يُرسم تدريجيًا حسب موضع التمرير، ويتدهور بأمان إلى تمرير عادي على الشاشات الصغيرة أو مع `prefers-reduced-motion`.
- `src/components/Gallery.tsx` — شريط صور أفقي يتمرر تلقائيًا ويتوقف عند التمرير فوقه باللمس أو الفأرة.
- `src/components/Experience.tsx` — قسم "التجربة والخدمات" بتبديل صورة/نص مرتبط بالتمرير.
- `src/components/RoomsCarousel.tsx` — عارضة أسهم للمساكن (سحب على الجوال).
- `src/components/Location.tsx`, `Booking.tsx`, `Footer.tsx` — بقية الأقسام.
- `src/data/content.ts` — كل النصوص والصور البديلة في مكان واحد قابل للاستبدال بمحتوى حقيقي.

## ملاحظات

- كل الصور صور بديلة (placeholder) من picsum.photos — استبدلها بصور العقار الحقيقية عبر تعديل `src/data/content.ts`.
- الحركة تحترم `prefers-reduced-motion`: تُستبدل حركات الباراﻻكس والتثبيت والتكبير بانتقال بسيط (fade).
- الخطوط: Amiri (العناوين) و Tajawal (النصوص)، محمّلة من Google Fonts في `index.html`.
