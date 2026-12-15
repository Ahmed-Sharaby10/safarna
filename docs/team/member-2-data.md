# ملف مذاكرة العضو 2: البيانات والرحلات 🏭

> **فايلك:** `assets/js/data.js` (145 سطر — فايل واحد بس!)
> **الوقت المطلوب عشان تذاكر الملف ده:** 10 دقايق بس!

---

## 1. ملخص المشروع في 30 ثانية (عشان متتوهش)
**سفرنا** موقع تجريبي لحجز أتوبيسات في مصر (من غير سيرفر، البيانات والتذاكر جوه المتصفح).
**دورك أنت:** أنت **مصنع البيانات** في الموقع كله! أي مدينة، أي رحلة، أي سعر، أي وقت، أي حساب للكراسي الفاضية — كله بييجي من الفايل بتاعك `data.js`.

---

## 2. شرح `assets/js/data.js` سطر بسطر 🧠

### أ) قراءة الرابط (سطر 2)
```js
const query = new URLSearchParams(location.search);
```
- **معناه:** لما الرابط فوق في المتصفح يكون `details.html?id=cairo-alexandria2026-12-16&count=2`، المتغير `query` بيخلينا نقرا القيم دي بسهولة بـ `query.get("id")` و `query.get("count")`.
- الفايلات التانية (`search.js`, `booking.js`, `tickets.js`) كلها بتستخدم `query` اللي أنت عملته هنا!

### ب) المدن `cities` ودوالها (السطور 4-24)
```js
const cities = {
  cairo: "Cairo",
  alexandria: "Alexandria",
  hurghada: "Hurghada",
  luxor: "Luxor",
  dahab: "Dahab",
  aswan: "Aswan",
  fayoum: "Fayoum",
  sharm: "Sharm El Sheikh",
  siwa: "Siwa",
};
```
- أوبجكت فيه الـ 9 مدن: المفتاح حروف صغيرة (زي `sharm`) والقيمة الاسم المعروض (`Sharm El Sheikh`).
- `city(id)`: تديها `"sharm"` ترجع `"Sharm El Sheikh"`.
- `cityOptions(select)`: بتلف على `cities` بـ `for (const id in cities)` وتضيف كل مدينة كـ `<option>` جوه قائمة `<select>` (في فورم البحث).

### ج) الوقت والتاريخ بتوقيت مصر (السطور 27-37)
```js
function egyptNow() {
  const egyptTime = new Date().toLocaleString("sv-SE", { timeZone: "Africa/Cairo" });
  const dateAndTime = egyptTime.slice(0, 16);
  return dateAndTime.replace(" ", "T");
}
```
- **ليه `"sv-SE"`؟** لأن تنسيق السويد بيطلع التاريخ بالشكل العالمي `2026-12-15 21:00:00`، فبناخد أول 16 حرف ونبدل المسافة بـ `T` عشان يبقى `2026-12-15T21:00`. الشكل ده ينفع تقارنه بسهولة (`>` و `<`) عشان تعرف الرحلة فاتت ولا لسه!
- **`dateAfter(days)`:** بتجيب تاريخ النهارده في مصر وتزود عليه عدد أيام (مثلًا `dateAfter(1)` = **تاريخ بكرة**، `dateAfter(0)` = النهارده).

### د) الـ 10 رحلات `routes` ومولد الرحلات `getTrips()` (السطور 40-81)
```js
const routes = [
  { from: "cairo", to: "alexandria", time: "07:00", fare: 250, hours: 3 },
  ... // إجمالي 10 رحلات: 8 طالعين من القاهرة (7 الصبح) + 2 راجعين من إسكندرية والغردقة (9 الصبح)
];
```
بعدين `getTrips()` بتعمل **لوب واحد** على `routes` وتبني 10 أوبجكتات رحلات كاملة لـ **تاريخ بكرة** (`dateAfter(1)`):
1. `start = date + "T" + route.time` ← ميعاد المغادرة (مثلًا `2026-12-16T07:00`).
2. تحسب **ميعاد الوصول `end`**: بتزود `route.hours` على وقت المغادرة (`setUTCHours`).
3. تحدد **نقطة التجمع `meetingPoint`**: لو طالعة من القاهرة ← `"Ramses Square"`، لو من أي مدينة تانية ← `"Central bus station"`.
4. تعمل لكل رحلة **`id` فريد** زي `cairo-alexandria2026-12-16`.
5. تحط `capacity: 32` (32 كرسي في الأتوبيس) و `photo: route.to` (اسم صورة الوجهة).

