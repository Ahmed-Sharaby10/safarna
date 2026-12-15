# ملف مذاكرة العضو 5: الحسابات وتواصل معنا 👤✉️

> **فايلاتك:** `pages/sign-in.html`, `pages/sign-up.html`, `pages/contact.html`, `assets/js/account.js` (49 سطر), `assets/js/contact.js` (26 سطر)
> **الوقت المطلوب عشان تذاكر الملف ده:** 8 دقايق بس! (أقصر وأسهل فايلين JS في المشروع!)

---

## 1. ملخص المشروع في 30 ثانية (عشان متتوهش)
**سفرنا** موقع تجريبي لحجز أتوبيسات في مصر (من غير سيرفر، والتخزين في المتصفح).
**دورك أنت:** أنت مسؤول عن **تسجيل الدخول والحساب الجديد** (وكمان زرار الدخول السريع للتجربة)، وصفحة **تواصل معنا**.

---

## 2. شرح HTML بتاع الـ 3 صفحات 🦴

### أ) `sign-in.html` (`<body id="signin">`) و `sign-up.html` (`<body id="signup">`)
- الصفحتين فيهم فورم بنفس الـ id: `<form class="panel narrow" id="login">` وشغالين **بنفس ملف `account.js`**!
- **`sign-in.html`:** فيها خانة `email` + زرار `Sign in` + زرار `<button id="guest" type="button">Try traveler demo</button>`.
- **`sign-up.html`:** فيها خانة `traveler` (الاسم) + خانة `email` + زرار `Create account`.
- **التحقق الجاهز من HTML (من غير JS):**
  - `required`: مينفعش تسيب الخانة فاضية.
  - `type="email"`: لازم تكتب إيميل صحيح فيه `@`.
  - `pattern=".*\S.*"`: في خانة الاسم، لازم يكون فيه حرف واحد على الأقل مش مسافة (يمنع المسافات الفاضية).
  - `maxlength="60"` أو `100`: حد أقصى لعدد الحروف.

### ب) `contact.html` (`<body id="contact">`)
- فيها `<form class="panel narrow" id="contactForm">` جواه:
  - Name (`traveler`), Email (`email`), Topic (`<select name="topic">`), Message (`<textarea name="message">`).
  - زرار `Preview message` وتحته `<div id="preview" role="status"></div>` بتظهر فيه المعاينة.

---

## 3. شرح `assets/js/account.js` سطر بسطر 🧠 (49 سطر بس!)

### أ) فتح الحساب والرجوع للرحلة `openProfile(user)` (السطور 4-13)
```js
function openProfile(user) {
  sessionStorage.setItem("safarnaUser", JSON.stringify(user));
  const pendingTrip = sessionStorage.getItem("pendingTrip");
  sessionStorage.removeItem("pendingTrip");
  if (pendingTrip) {
    location.href = "booking.html?" + pendingTrip;
  } else {
    location.href = "my-bookings.html";
  }
}
```
1. بتحفظ بيانات المسافر (`name`, `email`) في `sessionStorage` باسم `safarnaUser` (عشان يفضل مسجل طول ما التاب مفتوح).
2. بتشوف: هل المسافر ده كان جاي من صفحة حجز؟ (`pendingTrip`).
   - لو آه ← تمسح `pendingTrip` وترجعه فورًا لـ `booking.html` بنفس الرحلة ونفس عدد المسافرين!
   - لو لأ ← توديه على صفحة `my-bookings.html`.

### ب) لما الفورم يتبعت `login.onsubmit` (السطور 15-43)
```js
login.onsubmit = function (event) {
  event.preventDefault();
  const email = login.elements.email.value.trim().toLowerCase();
  const users = readList("users");
  let matchingUser = null;
  for (const user of users) {
    if (user.email === email) {
      matchingUser = user;
      break;
    }
  }
  ...
```
1. `event.preventDefault()` تمنع الـ reload.
2. بتاخد الإيميل وتنظفه: `.trim()` تشيل المسافات من الأول والآخر، و `.toLowerCase()` تخليه حروف صغيرة عشان `Ali@Test.com` يبقى زي `ali@test.com`.
3. بتجيب كل اليوزرز المحفوظين من `localStorage` عبر `readList("users")` (من `storage.js`).
4. تعمل لوب `for` تدور على يوزر بنفس الإيميل، وأول ما تلاقيه توقف بـ `break`.
5. بعدين تفرّق حسب الصفحة:
   - **لو إحنا في `signup` (حساب جديد):**
     - لو الإيميل موجود قبل كده (`matchingUser`) ← تطلع خطأ `"That email is registered. Sign in below."`.
     - لو جديد ← تعمل أوبجكت `person = { name, email }`، وتحفظه في `localStorage` بـ `addRecord("users", person)`، وتنادي `openProfile(person)`.
   - **لو إحنا في `signin` (تسجيل دخول):**
     - لو لقيناه (`matchingUser`) ← تنادي `openProfile(matchingUser)`.
     - لو ملقيناهوش ← تطلع خطأ `"No profile found here. Sign up or try the traveler demo."`.

