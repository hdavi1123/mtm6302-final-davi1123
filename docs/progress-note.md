# Milestone 3 Progress Note – Curious Cat Café

## Completed interface work
- `index.html` with every planned section: date and time picker (F1), floorplan with 8 seat buttons (F2), booking dialog with labelled Name, Phone and Email fields (F3), My reservations list (F4), reservation details dialog with a Cancel button (F5), an optional Clear all button, a Meet the cats panel and a footer.
- All actions use real `<button>` elements. Every input has a `<label for>`. The logo SVG has alternative text. A skip link jumps to the booking area.
- Responsive CSS: one column on phones, two columns from 800px wide (dates and reservations on the left, floorplan and cat panel on the right). No horizontal scrolling at 390px or 1280px.
- Visible focus outline (3px clay colour) on every control. Booked dates, times and seats are greyed, crossed out and labelled "Booked" or "Closed", so colour isn't the only signal.
- States prepared in the markup and styled: initial, empty date, empty reservations, success, cancelled, cleared, and form errors. They're hidden by default so they don't all appear at once. Screenshots are in `docs/screenshots/`, and the steps to view them are below.
- `js/main.js` is linked just before `</body>` and contains detailed planned steps for every behaviour, written as comments.

## Implemented interactions
None yet. The buttons don't do anything at this milestone. All behaviour is planned in `js/main.js`.

## Changes from the plan
- Instructor decision (Nov 26): bookings are limited to 7 days ahead, and each reservation is a single 1-hour block. The booking form has no length-of-stay dropdown. The Milestone 2 plan PDF in `docs/` was updated to match.
- Seats were given friendly names (Window Armchair A, Cozy Nook, Cat Tree Bench, etc.) and shapes (round tables, rounded couch) to make the floorplan easier to read.
- On wide screens the floorplan uses 4 columns instead of 2 to fit the wider area.
- The phone "one step at a time" behaviour will be handled by JavaScript using the `.is-hidden-on-phone` class. For now, both steps stack in one column.

## How to view the hidden states
Open the site, press F12, go to the Console tab, and paste one line:
- Initial: `document.querySelector('#time-list').hidden = true; document.querySelector('#time-initial').hidden = false;`
- Empty date: `document.querySelector('#time-list').hidden = true; document.querySelector('#time-empty').hidden = false;`
- Empty reservations: `document.querySelector('#reservation-list').hidden = true; document.querySelector('#res-empty').hidden = false; document.querySelector('#res-count').textContent = '(0)';`
- Success: `document.querySelector('#status-success').hidden = false;`
- Booking form: `document.querySelector('#booking-dialog').showModal();`
- Form errors: `document.querySelector('#booking-dialog').showModal(); document.querySelectorAll('.field-error').forEach(e => e.hidden = false); document.querySelectorAll('.field input').forEach(i => i.setAttribute('aria-invalid','true'));`
- Details popup: `document.querySelector('#details-dialog').showModal();`

## Remaining JavaScript tasks (build order)
1. Data settings, sample bookings and `isSeatFree()`
2. F1: build dates and times from data, disable closed, past and full ones, update the banner
3. F2: disable booked seats and open the booking dialog
4. F3: validation, create the 1-hour reservation, confirmation
5. Local Storage save and load
6. F4: reservation list, empty state, details dialog
7. F5: cancel
8. Optional: Clear all
9. Run all Section 7 tests, fix bugs, update the README and republish

## Known issues and checks performed
- Checked at 390px and 1280px wide: no horizontal scrolling, text is readable.
- Keyboard: every control can be reached with Tab and shows a visible focus outline.
- Console: no JavaScript errors (the file only contains comments).
- Known issue: the dates shown are fixed examples (Dec 1–7) until JavaScript builds them from today's date.
- Published site checked on [phone / desktop] on [date]: [styles, fonts and script load correctly].

