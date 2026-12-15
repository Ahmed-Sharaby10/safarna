# ملف مذاكرة العضو 4: التفاصيل والحجز 🎫

> **فايلاتك:** `pages/details.html` و `pages/booking.html` و `assets/js/booking.js` (117 سطر)
> **الوقت المطلوب عشان تذاكر الملف ده:** 10 دقايق بس!

---

## 1. ملخص المشروع في 30 ثانية (عشان متتوهش)
**سفرنا** موقع تجريبي لحجز أتوبيسات في مصر (من غير سيرفر، والتخزين في المتصفح).
**دورك أنت:** أنت مسؤول عن **أهم خطوة في الموقع**: عرض تفاصيل الرحلة، حساب السعر الإجمالي لحظيًا، التأكد إن فيه كراسي فاضية، وحفظ الحجز!

---

## 2. شرح الصفحتين `details.html` و `booking.html` 🦴

الصفحتين شبه بعض جدًا وشغالين **بنفس الفايل `booking.js`**! والفرق بينهم في `<body id="...">`:
- **`details.html` (`<body id="details">`):**
  - فيها `<img id="photo" hidden />` (صورة المدينة).
  - فيها زرار **`Book now`** — ومش محتاجة تسجيل دخول (أي حد يتفرج براحته).
- **`booking.html` (`<body id="booking">`):**
  - صفحة المراجعة قبل التأكيد — **لازم تكون مسجل دخول** عشان تفتحها!
  - بتعرض اسم وإيميل المسافر، وزرار **`Confirm demo booking`**.
- في الصفحتين فيه نفس الفورم `#reservation`:
  - `<input name="count" type="number" min="1" max="12" required />` (عدد المسافرين).
  - `<output id="total"></output>` (بيظهر فيه السعر الإجمالي).
  - `<p class="error" role="alert"></p>` (رسايل الخطأ لو الكراسي خلصت).

---

## 3. شرح `assets/js/booking.js` حتة حتة 🧠

### أ) أول وأسهل فانكشن `calculateTotal` (السطور 1-3)
```js
function calculateTotal(pricePerPerson, passengerCount) {
  return pricePerPerson * passengerCount;
}
```
- بتضرب سعر الفرد × عدد المسافرين وترجع الناتج. مثلًا `calculateTotal(250, 2)` ← `500`.

### ب) حفظ الحجز `saveBooking(trip, count)` (السطور 5-17)
```js
function saveBooking(trip, count) {
  const ticket = {
    ref: "SF-" + Date.now().toString(36).toUpperCase(),
    trip,
    count,
    total: calculateTotal(trip.fare, count),
    email: profile.email,
    demo: profile.demo,
  };
  addRecord("bookings", ticket);
  location.replace("confirmation.html?ref=" + ticket.ref);
}
```
- بتعمل أوبجكت `ticket` فيه:
  - `ref`: رقم حجز فريد بيبدأ بـ `SF-` معمول من الوقت الحالي بالمللي ثانية (`Date.now().toString(36).toUpperCase()`).
  - `trip`: **نسخة كاملة من بيانات الرحلة** (عشان التذكرة القديمة تفضل شايلة ميعادها وسعرها حتى بعدين).
  - `count`, `total`, `email`, `demo`.
- بتحفظ التذكرة في `localStorage` باستخدام `addRecord("bookings", ticket)` (من `storage.js`).
- **`location.replace(...)`** (مش `location.href`): بتوديك لصفحة التذكرة وتمسح صفحة الحجز من الـ History عشان لو دوست زرار **Back** مترجعش للفورم وتحجز مرتين بالغلط!

### ج) البوابة اللي في آخر الفايل (السطور 112-117)
```js
if (page === "booking" && !profile) {
  sessionStorage.setItem("pendingTrip", query.toString());
  location.replace("sign-in.html");
} else {
  showReservation();
}
```
- لو أنت في صفحة `booking` ومش مسجل دخول (`!profile`):
  - بتحفظ الرابط بتاع رحلتك (`id=...&count=...`) في `sessionStorage` باسم **`pendingTrip`**.
  - توديك `sign-in.html` عشان تسجل، وبعد ما تسجل `account.js` هترجعك تاني بنفس الرحلة ونفس العدد!
- غير كده ← تشغّل `showReservation()`.

### د) عرض الرحلة `showReservation()` (السطور 19-54)
1. بتقرا `id` من الرابط (`query.get("id")`)، وتعمل لوب `for` على `getTrips()` لحد ما تلاقي الرحلة وتوقف بـ `break`.
2. لو ملقتهاش أو ميعادها فات (`trip.start <= egyptNow()`): تعرض `"Departure unavailable"` وتوقف (`return`).
3. تعرض العنوان `#title` والملخص `tripSummary(trip)` (من `data.js`).
4. لو إحنا في `details`: تظهر صورة المدينة `#photo`. لو في `booking`: تزوّد سطر باسم وإيميل المسافر (`escapeText(profile.name)`).
5. تحط عدد المسافرين اللي جاي من الرابط (`query.get("count") || 1`) جوه خانة الـ `input`.