### ج) زرار الدخول السريع للتجربة (السطور 45-49)
```js
if (page === "signin") {
  document.getElementById("guest").onclick = function () {
    openProfile({ name: "Nour Ali", email: "demo@travel.example", demo: true });
  };
}
```
- لما تدوس `Try traveler demo`، بتدخلك فورًا بحساب جاهز اسمه `Nour Ali` ومعاه `demo: true` (عشان تذاكره تبقى مفصولة).

---

## 4. شرح `assets/js/contact.js` سطر بسطر 🧠 (26 سطر بس!)

```js
const contact = document.getElementById("contactForm");
const preview = document.getElementById("preview");

contact.oninput = function () {
  preview.textContent = "";
  preview.className = "";
};

contact.onsubmit = function (event) {
  event.preventDefault();
  const fields = contact.elements;
  const message = fields.message.value.trim();
  if (!message) {
    preview.textContent = "Please enter a message.";
    fields.message.focus();
    return;
  }
  preview.className = "success";
  preview.textContent =
    fields.topic.selectedOptions[0].text + "\n" +
    fields.traveler.value + " · " + fields.email.value + "\n\n" +
    message;
};
```
- **`contact.oninput`:** أول ما المستخدم يرجع يعدل أي خانة، بيمسح المعاينة القديمة.
- **`contact.onsubmit`:**
  1. `event.preventDefault()` بتمنع الصفحة تعمل reload.
  2. بتتأكد إن الرسالة مش مسافات فاضية بس (`message.trim()`). لو فاضية تطلع رسالة خطأ وتعمل `focus()` على خانة الرسالة.
  3. لو تمام ← بتدي `#preview` كلاس `"success"` (الخلفية الخضرا) وتعرض الموضوع + الاسم + الإيميل + نص الرسالة باستخدام **`textContent`** (آمن جدًا، مبيشغلش أي HTML).
  4. مفيش إرسال حقيقي عشان مفيش سيرفر — هي معاينة محلية بس.

---

## 5. هتقول إيه في البريزنتيشن؟ (سكريبت جاهز 🎤)

> "أنا مسؤول عن الحسابات وتواصل معنا في `account.js` و `contact.js`.
> صفحتين `sign-in.html` و `sign-up.html` بيشتغلوا بنفس الفايل `account.js`؛ بننظف الإيميل بـ `trim().toLowerCase()` وندور عليه في `localStorage` بـ `for` loop و `break`.
> في Sign up بنمنع تكرار الإيميل، وفي Sign in عندنا زرار `Try traveler demo` بيدخّل المستخدم بحساب تجريبي `Nour Ali`.
> وأحلى حركة في `openProfile`: لو المسافر كان رايح يحجز رحلة ولسه مسجلش، بنقرا `pendingTrip` من `sessionStorage` ونرجعه لصفحة الحجز تاني أوتوماتيك!
> وفي `contact.js` بنمنع الـ reload بـ `event.preventDefault()` ونعرض معاينة آمنة للرسالة بـ `textContent`."

---

## 6. أسئلة ممكن الدكتور يسألهالك وإجاباتها ❓

1. **ليه مفيش باسورد في تسجيل الدخول؟**
   عشان ده مشروع Frontend تجريبي من غير سيرفر أو تشفير، فمبنجمعش باسوردات حقيقية — بنستخدم إيميل تجريبي بس.
2. **ليه عملنا `.trim().toLowerCase()` على الإيميل؟**
   عشان نشيل المسافات الزيادة ونوحد الحروف الصغيرة، فـ `Ahmed@Mail.com` و `ahmed@mail.com` يتعرفوا كإنهم نفس الإيميل.
3. **إيه اللي بيحصل لو حاولت أسجل بإيميل متسجل قبل كده؟**
   في `signup`، اللوب بيلاقي `matchingUser` فبيطلع رسالة `"That email is registered. Sign in below."` ومبيحفظوش تاني.
4. **ليه فورم Contact us بيعرض معاينة من غير ما يعمل Refresh؟**
   بسبب `event.preventDefault()` اللي بتوقف السلوك الافتراضي للفورم، وبعدين الجافاسكريبت بتعرض النص في `#preview`.
5. **ليه استخدمنا `textContent` بدل `innerHTML` في معاينة الرسالة؟**
   عشان لو حد كتب كود HTML أو `<script>` في الرسالة، يظهر كنص عادي وميتنفذش.
