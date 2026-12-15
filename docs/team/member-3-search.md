# ملف مذاكرة العضو 3: البحث والنتايج 🔍

> **فايلاتك:** `pages/trips.html` و `assets/js/search.js` (138 سطر)
> **الوقت المطلوب عشان تذاكر الملف ده:** 10 دقايق بس!

---

## 1. ملخص المشروع في 30 ثانية (عشان متتوهش)
**سفرنا** موقع تجريبي لحجز أتوبيسات في مصر (من غير سيرفر، والتخزين في المتصفح).
**دورك أنت:** أنت مسؤول عن **فورم البحث** (في الرئيسية وصفحة الرحلات)، و**فلترة الرحلات** حسب اختيارات المسافر، و**رسم الكروت والنتايج** على الشاشة.

---

## 2. شرح `pages/trips.html` باختصار 🦴

- `<body id="trips">`: عشان `search.js` يعرف إنه في صفحة النتايج مش في الرئيسية (`home`).
- جواه **نفس فورم البحث** `#search` عشان المستخدم يقدر يعدّل بحثه وهو في صفحة النتايج.
- تحته 3 عناصر مهمة:
  1. `<h2 id="resultTitle"></h2>`: بيتكتب فيه عدد النتايج (مثلًا `1 result` أو `10 results`).
  2. `<a id="reset">Clear filters</a>`: بيمسح الفلاتر ويرجع يعرض كل الرحلات.
  3. `<div id="results"></div>`: فاضي في الـ HTML، و `search.js` بيحط جواه صفوف الرحلات المطابقة.
- آخر الصفحة بيحمّل: `storage.js` ← `data.js` ← `search.js`.

---

## 3. شرح `assets/js/search.js` حتة حتة 🧠

### أ) مسك عناصر الصفحة وملي القوايم (السطور 1-20)
```js
const search = document.getElementById("search");
const from = document.getElementById("from");
const to = document.getElementById("to");
const dateField = document.getElementById("date");
const countField = document.getElementById("count");
const swap = document.getElementById("swap");
const home = page === "home";
const trips = getTrips();
```
- بيمسك خانات الفورم بالـ `id`، ويشوف هل إحنا في الرئيسية (`home = true`) ولا في `trips.html` (`home = false`)، ويجيب الـ 10 رحلات من `getTrips()` (اللي في `data.js`).
- بيضيف أول خيار `"All cities"` و `"All destinations"`، وبعدين ينادي `cityOptions(from)` و `cityOptions(to)` عشان يملاهم بالـ 9 مدن.
- بيعمل لوب `for (let i = 1; i <= 12; i++)` يملا قايمة المسافرين من `1 passenger` لحد `12 passengers`.

### ب) القيم الافتراضية وقراءة الرابط (السطور 23-35)
```js
from.value = query.get("from") || "";
to.value = query.get("to") || "";
dateField.min = dateAfter(0);
dateField.value = query.get("date") || "";
if (home) {
  from.value = "cairo";
  to.value = "alexandria";
  dateField.value = dateAfter(1);
}
```
- في صفحة النتايج (`trips.html`): بياخد القيم من الرابط (`query.get(...)`) عشان الفورم يفضل محتفظ باختيارات المستخدم.
- في الرئيسية (`home`): بيجهز بحث جاهز افتراضي (القاهرة ← إسكندرية، بكرة).
- `dateField.min = dateAfter(0)` بيمنع اختيار تاريخ فات قبل النهارده.

### ج) التاريخ + زرار التبديل + التحقق قبل البحث (السطور 37-67)
- **`updateDate()`:** لما تغير التاريخ، بيحدث الكلام المعروض في `#dateText` (لو فاضي يكتب `"Any date"`).
- **`dateField.onkeydown`:** لو المستخدم ضغط `Enter` بالكيبورد على التاريخ، يفتحله التقويم (`showPicker()`).
- **`swap.onclick`:** بيبدّل قيمة `from.value` مع `to.value` باستخدام متغير مؤقت `first`، ويضيف كلاس `swapped` عشان الزرار يلف 180 درجة!
- **`search.onsubmit`:**
  ```js
  if (from.value && from.value === to.value) {
    event.preventDefault();
    search.querySelector(".error").textContent = "Choose two different cities.";
    to.focus();
  }
  ```
  لو اختار نفس المدينة في "من" و"إلى" (مثلًا القاهرة ← القاهرة)، بيوقف الفورم بـ `event.preventDefault()` ويطلع رسالة خطأ.

