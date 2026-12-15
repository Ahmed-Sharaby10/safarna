# Safarna | سفرنا

[ابدأوا هنا بالمصري لو أنتم فريق من ٦](EXPLANATION-AR.md)

New to the code? [Follow one booking in five minutes](EXPLANATION.md).

Safarna is a bilingual, frontend-only course project for booking intercity bus trips and organized tours in Egypt. Travelers can compare departures, see the total in Egyptian pounds (EGP), and save a demo ticket. An admin can publish a new departure and see it appear in the same browser.

## Run and study the website

Open a terminal in the project folder and run `python -m http.server 8173 --bind 127.0.0.1`. Open [Safarna](http://127.0.0.1:8173/) in a browser. Use the same address and browser for the entire demo so all pages share the saved data. Press Ctrl+C in the terminal to stop the server.

Choose **Sign in** and then **Try admin demo** to add departures. Sign out and select **Try traveler demo** to practice booking. You can also sign up with a sample email and sign in with it later.

### Study in six short sessions

| Start here | Follow the code | Try this in class |
| --- | --- | --- |
| Home | Find the search form in `index.html`. Follow the Bootstrap grid classes and the mobile rules in `assets/css/styles.css`. | Resize the window and explain why four route cards become two per row. |
| Browsing | Read the routes array in `data.js` and the loop in `findTrips()` in `search.js`. | Change the sample Alexandria fare and check the card and search results. |
| Profiles and contact | Follow `login.onsubmit` in `account.js` and `contact.onsubmit` in `contact.js`. | Explain why submitting the contact form shows a preview without reloading. |
| Booking | Open `booking.js`. Trace `calculateTotal()`, `updateTotal()` and `saveBooking()`. | Change the count. Explain when a booking is added to storage. |
| Admin | Read `changeType()` and `saveDeparture()` in `admin.js`. | Switch from bus to tour. Explain why hidden bus inputs are also disabled. |
| Languages and storage | Look at `translate()` in `language.js` and `readList()` in `storage.js`. | Switch languages mid-search. Explain which data stays when the tab closes. |

All the JavaScript files above are in `assets/js`. The files in `assets/vendor` are ready-made libraries and fonts. Focus on the code in the HTML, CSS and JS folders for your presentation.

## Project decisions

| Area | Direction |
| --- | --- |
| Audience | People traveling within Egypt |
| Services | Intercity transportation and organized tours |
| Languages | English and Arabic, including right-to-left layouts |
| Visual style | Colorful, Swvl-inspired design with original Safarna branding |
| Tools | HTML5, CSS, Bootstrap 5, Bootstrap Icons, and beginner-friendly vanilla JavaScript |
| Data | Sample departures and browser storage for the demo |

## First version

The proposed starting scope is one-way bus trips and tours with fixed departure dates. Both use the same booking form. Travelers choose how many places to reserve. Individual seat selection can come later.

### Traveler journey

1. Choose **Bus trips** or **Tours** on the homepage. Browse freely before signing in.
2. Search for a route or explore a destination. Compare prices per person, times, and availability.
3. Open the details, check the meeting point and total, then choose **Book now**.
4. If needed, sign in or create a demo profile. Return to the selected departure with the passenger count intact.
5. Review the booking, confirm once, and get a reference number. Reopen the ticket from **My bookings**.

### Pages and navigation

| Page | File | Main content and actions |
| --- | --- | --- |
| Home | `index.html` | Search, popular routes, featured tours, three steps explaining booking, FAQ, and contact link |
| Bus trips | `pages/trips.html` | Edit the route, date, and passenger count. Compare departure and arrival times, pickup points, available places, and fares |
| Tours | `pages/tours.html` | Browse destination photos, dates, duration, inclusions, and prices. Filter by destination and date |
| Details | `pages/details.html` | Show the selected departure, meeting point, capacity, and price. Include the itinerary and package inclusions for tours |
| Sign in | `pages/sign-in.html` | Open a local demo profile or enter the admin demo. Link to Sign up |
| Sign up | `pages/sign-up.html` | Create a demo traveler profile with a name and sample email. Link back to Sign in |
| Booking | `pages/booking.html` | Review traveler details, passenger count, unit price, and total before confirming |
| Confirmation | `pages/confirmation.html` | Show a demo ticket with reference, route or tour, date, time, meeting point, places, and total |
| My bookings | `pages/my-bookings.html` | Show the current profile's upcoming and past bookings, plus a link to each ticket |
| Contact us | `pages/contact.html` | Validate name, email, topic, and message. Explain that the demo only previews the message |
| Admin | `pages/admin.html` | List departures, add a bus trip or tour, and review local bookings and remaining capacity |

The header includes Home, Bus trips, Tours, Contact us, a language switch, Sign in, and Sign up. After sign-in, show My bookings and Sign out for travelers. Show Dashboard for the demo admin. Keep the language switch visible on mobile.

### Admin journey

1. Choose **Try admin demo** on the sign-in page and select **Add departure**.
2. Choose bus or tour, origin, destination, departure date and time, meeting point, EGP price per person, and capacity.
3. For buses, add the arrival date and time. For tours, enter the title, duration, itinerary, inclusions, and choose a destination photo. Provide English and Arabic versions of custom text such as meeting points and tour descriptions.
4. Check that the departure is in the future, cities differ, arrival follows departure, price is positive, and capacity is a positive whole number.
5. Save and open the public listing. A traveler using the same browser can now find and book it.

## Design direction

### Homepage

Lead with a large Egyptian travel photo, the Safarna wordmark, and one short question, **Where to next?** / **رايح فين؟**. Keep the search form visible near the top on phones.

| Search mode | Fields | Main button |
| --- | --- | --- |
| Bus trips | From, To, departure date, passengers | Search trips |
| Tours | Destination, optional date, travelers | Explore tours |

Below search, show quick routes such as Cairo to Alexandria and Cairo to Hurghada. Use larger photo cards for experiences such as a Fayoum day trip or a weekend in Dahab. Clicking a route fills in the search. Clicking a tour opens its details.

### Proposed visual system

| Element | Choice |
| --- | --- |
| Main actions | Coral red `#C92A46` with white labels |
| Headings and body | Deep navy `#14213D` |
| Accents | Sun yellow `#FFD166` and mint `#73E2C4` with navy text |
| Surfaces | White cards on a warm cream `#FFF8EF` background |
| Type | DM Sans for English and Cairo for Arabic |
| Layout | Bootstrap grid, rounded forms, clear price hierarchy, and consistent photo crops |

Use a single column on phones and a wider comparison layout on desktop. Keep labels visible above fields. Give buttons comfortable touch targets and keyboard focus styles. Pair colors with words such as **Sold out**. When a search returns nothing, keep the entered values and offer a date change or filter reset.

### English and Arabic

- Start in English on the first visit. Offer **العربية** or **English** on every page and remember the selection.
- Switch the document language, reading direction, and Bootstrap stylesheet together. Use CSS logical properties for spacing and mirror directional arrows.
- Keep the same page, selected departure, and form values when switching languages. Translate navigation, listing details, validation messages, empty states, tickets, and admin forms.
- Store stable city IDs such as `cairo` and display the matching name, Cairo or القاهرة. Format dates and EGP amounts with the browser's built-in `Intl` tools. Treat departure times as Egypt local time.

## Frontend implementation

### How we'll keep the code easy to study

Build one feature at a time. Start with the homepage search form. Make it readable on a phone, then connect the search button to a list of sample trips.

- **HTML** — Write the page structure directly in each HTML file. Use familiar elements such as `nav`, `main`, `form`, and `footer`. Give each input a visible label and a clear name.
- **Bootstrap and CSS** — Use Bootstrap for the grid, spacing, buttons, and forms. Group custom styles in one stylesheet under headings such as Colors, Navigation, Search, and Trip cards.
- **JavaScript** — Use plain arrays, objects, loops, and `if` statements. Give each function one job and a name that describes it, such as `findTrips`, `calculateTotal`, or `saveBooking`.
- **Comments** — Add short comments where a decision needs explanation, such as why availability is checked again when the traveler confirms.
- **Study routine** — After each phase, explain which files changed, what the traveler does, and how the page responds. Try one small change and predict the result before testing it.

### Project folders

Start with `index.html`. Links from the homepage use `pages/` to reach the other pages. Inside `pages/`, use `../` to go up one level to the homepage or the shared assets.

```text
index.html           Homepage
pages/               The other ten HTML pages
docs/                Project plan, study guide, product and design notes
sections/            Course slides and PDFs
assets/
  vendor/            Bootstrap, icons, fonts and licenses
  css/
    styles.css       Shared colors, typography, layout, and responsive rules
  images/            Egyptian destination photos and branding
  js/
    data.js          Sample cities, bus trips, and tours
    storage.js       Read and save local demo data
    language.js      Translations, formatting, and direction
    search.js        Search form, filters, and result cards
    account.js       Demo profiles and current role
    booking.js       Departure details, totals, confirmation, and tickets
    admin.js         Add departures and display bookings
    contact.js       Validate and preview a message
```

### How the demo works

- Use one departure record per scheduled trip or tour. Give each a unique ID. Pass the ID between listing, details, and booking pages so refreshing keeps the selection.
- Generate the next two weeks of sample dates on each visit. Use the same ID for a route on a given day. Store admin departures separately and keep a copy of each booked trip with the ticket.
- Keep departures, profiles, bookings, and language preference in `localStorage`. Use `sessionStorage` for the active demo profile and unfinished booking.
- Calculate remaining places from capacity minus booked places. Recheck availability before saving. Prevent duplicate submissions and load the saved ticket by reference when refreshing confirmation.
- Simulate account access with local profiles and a clearly labeled admin option. Use fictional details and avoid collecting passwords or payment information. Anyone using the browser can access the demo data. Clearing site data resets it.
- A confirmation creates a local sample reservation. The site has no live ticketing, payments, email delivery, secure authentication, or cross-device synchronization.

## Build order

| Phase | Work | Completion check |
| --- | --- | --- |
| 1. Home and branding | Build the header, search modes, featured content, footer, and language switch | Home works at phone and desktop widths in both directions |
| 2. Browse | Add sample departures, filters, cards, and details | Search finds a bus and a tour. An empty search offers a way back |
| 3. Accounts and contact | Connect Sign in, Sign up, profile selection, and Contact us | A traveler returns to the chosen departure after sign-in. Invalid fields show helpful feedback |
| 4. Booking | Add totals, availability checks, tickets, and My bookings | A confirmed reservation survives a refresh and reduces available places exactly once |
| 5. Admin | Add the dashboard and bilingual departure form | A newly added trip appears in search and can be booked in either language |
| 6. Review | Test the full journey on mobile and desktop, then check relative links and images on a static server | Both languages work by keyboard and touch, with readable prices and no horizontal overflow |

## How to explain a booking in class

Follow one action from the form to the ticket. A traveler chooses two places on a bus that costs EGP 250 per person.

1. **Where does the number come from?** The passenger field in `pages/booking.html` gives us a value. JavaScript converts the value to a number.
2. **How does the total change?** When the traveler changes the passenger count, `booking.js` calls this function and displays its result.

   ```js
   function calculateTotal(pricePerPerson, passengerCount) {
     return pricePerPerson * passengerCount;
   }
   ```

   Calling `calculateTotal(250, 2)` returns `500`. Changing the count to three updates the total to EGP 750.

3. **When is a place reserved?** Changing the count only updates the preview. When the traveler confirms, the page checks the available places again and saves one booking through `storage.js`.
4. **Why does the ticket survive a refresh?** The confirmation page uses the booking reference to read the saved record from `localStorage`. Reading an existing booking keeps the seat count correct.

**Practice question:** If only one place remains and the traveler requests two, what should happen? The form should explain that one place is available, let the traveler change the count, and wait for a valid confirmation before saving.

## Course demonstration

1. Add a Cairo to Alexandria bus for tomorrow with three places at EGP 250 each. These are sample fares.
2. Switch to a traveler profile, find the bus, and switch to Arabic. Confirm the selected departure is still visible.
3. Book two places for EGP 500. Refresh the ticket, then find it again under My bookings.
4. Check that one place remains and that booking two more is blocked. Book the last place and verify the sold-out label.
5. Open a Fayoum tour, check its itinerary and inclusions, and complete a tour booking.

Once these journeys work, optional extensions include a visual bus seat map, saved favorites, and admin editing or cancellation of departures.
