/* Curious Cat Café – Seat Reservations
   main.js — MILESTONE 3: planned steps only

   STATUS: No interactions are implemented yet. Everything below is a
   plan written as comments so the page loads without errors.
   Sections follow the Milestone 2 architecture plan (Section 5). */


/* 1. SETTINGS AND DATA (variables and objects) [PLANNED] */

// const STORAGE_KEY = "curiousCatCafe.reservations";
//
// const CAFE = {
//   openHour: 10,      // first booking starts 10:00
//   closeHour: 20,     // café closes 20:00, so the last booking starts 19:00
//   closedDay: 1,      // Monday (Date.getDay() value)
//   daysAhead: 7       // instructor decision: book up to 7 days ahead
// };
//
// const SEATS = [
//   { id: "window-a", name: "Window Armchair A", type: "armchair" },
//   { id: "window-b", name: "Window Armchair B", type: "armchair" },
//   { id: "couch-1",  name: "Big Comfy Couch",   type: "couch" },
//   { id: "nook",     name: "Cozy Nook",         type: "nook" },
//   { id: "table-1",  name: "Table 1",           type: "table" },
//   { id: "table-2",  name: "Table 2",           type: "table" },
//   { id: "cat-tree", name: "Cat Tree Bench",    type: "bench" },
//   { id: "fireside", name: "Fireside Armchair", type: "armchair" }
// ];
//
// Application state (kept separate from DOM references):
// let $reservations = [];          // user's bookings, saved in Local Storage
// let $sampleBookings = [];        // simulated "other customer" bookings, not saved
// let $selectedDate = null;        // "YYYY-MM-DD"
// let $selectedHour = null;        // number, e.g. 14
// let $selectedSeatId = null;      // e.g. "nook"
// let $activeReservationId = null; // reservation open in the details dialog
//
// One reservation object (every booking is exactly 1 hour):
// {
//   id: "r-1764694800000",   // "r-" + Date.now() — stable unique ID
//   seatId: "couch-1",
//   date: "2026-12-02",
//   startHour: 14,
//   name: "Sam Lee",
//   phone: "613-555-0142",
//   email: "sam@example.com"
// }


/* 2. DOM REFERENCES [PLANNED] */

// const $dateList        = document.querySelector("#date-list");
// const $timeList        = document.querySelector("#time-list");
// const $timeInitial     = document.querySelector("#time-initial");
// const $timeEmpty       = document.querySelector("#time-empty");
// const $stepDate        = document.querySelector("#step-date");
// const $stepSeat        = document.querySelector("#step-seat");
// const $backBtn         = document.querySelector("#back-btn");
// const $viewingBanner   = document.querySelector("#viewing-banner");
// const $floorplan       = document.querySelector("#floorplan");
// const $status          = document.querySelector("#status");
// const $reservationList = document.querySelector("#reservation-list");
// const $resCount        = document.querySelector("#res-count");
// const $resEmpty        = document.querySelector("#res-empty");
// const $clearBtn        = document.querySelector("#clear-btn");
// const $bookingDialog   = document.querySelector("#booking-dialog");
// const $bookingForm     = document.querySelector("#booking-form");
// const $bookingTitle    = document.querySelector("#booking-title");
// const $bookingWhen     = document.querySelector("#booking-when");
// const $detailsDialog   = document.querySelector("#details-dialog");
// const $cancelBtn       = document.querySelector("#cancel-btn");


/*  3. STORAGE FUNCTIONS [PLANNED] */

// loadReservations() — returns an array
// 1. Read localStorage.getItem(STORAGE_KEY).
// 2. If nothing is saved, return [].
// 3. Try JSON.parse on the saved text. If parsing fails (broken data), return [].
// 4. If the result is not an array, return [].
// 5. Remove reservations whose date is before today (past bookings).
// 6. Return the remaining array.

// saveReservations() — no return value
// 1. Convert $reservations to JSON with JSON.stringify.
// 2. Write it with localStorage.setItem(STORAGE_KEY, json).


/* 4. LOGIC / HELPER FUNCTIONS [PLANNED] */

// makeSampleBookings() — returns an array (called once at startup)
// 1. For each of the next 7 days, add 2–3 fixed bookings
//    (e.g. Big Comfy Couch at 14:00, Table 2 at 14:00 and 12:00 for every seat on one day)
//    so some seats and one full time slot appear booked.
// 2. Give each an id starting with "sample-" so they are never shown in My Reservations.