### د) كروت الصفحة الرئيسية `showHome()` (السطور 69-81)
- بياخد أول 4 مسارات (`routes.slice(0, 4)`) ويرسمهم كـ 4 كروت بالصور جوه `#popular`.
- كل كارت عبارة عن لينك يودي على `pages/trips.html?from=cairo&to=...&date=...` جاهز على طول!

### هـ) أهم فانكشن عندك: فلترة الرحلات `findTrips()` (السطور 83-98)
```js
function findTrips() {
  const matches = [];
  const origin = query.get("from");
  const destination = query.get("to");
  const date = query.get("date");
  const now = egyptNow();
  for (const trip of trips) {
    if (trip.start <= now) continue;
    if (origin && trip.from !== origin) continue;
    if (destination && trip.to !== destination) continue;
    if (date && !trip.start.startsWith(date)) continue;
    matches.push(trip);
  }
  return matches;
}
```
- بتلف بـ `for` على الـ 10 رحلات.
- أي رحلة **فات ميعادها** أو **مدينة المغادرة غلط** أو **الوجهة غلط** أو **التاريخ مختلف** ← بتعمل **`continue`** (يعني نطّها وروح للرحلة اللي بعدها).
- اللي عدّى من كل الشروط دي يبقى مطابق ← تحطه في `matches.push(trip)`.

### و) رسم كل رحلة `busRow()` وعرض النتايج `showListing()` (السطور 100-138)
- **`busRow(trip, count)`:** بترجع كارت HTML (`<article class="listing">`) فيه:
  - اسم الرحلة ونقطة التجمع.
  - التاريخ ووقت المغادرة ← وقت الوصول (ولو بتوصل تاني يوم بتعرض تاريخ الوصول كمان).
  - السعر للفرد وعدد الكراسي الفاضية (من `placesLeft(trip)` و `seatLabel(left)`).
  - زرار **`View details`** اللي لينكه `details.html?id=${trip.id}&count=${count}` (بيبعت الـ id وعدد المسافرين للصفحة الجاية!).
- **`showListing()`:** بتنادي `findTrips()`، تكتب عدد النتايج في `#resultTitle`، لو 0 تكتب `"No departures found..."`، ولو فيه نتايج ترسمهم كلهم بـ `insertAdjacentHTML("beforeend", ...)`.
- آخر 5 سطور: لو `home` شغّل `showHome()`، غير كده شغّل `showListing()`.

---

## 4. هتقول إيه في البريزنتيشن؟ (سكريبت جاهز 🎤)

> "أنا مسؤول عن البحث وعرض النتايج في `pages/trips.html` و `assets/js/search.js`.
> نفس الملف ده بيشتغل في الرئيسية وفي صفحة الرحلات؛ بيفرّق بينهم بـ `page === 'home'`.
> في الفورم بنملا المدن وعدد المسافرين ديناميك من `data.js`، وعندنا زرار `swap` لتبديل المدن، و validation في `onsubmit` يمنع اختيار نفس المدينة مرتين.
> لما المستخدم يدوس بحث، الاختيارات بتتبعت في الـ URL، ودالة `findTrips()` بتقراها بـ `query.get` وتلف على الرحلات بـ `for` وتستخدم `continue` لتصفية النتايج، وبعدين `busRow()` بترسم كل رحلة بلينك يبعت `id` و `count` لصفحة التفاصيل."

---

## 5. أسئلة ممكن الدكتور يسألهالك وإجاباتها ❓

1. **إزاي اختيارات البحث بتتنقل من الرئيسية لصفحة `trips.html`؟**
   الفورم واخد `action="pages/trips.html"`، فالمتصفح بيبعتهم في الرابط (Query String) زي `?from=cairo&to=alexandria&count=2`، وبنقراهم بـ `query.get(...)`.
2. **إيه دور `continue` في `findTrips()`؟**
   لو الرحلة خالفت أي شرط (مثلًا مدينة تانية أو تاريخ تاني)، `continue` بتتخطى الرحلة دي وتنتقل للي بعدها في اللوب من غير ما تضيفها لـ `matches`.
3. **إيه اللي بيحصل لو بحثت عن القاهرة ← القاهرة؟**
   `search.onsubmit` بتمنع الإرسال بـ `event.preventDefault()` وتعرض `"Choose two different cities."`.
4. **ليه لو بحثت عن تاريخ غير بكرة بيطلع `0 results`؟**
   لأن الـ 10 رحلات التجريبية في `data.js` كلها ميعادها بكرة بس.
5. **زرار `View details` بيبعت إيه لصفحة التفاصيل؟**
   بيبعت `id` بتاع الرحلة و `count` (عدد المسافرين) في الرابط: `details.html?id=...&count=...`.
