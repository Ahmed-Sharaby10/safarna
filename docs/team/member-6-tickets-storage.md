# ملف مذاكرة العضو 6: التذاكر والتخزين 💾🎟️

> **فايلاتك:** `pages/confirmation.html`, `pages/my-bookings.html`, `assets/js/tickets.js` (81 سطر), `assets/js/storage.js` (60 سطر)
> **الوقت المطلوب عشان تذاكر الملف ده:** 10 دقايق بس!

---

## 1. ملخص المشروع في 30 ثانية (عشان متتوهش)
**سفرنا** موقع تجريبي لحجز أتوبيسات في مصر (من غير سيرفر، والتخزين في المتصفح).
**دورك أنت:** أنت **الذاكرة والأساس** بتاع الموقع كله! ملفك `storage.js` بيتحمّل **أول ملف في كل صفحة**، وملفك `tickets.js` بيعرض التذكرة وصفحة "حجوزاتي".

---

## 2. شرح `assets/js/storage.js` سطر بسطر 💾 (60 سطر بس!)

### أ) معرفة الصفحة الحالية والمسارات (السطور 2-8)
```js
const page = document.body.id;
let siteRoot = "../";
let pagesFolder = "";
if (page === "home") {
  siteRoot = "";
  pagesFolder = "pages/";
}
```
- `page` بتقرا `id` بتاع الـ `body` عشان كل الفايلات التانية تعرف إحنا في أنهي صفحة.
- `index.html` الوحيدة اللي برا فولدر `pages/`، فلو إحنا في `home` اللينكات تروح `pages/...`، ولو إحنا جوه `pages/` تطلع لفوق بـ `../`.

### ب) القراءة والحفظ في `localStorage` (السطور 11-24)
```js
function readList(name) {
  const savedList = localStorage.getItem("safarna-" + name);
  if (!savedList) return [];
  return JSON.parse(savedList);
}

function addRecord(name, item) {
  const records = readList(name);
  records.push(item);
  const savedList = JSON.stringify(records);
  localStorage.setItem("safarna-" + name, savedList);
}
```
- **الفرق بين الصندوقين في المتصفح:**
  - **`localStorage`:** بيفضل محفوظ حتى لو قفلت المتصفح (بنحفظ فيه `safarna-users` و `safarna-bookings`).
  - **`sessionStorage`:** بيتمسح أول ما تقفل التاب (بنحفظ فيه `safarnaUser` و `pendingTrip`).
- المتصفح مبيحفظش غير **نصوص (Strings)** بس! عشان كده:
  - وقت الحفظ بنحول الـ Array لنص بـ **`JSON.stringify`**.
  - وقت القراءة بنرجع النص لـ Array بـ **`JSON.parse`**.
- `readList("bookings")` ترجع كل الحجوزات (أو `[]` لو فاضية). و `addRecord("bookings", ticket)` تزود تذكرة وتحفظ تاني.

### ج) المسافر اللي داخل وتحديث الهيدر (السطور 27-49)
```js
const savedUser = JSON.parse(sessionStorage.getItem("safarnaUser"));
let profile = null;
if (savedUser && savedUser.email) {
  profile = savedUser;
}
```
- بيقرا مين اللي مسجل دخول دلوقتي في `profile`.
- لو فيه `profile` (يعني مسجل دخول):
  - بيمسك `<div id="account">` في الهيدر، ويعمل لينك **`My bookings`** وزرار **`Sign out`** (يربطه بـ `signOut`)، ويشيل Sign in / Sign up بـ `account.replaceChildren(link, button)`.
- **`signOut()`:** بتمسح `safarnaUser` و `pendingTrip` من `sessionStorage` وترجعك للصفحة الرئيسية.

### د) حركتين ذكيتين في آخر الفايل (السطور 52-60)
- **`pageshow`:** لو المستخدم رجع لصفحة بزرار Back في المتصفح (`event.persisted`)، بتعمل `location.reload()` عشان عدد الكراسي الفاضية ميبقاش قديم!
- **تلوين اللينك المفتوح:** بتلف على لينكات الـ navbar وتحط `aria-current="page"` على اللينك بتاع الصفحة اللي أنت فيها دلوقتي عشان يظهر تحته الخط الأحمر.

---

## 3. شرح `assets/js/tickets.js` سطر بسطر 🎟️ (81 سطر بس!)

الملف ده بيشغّل صفحتين: `pages/confirmation.html` (`<body id="confirmation">`) و `pages/my-bookings.html` (`<body id="bookings">`).

### أ) فلترة تذاكر المسافر الحالي `myTickets()` (السطور 1-16)
```js
function myTickets() {
  const bookings = readList("bookings");
  const tickets = bookings.filter(function (ticket) {
    const belongsToTraveler = ticket.email === profile.email && ticket.demo === profile.demo;
    const isBusTicket = Boolean(ticket.trip.end);
    return belongsToTraveler && isBusTicket;
  });
  for (const ticket of tickets) {
    if (Array.isArray(ticket.trip.point)) {
      ticket.trip.point = ticket.trip.point[0];
    }
  }
  return tickets;
}
```
- بتجيب كل الحجوزات من `localStorage` وتستخدم **`.filter()`** عشان تطلع بس:
  1. التذاكر بتاعة الإيميل اللي داخل دلوقتي (`belongsToTraveler`).
  2. تذاكر الأتوبيس (`isBusTicket`).
