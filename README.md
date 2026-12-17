# Maktablar lid ro'yxati

Xususiy maktablarga qo'ng'iroq qilish uchun oddiy CRM sahifa.

Sayt: https://rustamov29.github.io/maktab-lidlar/

- `index.html` — butun sayt (bosh sahifa, lidlar, qo'ng'iroq rejimi, kalendar, hisobotlar, sozlamalar).
- `seed.js` — boshlang'ich 38 ta maktab. Sayt birinchi marta ochilganda shu ro'yxat yuklanadi.

- `fb.js` — umumiy baza (Firebase Firestore) ulanishi. Bu qiymatlar maxfiy emas.

Ma'lumotlar umumiy bazada saqlanadi: sahifani ochgan hamma bir xil ma'lumotni ko'radi,
o'zgarishlar darhol hammada yangilanadi. Birinchi kirishda jamoa kodi so'raladi
(kod Firestore qoidalarida turadi, bu repoda yo'q).