### هـ) التحديث اللحظي وفحص الكراسي `updateTotal()` (السطور 56-82)
```js
function updateTotal() {
  const count = Number(input.value);
  const availableSeats = placesLeft(trip);
  const total = calculateTotal(trip.fare, count);
  document.getElementById("total").value = price(total);
  ...
  if (availableSeats === 0) error.textContent = "Sold out";
  else if (count > availableSeats) error.textContent = "Reduce the passenger count to continue.";
  else if (!input.validity.valid) error.textContent = "Choose 1 to 12 passengers.";
  if (trip.start <= egyptNow()) error.textContent = "This trip has departed.";
  button.disabled = error.textContent !== "";
}
```
- كل ما المستخدم يغيّر الرقم (`input.oninput = updateTotal`) أو لو فيه تاب تاني حجز (`window.addEventListener("storage", updateTotal)`):
  - تحسب الإجمالي وتعرضه.
  - تشوف كام كرسي فاضي (`placesLeft(trip)`).
  - لو فيه أي مشكلة من الـ 4 (مفيش كراسي / العدد أكبر من المتاح / العدد برا 1 لـ 12 / الرحلة فاتت) ← تطلع رسالة خطأ و**تقفل الزرار** (`button.disabled = true`).

### و) الضغط على الزرار `form.onsubmit` (السطور 83-108)
```js
let bookingSaved = false;
form.onsubmit = function (event) {
  event.preventDefault();
  if (bookingSaved) return;
  updateTotal();
  if (button.disabled) return;
  const count = Number(input.value);
  if (page === "details") {
    location.href = "booking.html?id=" + trip.id + "&count=" + count;
    return;
  }
  bookingSaved = true;
  button.disabled = true;
  saveBooking(trip, count);
};
```
- **`event.preventDefault()`:** يمنع الـ reload.
- **`bookingSaved`:** متغير بيمنع إنك لو دوست على الزرار مرتين بسرعة يحفظ الحجز مرتين!
- **ينادي `updateTotal()` تاني قبل الحفظ:** عشان يتأكد من أحدث عدد كراسي في اللحظة دي.
- لو في `details`: ينقلك لصفحة `booking.html` بالـ `id` و `count`.
- لو في `booking`: يخلي `bookingSaved = true` ويقفل الزرار وينادي `saveBooking(trip, count)`.

---

## 4. هتقول إيه في البريزنتيشن؟ (سكريبت جاهز 🎤)

> "أنا مسؤول عن التفاصيل والحجز في `details.html` و `booking.html` و `assets/js/booking.js`.
> أول ما نفتح التفاصيل، الكود بيجيب الرحلة بالـ `id` من الرابط، وعندي `calculateTotal` اللي بتضرب السعر في عدد المسافرين، و `input.oninput = updateTotal` عشان الإجمالي يتغير لحظيًا قدام المسافر (غيّر العدد من 2 لـ 3 ورجّعه 2).
> كمان `updateTotal` بتتأكد إن الكراسي الفاضية كفاية، ولو العدد أكبر بتطلع رسالة خطأ وتقفل الزرار.
> لما ندوس Book now ومش مسجلين دخول، بنحفظ الرحلة في `pendingTrip` ونروح لصفحة الدخول. ولما نرجع وندوس Confirm، عندنا متغير `bookingSaved` يمنع الضغط مرتين، وبنحفظ التذكرة برقم حجز `SF-...` وننتقل بـ `location.replace` عشان زرار Back ميعيدش الحجز."

---

## 5. أسئلة ممكن الدكتور يسألهالك وإجاباتها ❓

1. **هل تغيير عدد المسافرين بيحجز الكراسي؟**
   لأ، ده بيحدث السعر في المعاينة بس. الحجز الفعلي بيتم بس لما ندوس `Confirm demo booking` وتشتغل `saveBooking()`.
2. **إيه فايدة `bookingSaved`؟**
   يمنع حفظ نفس الحجز مرتين لو المستخدم ضغط دبل كليك على زرار التأكيد.
3. **ليه استخدمت `location.replace` بدل `location.href` بعد الحجز؟**
   عشان لما المستخدم يدوس زرار Back في المتصفح ميرجعش لصفحة الفورم ويحجز تاني بالغلط.
4. **ليه بنحفظ `pendingTrip` في `sessionStorage`؟**
   عشان لو المسافر مش مسجل دخول، نوديه يسجل وبعدين نرجعه لنفس الرحلة بنفس عدد المسافرين من غير ما يدور من الأول.
5. **إيه اللي يحصل لو فاضل كرسي واحد والمستخدم كتب 2؟**
   `updateTotal()` بتشوف `count > availableSeats` فبتطلع `"Reduce the passenger count to continue."` وتخلي `button.disabled = true`.
