# Safarna team guide

Each of the six members owns a working feature and learns how it connects to the rest of the website. Write your names beside the roles below. The tasks are exercises to complete yourselves on the existing code.

## Six clear roles

| Member | Feature | Files | Small contribution to make and explain |
| --- | --- | --- | --- |
| 1 | Home and design | `index.html`, `assets/css/styles.css` | Add an FAQ about the 1 to 12 passenger limit using details and summary. Test it on a phone-sized screen. |
| 2 | Bus search | `pages/trips.html`, `assets/js/search.js` | Add the group total below the unit fare in `busRow`, using `price(trip.fare * count)`. Search for two and three passengers to check it. |
| 3 | Routes and schedules | `assets/js/data.js` | Change the Alexandria fare from 250 to 300. Check the homepage card, search result and booking total, then restore 250 for the demonstration. Explain how one loop creates the 10 departures for tomorrow. |
| 4 | Accounts and contact | `pages/sign-in.html`, `pages/sign-up.html`, `pages/contact.html`, `assets/js/account.js`, `assets/js/contact.js` | Add a live character count below the message field. Try signing up twice with the same sample email and explain the error. |
| 5 | Details and booking | `pages/details.html`, `pages/booking.html`, `assets/js/booking.js` | Add the unit fare times passenger count beside the total. Check two passengers at EGP 250 give EGP 500. |
| 6 | Tickets and storage | `pages/confirmation.html`, `pages/my-bookings.html`, `assets/js/tickets.js`, `assets/js/storage.js` | Show the number of this traveler's tickets beside their name. Use `myTickets().length`, then check it increases after a confirmed booking. |

Keep changes to the named function when members share a file. Each member shows their code change, a screenshot and the steps they used to check it.

## What every member learns

Read [the booking explanation](EXPLANATION.md). Everyone should be able to trace these steps.

1. The traveler fills the search form in HTML.
2. Submitting opens a results page with the selections in the URL.
3. `findTrips` loops over departures and keeps matching journeys.
4. The details page reads the trip ID and displays its summary.
5. `updateTotal` multiplies fare by passenger count and checks available places.
6. If sign-in is needed, `pendingTrip` remembers the checkout selection.
7. Confirmation saves a booking in localStorage.
8. `tickets.js` reads the saved ticket reference and displays it.

## A simple demonstration

Use the same site address and browser for the whole demonstration.

- Member 1 opens the homepage and shows the mobile menu and responsive cards.
- Member 2 searches Cairo to Alexandria tomorrow for two passengers.
- Member 3 opens `data.js`, shows the Alexandria fare and duration in `routes`, then opens the bus details to explain the departure and arrival times.
- Member 4 signs in with Try traveler demo when checkout asks for a profile.
- Member 5 changes the count, explains EGP 250 times two and confirms the booking.
- Member 6 refreshes the ticket, reopens it from My bookings and explains browser storage.

## Practice together

Spend 15 minutes on one rehearsal.

1. For six minutes, each member takes one minute to show their feature and contribution.
2. For five minutes, work in pairs. Each minute, each person uses 30 seconds to explain a different teammate's feature. Cover all five other features.
3. For four minutes, ask each other the questions in the booking explanation without reading the answers.

Everyone should know where the data comes from, how the total changes, when a booking is saved and why the ticket survives a refresh.

## Checking availability

On a fresh sample bus with 32 places, book 12, then 12. There should be 8 left. Requesting 9 should disable the booking button. Confirming the remaining 8 should show Sold out when you reopen the same departure. Every confirmed booking stays in your browser and affects the next check.

For a quicker exercise, temporarily change the bus capacity in `getTrips` to 3 before making any bookings on that departure. Book two and try requesting two more. Restore the capacity to 32 after the exercise.