- واللوب اللي تحت ده للتوافق مع أي تذاكر قديمة كانت مخزنة نقطة التجمع كـ Array بلغتين — بياخد الاسم الإنجليزي (`[0]`).

### ب) صفحة حجوزاتي `showBookings()` (السطور 18-50)
- بتكتب اسم المسافر في `#traveler`.
- بتجيب تذاكره بـ `myTickets()` وتقلب ترتيبها بـ **`.reverse()`** عشان **أحدث حجز يظهر فوق**.
- بتلف على كل تذكرة وتقارن `trip.start > egyptNow()`:
  - لو لسه جاية ← تتحط في قسم `#upcoming` (الرحلات القادمة).
  - لو فاتت ← تتحط في قسم `#past` (الرحلات السابقة).
- كل تذكرة بتتعرض كـ `<article class="listing">` فيها لينك `Open ticket` يوديك على `confirmation.html?ref=${ticket.ref}`.
- لو مفيش رحلات جاية تعرض `"No upcoming bookings yet."`، ولو مفيش رحلات قديمة بتخفي قسم `#past` (`past.hidden = true`).

### ج) صفحة التذكرة الواحدة `showTicket()` (السطور 52-73)
- بتقرا رقم الحجز من الرابط: `const bookingReference = query.get("ref")`.
- بتلف بـ `for` على `myTickets()` لحد ما تلاقي التذكرة وتوقف بـ `break`.
- لو ملقتهاش (مثلًا رقم غلط أو بتاعة مسافر تاني) ← تعرض `"Ticket unavailable for this profile."`.
- لو لقيتها ← تعرض الصندوق الأخضر فيه رقم الحجز `SF-...` + اسم الرحلة + اسم المسافر + `tripSummary(ticket.trip)` + عدد المسافرين + الإجمالي.
- **عشان كده لو عملت Refresh، التذكرة بتفضل موجودة** لأنها بتتقري تاني من `localStorage`!

### د) آخر 7 سطور (السطور 75-81)
- لو مش مسجل دخول (`!profile`) ← يرجعك `sign-in.html`.
- لو في صفحة `bookings` ← يشغّل `showBookings()`.
- غير كده (`confirmation`) ← يشغّل `showTicket()`.

---

## 4. هتقول إيه في البريزنتيشن؟ (سكريبت جاهز 🎤)

> "أنا مسؤول عن التخزين في المتصفح وعرض التذاكر في `storage.js` و `tickets.js`.
> ملف `storage.js` هو الأساس اللي بيتحمّل في كل صفحة: فيه `readList` و `addRecord` اللي بيستخدموا `JSON.stringify` و `JSON.parse` عشان نحفظ القوايم في `localStorage`، وبيقرا المسافر الحالي من `sessionStorage` ويبدّل زراير الهيدر لـ `My bookings` و `Sign out`.
> وفي `tickets.js`، دالة `myTickets()` بتستخدم `.filter()` عشان تجيب تذاكر المسافر ده بس.
> لما أعمل Refresh لصفحة التذكرة (اعمل Refresh قدامهم) التذكرة بتفضل موجودة لأن `showTicket()` بتقراها من `localStorage` برقم الحجز `?ref=` اللي في الرابط، ولما أفتح `My bookings` بنلاقيها متقسمة لـ Upcoming و Past. (افتح `F12 → Application → Local Storage` وورّيهم `safarna-bookings`)."

---

## 5. أسئلة ممكن الدكتور يسألهالك وإجاباتها ❓

1. **إيه الفرق بين `localStorage` و `sessionStorage` في المشروع؟**
   `localStorage` بيفضل محفوظ حتى لو قفلت المتصفح (حافظين فيه اليوزرز والحجوزات)، أما `sessionStorage` بيتمسح لما تقفل التاب (حافظين فيه مين اللي مسجل دخول دلوقتي و `pendingTrip`).
2. **ليه بنستخدم `JSON.stringify` و `JSON.parse`؟**
   لأن `localStorage` بيخزن نصوص (Strings) بس، فبنحول الـ Array لنص وقت الحفظ ونرجعه لـ Array وقت القراءة.
3. **ليه التذكرة مبتتمسحش لما أعمل Refresh لصفحة `confirmation.html`؟**
   لأن `showTicket()` بتقرا رقم الحجز `ref` من الرابط وتجيب التذكرة المحفوظة من `localStorage` من غير ما تعمل حجز جديد.
4. **إيه دور `.filter()` في `myTickets()`؟**
   بتصفي كل الحجوزات المحفوظة في المتصفح وترجع بس التذاكر اللي `ticket.email` بتاعها بيساوي إيميل المسافر اللي داخل دلوقتي.
5. **إيه لازمة `pageshow` في `storage.js`؟**
   لو المستخدم داس زرار Back في المتصفح، المتصفح أحيانًا بيعرض نسخة قديمة من الصفحة فيها عدد كراسي قديم، فـ `pageshow` بتعمل `reload()` عشان الرقم يتحدث.