// allBookings() — returns $sampleBookings combined with $reservations.

// isSeatFree(seatId, date, hour) — returns true/false  (THE SHARED RULE)
// 1. Look through allBookings().
// 2. If any booking has the same seatId, date and startHour, return false.
// 3. Otherwise return true.
// Used by F1 (is any seat free at this hour?), F2 (disable booked seats)
// and F3 (re-check before saving) so the rule is written only once.

// getAvailableDates() — returns an array of date strings
// 1. Start from today and build the next CAFE.daysAhead (7) dates.
// 2. Mark a date unavailable if it is a Monday (closedDay)
//    or if getOpenHours(date) returns an empty array.

// getOpenHours(date) — returns an array of hours
// 1. Loop hour from CAFE.openHour to CAFE.closeHour - 1 (10 to 19).
// 2. If date is today, skip hours that have already started.
// 3. Keep the hour only if at least one seat passes isSeatFree(seat.id, date, hour).

// validateForm(name, phone, email) — returns an object of error messages
// 1. If name is empty after trimming → errors.name = "Enter your name."
// 2. Remove spaces, dashes, brackets from phone; if it is not exactly 10 digits
//    → errors.phone = "Enter a 10-digit phone number."
// 3. If email does not match a simple pattern (text@text.text)
//    → errors.email = "Enter a valid email address."
// 4. Return the errors object (empty object = valid).

// formatDate(date) / formatTime(hour) — turn "2026-12-02" into "Wed Dec 2"
// and 14 into "14:00–15:00" for banners, messages and the list.


/* 5. DISPLAY FUNCTIONS (DOM updates) [PLANNED] */

// showDates()
// 1. Clear $dateList.
// 2. For each date from getAvailableDates(), create <li><button class="choice">.
// 3. Set data-date, the weekday and short date text.
// 4. If the date is unavailable, set disabled and show "Closed" or "Full".
// 5. If it matches $selectedDate, set aria-pressed="true".

// showTimes()
// 1. If $selectedDate is null: hide $timeList, show $timeInitial, stop.
// 2. Get hours = getOpenHours($selectedDate).
// 3. If hours is empty: hide $timeList, show $timeEmpty, stop.
// 4. Otherwise hide both messages and build an hour button for 10:00–19:00.
//    Disable hours not in the list; set aria-pressed on $selectedHour.

// showFloorplan()
// 1. Update $viewingBanner text to "Viewing: <date> at <time>".
// 2. For each seat button in $floorplan, read data-seat.
// 3. If isSeatFree(seatId, $selectedDate, $selectedHour) is false:
//    set disabled and add a "Booked" label; otherwise remove both.

// showReservations()
// 1. Sort $reservations by date, then startHour.
// 2. Clear $reservationList and build one button per reservation
//    with data-id, "<date> · <time>" and the seat name.
// 3. Update $resCount to "(number)".
// 4. If there are none: show $resEmpty and hide $clearBtn; otherwise the reverse.

// showMessage(id)
// 1. Hide every message inside $status.
// 2. Fill in and show the requested one (success / cancel / cleared).
// 3. $status has aria-live="polite" so screen readers announce it.

// showStep(step)  — phone only, "one task at a time"
// 1. If step is "date": remove .is-hidden-on-phone from $stepDate, add it to $stepSeat.
// 2. If step is "seat": the reverse, then move focus to the seat heading.
// (On wide screens the CSS ignores this class, so both steps stay visible.)

// render()
// Call showDates(), showTimes(), showFloorplan() and showReservations().


/* 6. EVENT HANDLERS (core interactions) [PLANNED] */

// F1 — selectDate(event)   (click on $dateList)
// 1. Find the clicked button with event.target.closest("button"); stop if none or disabled.
// 2. Read button.dataset.date.
// 3. Set $selectedDate; reset $selectedHour and $selectedSeatId to null.
// 4. Call showDates() (to move aria-pressed) and showTimes().
// 5. No save.

// F1 — selectTime(event)   (click on $timeList)
// 1. Find the clicked button; stop if none or disabled.
// 2. Read Number(button.dataset.hour).
// 3. Check the hour is in getOpenHours($selectedDate); stop if not.
// 4. Set $selectedHour and update aria-pressed.
// 5. Call showFloorplan() and showStep("seat").
// 6. No save.

// F1 — goBack()   (click on $backBtn, phone only)
// 1. Call showStep("date") and move focus to the date heading.

