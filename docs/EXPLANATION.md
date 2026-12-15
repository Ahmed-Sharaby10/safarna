# Understand Safarna with one booking

Safarna helps a traveler find a bus in Egypt and save a practice ticket. The site uses HTML, CSS, Bootstrap and plain JavaScript.

## Read the code in this order

Study one action at a time. Open the HTML page first, find the input or button, then open its JavaScript file.

| Step | Read | Follow these values |
| --- | --- | --- |
| 1 | `contact.js` | Message field, submit event, preview text |
| 2 | `data.js` | One route, tomorrow's departure, fare and capacity |
| 3 | `search.js` | Search values, matching trips, result rows |
| 4 | `account.js` | Email input, matching user, saved profile |
| 5 | `booking.js` | Passenger count, total, available seats, saved booking |
| 6 | `tickets.js` | Traveler's tickets, booking reference, displayed ticket |
| 7 | `storage.js` | Saving lists, reading lists and updating navigation |

The search for a user, trip or ticket uses a `for` loop. Each loop checks records one at a time. When it finds the requested record, `break` stops that loop. In `findTrips`, `continue` skips a departure that fails a search condition and checks the next departure.

`JSON.stringify` turns a list or object into text for browser storage. `JSON.parse` turns the saved text back into a list or object. `query.get("id")` reads the selected trip ID from the page URL.

Near the end of `booking.js`, `navigator.locks` lets browser tabs take turns confirming bookings. The function called `confirm` checks seats again and saves the ticket. `await` waits for the browser to give this tab its turn. Start by following the total calculation, then study this part when the rest of checkout makes sense.

## Try it first

1. Search for Cairo to Alexandria tomorrow with two passengers.
2. Open the EGP 250 departure. The total is EGP 500.
3. Change the count to three. The total becomes EGP 750. Change it back to two.
4. Choose Book now. If asked to sign in, choose Try traveler demo.
5. Choose Confirm demo booking. Refresh the ticket, then reopen it from My bookings.

Changing the passenger number updates the preview. Confirming saves a ticket and reduces available places by the booked count.

## Follow the price in the code

In `pages/booking.html`, HTML provides an input and a place for the total.

```html
<input name="count" type="number" min="1" max="12" required />
<output id="total"></output>
```

In `assets/js/booking.js`, a function multiplies the two numbers.

```js
function calculateTotal(pricePerPerson, passengerCount) {
  return pricePerPerson * passengerCount;
}
```

Calling `calculateTotal(250, 2)` returns `500`. The following line tells the browser to run `updateTotal` whenever the count changes.

```js
input.oninput = updateTotal;
```

That function reads the input, calculates the price, checks available seats and updates the screen. `saveBooking` creates a ticket when the traveler confirms.

## Know the files

| File in `assets/js/` | Job |
| --- | --- |
| `storage.js` | Read saved lists, remember the traveler and update the navigation |
| `data.js` | Define cities and fares, generate departures and format trip summaries |
| `search.js` | Read search fields and display matching bus trips |
| `account.js` | Create or open a local demo profile |
| `booking.js` | Show departure details, update totals and confirm bookings |
| `tickets.js` | Display the current traveler's tickets and booking history |
| `contact.js` | Preview a message from the contact form |

## Questions everyone should answer

| Question | Answer |
| --- | --- |
| What does HTML do? | It creates the forms, links, headings and other page elements. |
| What does CSS do? | It controls colors, sizes, spacing and layout. |
| What does Bootstrap do? | It provides ready-made grid classes and the mobile menu. |
| What does JavaScript do? | It responds to actions, filters trips, calculates totals and saves tickets. |
| Where is the EGP 250 fare? | In the routes array in `data.js`. |
| Where is the selected trip? | Its ID is passed in the URL between pages. |
| Where do bookings stay? | In localStorage for this browser and site address. |
| Where is the active traveler? | In sessionStorage for the current tab. |
| What if only one seat remains and I ask for two? | Checkout displays an error and disables confirmation. |
| What happens to older saved tickets? | `tickets.js` reads their stored trip descriptions in English. |

[Continue to the six-person team guide](tutorial.md).
