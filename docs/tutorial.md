# Safarna team guide

Each of the six members owns a working feature and learns how it connects to the rest of the website. Write your names beside the roles below. The tasks are exercises to complete yourselves on the existing code.

## Six clear roles

| Member | Feature | Files | Small contribution to make and explain |
| --- | --- | --- | --- |
| 1 | Home and design | `index.html`, `assets/css/styles.css`, Bootstrap classes | Add an FAQ about the 1 to 12 passenger limit using details and summary. Show the responsive grid and mobile menu. |
| 2 | Data and departures | `assets/js/data.js` | Change the Alexandria fare from 250 to 300. Check the homepage, search result and total, then restore 250. Explain how one loop creates ten departures. |
| 3 | Search and results | `pages/trips.html`, `assets/js/search.js` | Add the group total below the unit fare in `busRow`, using `price(trip.fare * count)`. Test two and three passengers. |
| 4 | Details and booking | `pages/details.html`, `pages/booking.html`, `assets/js/booking.js` | Show the unit fare times passenger count beside the total. Explain the availability check and the `bookingSaved` flag. |
| 5 | Accounts and contact | `pages/sign-in.html`, `pages/sign-up.html`, `pages/contact.html`, `assets/js/account.js`, `assets/js/contact.js` | Add a live character count below the message field. Show duplicate-email validation and the return to checkout after sign-in. |
| 6 | Tickets and storage | `pages/confirmation.html`, `pages/my-bookings.html`, `assets/js/tickets.js`, `assets/js/storage.js` | Show this traveler's ticket count with `myTickets().length`. Explain `filter`, browser storage and reopening a ticket. |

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
- Member 2 opens `data.js` and explains one route's fare, duration and tomorrow's departure date.
- Member 3 searches Cairo to Alexandria tomorrow for two passengers and opens the details.
- Member 4 changes the count, explains EGP 250 times two and chooses Book now.
- Member 5 signs in with Try traveler demo so the selected checkout reopens.
- Member 4 confirms the booking. Member 6 refreshes the ticket, opens it from My bookings and explains browser storage.

Use Live Server or the localhost command in [the project plan](PLAN.md). Browser storage is associated with the site address, so use the same browser, host and port throughout the demonstration. All ten sample trips leave tomorrow in Egypt. Searching another date returns zero matching departures.

## Practice together

Spend 15 minutes on one rehearsal.

1. For six minutes, each member takes one minute to show their feature and contribution.
2. For five minutes, work in pairs. Each minute, each person uses 30 seconds to explain a different teammate's feature. Cover all five other features.
3. For four minutes, ask each other the questions in the booking explanation without reading the answers.

Everyone should know where the data comes from, how the total changes, when a booking is saved and why the ticket survives a refresh.

## Checking availability

On a fresh sample bus with 32 places, book 12, then 12. There should be 8 left. Requesting 9 should disable the booking button. Confirming the remaining 8 should show Sold out when you reopen the same departure. Every confirmed booking stays in your browser and affects the next check.

For a quicker exercise, temporarily change the bus capacity in `getTrips` to 3 before making any bookings on that departure. Book two and try requesting two more. Restore the capacity to 32 after the exercise.
