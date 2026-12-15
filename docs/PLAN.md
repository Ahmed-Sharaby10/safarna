# Safarna project plan

Safarna is an English frontend course project for bus trips in Egypt. Prices use Egyptian pounds (EGP). Travelers can search, review a departure, sign in with a demo profile and save a practice ticket in their browser.

## Run the project

Open a terminal in the project folder and run the following command.

```powershell
python -m http.server 8173 --bind 127.0.0.1
```

Open [Safarna](http://127.0.0.1:8173/). Use the same browser and address throughout your demonstration. Press Ctrl+C in the terminal to stop it.

## Pages

| Page | File | Purpose |
| --- | --- | --- |
| Home | `index.html` | Search, popular routes and FAQs |
| Bus trips | `pages/trips.html` | Filter bus departures |
| Details | `pages/details.html` | Review the journey and passenger total |
| Sign in | `pages/sign-in.html` | Open a saved profile or try the traveler demo |
| Sign up | `pages/sign-up.html` | Save a sample name and email |
| Booking | `pages/booking.html` | Review and confirm a practice booking |
| Confirmation | `pages/confirmation.html` | Display the saved ticket |
| My bookings | `pages/my-bookings.html` | Reopen your tickets |
| Contact us | `pages/contact.html` | Preview a sample message |

## Folder guide

```text
index.html
pages/              The other eight pages
assets/css/         One shared stylesheet
assets/js/          Small files grouped by feature
assets/images/      Destination photos and logo
assets/vendor/      Bootstrap, icons and DM Sans
sections/           Course materials
docs/               Plan and study guides
```

## Booking flow

1. Search bus trips by origin, destination and date.
2. Open a departure and choose 1 to 12 passengers, depending on availability.
3. Sign in or create a demo profile. Your selected trip is carried into checkout.
4. Confirm the booking and read the ticket reference.
5. Open My bookings to find the ticket again.

## Implementation

HTML provides forms and page structure. Bootstrap provides the grid, spacing and mobile menu. The shared CSS provides the colorful design and responsive layouts. Plain JavaScript connects forms, filters sample data and calculates totals.

`data.js` contains 10 sample bus departures scheduled for tomorrow in Egypt. Eight leave Cairo and two return to Cairo. One loop creates the trip records. Prices, capacities, cities and journey durations are edited directly in this file. The results page displays all matching trips together.

`storage.js` reads and saves lists in localStorage. Profiles and bookings stay in the same browser. The active traveler and pending booking use sessionStorage. Contact us displays a local message preview. Accounts use sample names and emails, and tickets are practice reservations.

Availability equals trip capacity minus booked passengers. Checkout checks it again before saving. On browsers that support Web Locks, confirmations from tabs sharing this site run one at a time.

## Team study

Start with [the booking explanation](EXPLANATION.md), then use [the six-person team guide](tutorial.md) for responsibilities, small exercises and presentation practice.