### هـ) حساب الكراسي الفاضية `placesLeft(trip)` (السطور 83-91)
```js
function placesLeft(trip) {
  let places = trip.capacity;
  for (const booking of readList("bookings")) {
    if (booking.trip.id === trip.id) {
      places = places - booking.count;
    }
  }
  return places;
}
```
- بتبدأ بعدد كراسي الأتوبيس (32).
- تقرا كل الحجوزات المحفوظة في المتصفح (`readList("bookings")` من `storage.js`).
- أي حجز له نفس `trip.id` تطرح عدد مسافريه (`booking.count`) من `places`.
- ترجع الباقي! يعني لو حد حجز 2 ← ترجع 30.

### و) دوال العرض والتنسيق (السطور 93-145)
| الدالة | مثال على النتيجة |
| --- | --- |
| `tripTitle(trip)` | `Cairo → Alexandria` (مع أيقونة السهم) |
| `seatLabel(places)` | `0` ← `"Sold out"`، `1` ← `"1 seat left"`، غير كده `"30 seats left"` |
| `price(amount)` | `250` ← `"EGP 250"` |
| `showDate(value)` | `"2026-12-16T07:00"` ← `"16 Dec 2026"` |
| `showTime(value)` | `"2026-12-16T07:00"` ← `"7:00 am"` |
| `escapeText(value)` | بتحط الكلام في `textContent` وترجع `innerHTML` عشان لو حد كتب `<script>` ميتنفذش ككود (حماية من XSS!) |
| `line(label, value)` | بتعمل سطر HTML `<div class="line"><span>...</span><b>...</b></div>` |
| `tripSummary(trip)` | بتجمع 4 سطور بـ `line()`: المغادرة، نقطة التجمع، الوصول، وسعر الفرد (مستخدمة في التفاصيل والحجز والتذكرة) |

---

## 3. هتقول إيه في البريزنتيشن؟ (سكريبت جاهز 🎤)

> "أنا مسؤول عن ملف البيانات `assets/js/data.js`.
> عرّفت الـ 9 مدن في أوبجكت `cities`، والـ 10 مسارات في array اسمها `routes` — 8 طالعين من القاهرة و2 راجعين.
> بدل ما أكتب تواريخ ثابتة وتقدم، عملت `egyptNow()` و `dateAfter(1)` عشان `getTrips()` تولّد الـ 10 رحلات دايمًا لتاريخ **بكرة بتوقيت مصر**، وتحسب ميعاد الوصول تلقائي بجمع عدد ساعات السفر، وتدي كل أتوبيس 32 كرسي.
> وكمان عندي `placesLeft()` اللي بتحسب الكراسي الفاضية بطرح الحجوزات المحفوظة من 32، ودوال تنسيق السعر والتاريخ و `escapeText()` عشان نحمي الصفحة من أي كود غريب."

---

## 4. أسئلة ممكن الدكتور يسألهالك وإجاباتها ❓

1. **لو عايز أغيّر سعر القاهرة ← إسكندرية من 250 لـ 300، أروح فين؟**
   في `routes` في `assets/js/data.js`، أغيّر `fare: 250` لـ `300`. هيتغير أوتوماتيك في الرئيسية والبحث والتفاصيل والحجز.
2. **ليه كل الرحلات ميعادها بكرة بس؟**
   لأن `getTrips()` بتستخدم `dateAfter(1)` عشان المشروع يبقى بسيط وتواريخه دايمًا جديدة وقت ما نيجي نعرضه.
3. **إزاي بتحسب الكراسي المتبقية؟**
   دالة `placesLeft()` بتبدأ بـ `trip.capacity` (32) وتلف على `readList("bookings")` وتطرح `booking.count` لكل حجز على نفس `trip.id`.
4. **إيه لازمة `escapeText()`؟**
   بتحوّل كلام المستخدم لنص عادي آمن عشان لو حد كتب تاج HTML أو `<script>` في اسمه، ميتنفذش في الصفحة.
5. **إزاي بتحسب وقت الوصول `end`؟**
   بنعمل `new Date` لوقت المغادرة ونزود عليه `route.hours` بـ `setUTCHours`.
