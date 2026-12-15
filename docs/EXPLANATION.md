# Safarna in five minutes

[شرح بالمصري ومهمة لكل واحد في الفريق](EXPLANATION-AR.md)

Safarna lets you choose a bus or tour in Egypt, check the price and save a practice ticket in your browser.

## Try one booking

1. On the homepage, choose **Cairo → Alexandria**, tomorrow and **2 passengers**. Click **Search trips**.
2. Find the **EGP 250** bus and click **View details**. The total is **EGP 500**.
3. Change the passenger count to **3**. The total becomes **EGP 750**. Change it back to **2**.
4. Click **Book now**. If asked to sign in, choose **Try traveler demo**.
5. Click **Confirm demo booking**. Refresh the ticket, then open **My bookings** to find it again.

## How did the price change?

**HTML gives you a place to type.** Find these two lines in [booking.html](../pages/booking.html).

```html
<input name="count" type="number" min="1" max="12" required />
<output id="total"></output>
```

The first line lets you enter a number from 1 to 12. The second gives JavaScript a place to display the answer.

**JavaScript does the math.** This is the first function in [booking.js](../assets/js/booking.js).

```js
function calculateTotal(pricePerPerson, passengerCount) {
  return pricePerPerson * passengerCount;
}
```

| Code | Meaning in this booking |
| --- | --- |
| `pricePerPerson` | One ticket costs EGP 250. |
| `passengerCount` | Two people are traveling. |
| `*` | Multiply 250 by 2. |
| `return` | Give the answer, 500, back to the code that asked for it. |

**How does JavaScript know when to do the math?** Search for this line in the same file.

```js
input.oninput = updateTotal;
```

Read it aloud as “Whenever the passenger count changes, run `updateTotal`.” That function reads the new number, calls `calculateTotal` and displays the price. It also checks how many seats are left.

**When do the seats get reserved?** Only when you confirm. If a bus has 32 free seats, typing 2 changes the price. Confirming the booking leaves 30 free seats.

## Where is the rest of the code?

| Question | Where to look |
| --- | --- |
| Where is the search form? | [index.html](../index.html) contains the fields and search button. |
| What makes the button red? | In [styles.css](../assets/css/styles.css), `.action` uses the color called `--coral`. |
| How do four route cards become two per row on a phone? | Bootstrap divides a row into 12 parts. In [search.js](../assets/js/search.js), `col-6` uses 6 parts per card. On large screens, `col-lg-3` uses 3. |
| Where does EGP 250 come from? | In [data.js](../assets/js/data.js), search for `fare: 250`. |
| How does search work? | In [search.js](../assets/js/search.js), `findTrips()` checks each departure and keeps the ones that match. |
| How does Arabic work? | [language.js](../assets/js/language.js) reads Arabic labels from `data-ar` and sets the page direction to right-to-left. |
| How does the admin add a trip? | [admin.js](../assets/js/admin.js) checks the form and saves the departure. The next search includes it. |

## Questions you might get in class

**Why does my ticket survive a refresh?** [storage.js](../assets/js/storage.js) saves bookings in `localStorage`. The same browser can read them again when you reopen the site at the same address.

**Why do I need to sign in again after closing the tab?** [account.js](../assets/js/account.js) keeps the active profile in `sessionStorage`. That lasts for the current tab.

**What if I ask for three seats and only two are left?** The page asks me to lower the passenger count and disables the booking button.

**Can I buy a real ticket?** This is a frontend course demo. It saves sample bookings on this device. A live service would need a server to share availability and manage real accounts.

## A short explanation to say in class

“I built Safarna to practice booking a trip in Egypt. HTML creates the form, CSS styles it, and Bootstrap helps it fit different screens. When I change the passenger count, JavaScript updates the price. When I confirm, it saves a demo ticket in my browser.”

**بالمصري**

«سفرنا موقع تجريبي لحجز رحلات في مصر. استخدمت HTML عشان أعمل الفورم، وCSS عشان أظبط شكله، وBootstrap عشان يشتغل كويس على الموبايل والكمبيوتر. لو التذكرة بـ٢٥٠ جنيه واخترت مسافرين، JavaScript بتحسب الإجمالي وبتعرض ٥٠٠ جنيه. لما بأكد الحجز، التذكرة بتتحفظ في المتصفح.»