// F2 — selectSeat(event)   (click on $floorplan)
// 1. Find the clicked seat button; stop if none or disabled.
// 2. Read button.dataset.seat.
// 3. If isSeatFree(seatId, $selectedDate, $selectedHour) is false, stop.
// 4. Set $selectedSeatId.
// 5. Fill $bookingTitle ("Book <seat name>") and $bookingWhen ("<date> · 14:00–15:00 (1 hour)").
// 6. Reset the form and hide all field errors.
// 7. Open the dialog with $bookingDialog.showModal(); focus goes to the Name input.
// 8. No save.

// F3 — addReservation(event)   (submit on $bookingForm)
// 1. event.preventDefault() so the page does not reload.
// 2. Read and trim the name, phone and email inputs.
// 3. errors = validateForm(name, phone, email).
// 4. For each field: if it has an error, show its .field-error and set
//    aria-invalid="true"; otherwise hide the error and remove aria-invalid.
// 5. If errors is not empty, focus the first invalid input and stop (nothing saved).
// 6. Re-check isSeatFree($selectedSeatId, $selectedDate, $selectedHour);
//    if taken, show an error and stop (prevents double booking).
// 7. Create { id: "r-" + Date.now(), seatId, date, startHour, name, phone, email }.
// 8. Push it into $reservations.
// 9. Close the dialog, call showFloorplan(), showTimes() and showReservations().
// 10. showMessage("success") — "✓ <seat> booked for <date>, 14:00–15:00."
// 11. saveReservations().

// Closing dialogs   (click on any [data-close] button, or Esc)
// 1. Call dialog.close(). Esc is built into <dialog>.
// 2. Return focus to the button that opened the dialog.
// 3. No data changes.

// F4 — openDetails(event)   (click on $reservationList)
// 1. Find the clicked reservation button; read dataset.id.
// 2. Find the matching object in $reservations; stop if not found.
// 3. Set $activeReservationId.
// 4. Fill #details-seat, #details-when, #details-name, #details-contact.
// 5. $detailsDialog.showModal().
// 6. No save.

// F5 — cancelReservation()   (click on $cancelBtn)
// 1. If $activeReservationId is null or no longer exists, close the dialog and stop.
// 2. Remove it: $reservations = $reservations.filter(r => r.id !== $activeReservationId).
// 3. Set $activeReservationId to null and close the dialog.
// 4. Call showReservations(), showFloorplan() and showTimes() (seat becomes free).
// 5. showMessage("cancel") — "Reservation cancelled."
// 6. saveReservations().
// 7. Move focus to the My reservations heading.

// CLEAR — clearAll()   (click on $clearBtn; optional, pending client approval)
// 1. If $reservations is empty, stop.
// 2. localStorage.removeItem(STORAGE_KEY).
// 3. Set $reservations = [].
// 4. Call showReservations(), showFloorplan() and showTimes().
// 5. showMessage("cleared") — "All reservations cleared."
// 6. Do NOT call saveReservations(), so the cleared state stays empty after refresh.


/* 7. EVENT LISTENERS [PLANNED] */

// $dateList.addEventListener("click", selectDate);
// $timeList.addEventListener("click", selectTime);
// $backBtn.addEventListener("click", goBack);
// $floorplan.addEventListener("click", selectSeat);
// $bookingForm.addEventListener("submit", addReservation);
// $reservationList.addEventListener("click", openDetails);
// $cancelBtn.addEventListener("click", cancelReservation);
// $clearBtn.addEventListener("click", clearAll);
// document.querySelectorAll("[data-close]").forEach(btn =>
//   btn.addEventListener("click", () => btn.closest("dialog").close()));


/* 8. STARTUP [PLANNED] */

// 1. Set state: all selections null, $reservations = [].
// 2. $sampleBookings = makeSampleBookings().
// 3. $reservations = loadReservations()  (empty array if nothing or broken data).
// 4. Remove the representative HTML content (sample dates, times, reservations)
//    so only data-driven content shows.
// 5. render(): dates, "Pick a date to see times", floorplan, and either the
//    saved reservations or "You have no reservations yet."
// 6. showStep("date") so phones start on Step 1.
// 7. Attach the event listeners from Section 7.
// 8. Nothing is saved during startup.


/* 9. API [NOT USED] */
// No API is required by the plan. All data is built in or entered by the user,
// so no loading or request-failure states are needed.