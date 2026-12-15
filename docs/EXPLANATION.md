# Understand Safarna with one booking

Safarna helps a traveler find a bus in Egypt and save a practice ticket. The site uses HTML, CSS, Bootstrap and plain JavaScript.

## Your first 30 minutes

Use Live Server or localhost. Start with these four small exercises, then follow the file guide below. Each exercise ends with a question to answer without looking at the code.

### 1. Recognize the page parts · 5 minutes

Open `pages/booking.html`. Search for `name="count"`, `id="total"` and `Confirm demo booking`. These are the passenger input, the displayed total and the confirm button.

Open `assets/css/styles.css` and search for `.action`. It controls the main button's appearance. Bootstrap's `container` class gives the page its centered layout, with custom sizes in the shared stylesheet.

**Check yourself** Which file would you open to change the button's color? Which file contains its words?

### 2. Calculate a total · 5 minutes

Open `assets/js/booking.js` and read only `calculateTotal` at the top. Work out `calculateTotal(250, 2)` and `calculateTotal(250, 3)` on paper. Find `input.oninput = updateTotal` and read it as “when the passenger input changes, run updateTotal.”

Try changing the passenger count on a trip's details page. Predict the total before typing.

**Check yourself** Where does the function get its two numbers? What does `return` give back?

### 3. Find one trip · 10 minutes

Open `assets/js/data.js` and read just the first item in `routes`. Identify its origin, destination, fare and travel hours. Then open `findTrips` in `assets/js/search.js` and follow one Cairo to Alexandria search for tomorrow.

In each loop, ask whether the current trip matches the chosen cities and date. `continue` moves to the next trip. `matches.push(trip)` adds a matching trip to the results.

**Check yourself** Why does choosing a different date return zero results? Where would you change the EGP 250 fare?

### 4. Save and reopen a ticket · 10 minutes

Complete one booking for two passengers. In `booking.js`, find the call `saveBooking(trip, count)`. Follow it to `addRecord("bookings", ticket)`, then open `addRecord` in `storage.js`. Finally, open `showTicket` in `tickets.js` to see how the saved ticket is displayed again.

**Check yourself** Does changing the passenger count save a ticket? What action saves it? Why is the ticket still there after refreshing?

### Check your answers

1. The button's color is in `styles.css`. Its words are in the HTML page.
2. `updateTotal` takes the fare from the selected trip and the count from the input. `return` gives their product back to the caller.
3. All ten sample trips leave tomorrow. The fare is a value in `routes` in `data.js`.
4. Confirming the booking saves it. The count field updates the preview. Refreshing reads the saved ticket from localStorage using its reference.

For your team's rehearsal, each person explains one exercise or feature to a teammate, who then repeats the explanation. Point to the input, the event, the function and the result on screen. Use the six roles in [the team guide](tutorial.md).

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

Near the end of `booking.js`, `form.onsubmit` handles the confirm button. It stops the form's usual submission, checks the latest availability and saves the ticket. The `bookingSaved` flag remembers whether this form has already saved a booking and prevents a second save.

In `tickets.js`, `filter` checks each saved booking. Returning `true` keeps that booking in the results. The conditions select this traveler's bus tickets. The following loop reads the English meeting point from older saved tickets.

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
