/* =====================================================================
   Curious Cat Café – Seat Reservations
   main.js — working application code (final submission)

   Sections follow the Milestone 2 architecture plan:
   1. Settings and data      5. Display functions (DOM updates)
   2. DOM references         6. Event handlers (core interactions)
   3. Storage functions      7. Event listeners
   4. Logic / helpers        8. Startup
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. SETTINGS AND DATA (variables and objects)
   --------------------------------------------------------------------- */

const STORAGE_KEY = "curiousCatCafe.reservations";

const CAFE = {
  openHour: 10,   // first booking starts at 10:00
  closeHour: 20,  // café closes at 20:00, so the last booking starts at 19:00
  closedDay: 1,   // Monday (Date.getDay() value)
  daysAhead: 7    // instructor decision: book up to 7 days ahead
};

const SEATS = [
  { id: "window-a", name: "Window Armchair A", type: "armchair" },
  { id: "window-b", name: "Window Armchair B", type: "armchair" },
  { id: "couch-1", name: "Big Comfy Couch", type: "couch" },
  { id: "nook", name: "Cozy Nook", type: "nook" },
  { id: "table-1", name: "Table 1", type: "table" },
  { id: "table-2", name: "Table 2", type: "table" },
  { id: "cat-tree", name: "Cat Tree Bench", type: "bench" },
  { id: "fireside", name: "Fireside Armchair", type: "armchair" }
];

// Application state (kept separate from DOM references)
let $reservations = [];          // the user's bookings, saved in Local Storage
let $sampleBookings = [];        // simulated "other customer" bookings, not saved
let $selectedDate = null;        // "YYYY-MM-DD"
let $selectedHour = null;        // number, e.g. 14
let $selectedSeatId = null;      // e.g. "nook"
let $activeReservationId = null; // reservation open in the details dialog
let $lastTrigger = null;         // button that opened a dialog, to return focus


/* ---------------------------------------------------------------------
   2. DOM REFERENCES
   --------------------------------------------------------------------- */

const $dateList = document.querySelector("#date-list");
const $dateHeading = document.querySelector("#date-heading");
const $timeList = document.querySelector("#time-list");
const $timeInitial = document.querySelector("#time-initial");
const $timeEmpty = document.querySelector("#time-empty");
const $stepDate = document.querySelector("#step-date");
const $stepSeat = document.querySelector("#step-seat");
const $seatHeading = document.querySelector("#seat-heading");
const $seatInitial = document.querySelector("#seat-initial");
const $backBtn = document.querySelector("#back-btn");
const $viewingBanner = document.querySelector("#viewing-banner");
const $floorplan = document.querySelector("#floorplan");
const $statusMessage = document.querySelector("#status-message");
const $resHeading = document.querySelector("#res-heading");
const $reservationList = document.querySelector("#reservation-list");
const $resCount = document.querySelector("#res-count");
const $resEmpty = document.querySelector("#res-empty");
const $clearBtn = document.querySelector("#clear-btn");
const $bookingDialog = document.querySelector("#booking-dialog");
const $bookingForm = document.querySelector("#booking-form");
const $bookingTitle = document.querySelector("#booking-title");
const $bookingWhen = document.querySelector("#booking-when");
const $formError = document.querySelector("#form-error");
const $detailsDialog = document.querySelector("#details-dialog");
const $cancelBtn = document.querySelector("#cancel-btn");

const FIELDS = ["name", "phone", "email"];


/* ---------------------------------------------------------------------
   3. STORAGE FUNCTIONS
   --------------------------------------------------------------------- */

// Reads saved reservations. Returns [] if nothing is saved or the data is broken.
function loadReservations() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return [];
  }

  let parsed;
  try {
    parsed = JSON.parse(saved);
  } catch (error) {
    return [];
  }

  if (!Array.isArray(parsed)) {
    return [];
  }

  // Keep only valid reservations from today onward
  const today = toDateString(new Date());
  return parsed.filter(function (r) {
    return r && typeof r.id === "string" && typeof r.date === "string" && r.date >= today;
  });
}

// Writes the current reservations to Local Storage as JSON.
function saveReservations() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify($reservations));
}


/* ---------------------------------------------------------------------
   4. LOGIC / HELPER FUNCTIONS
   --------------------------------------------------------------------- */

// Turns a Date into "YYYY-MM-DD" using local time.
function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Turns "YYYY-MM-DD" back into a local Date.
function toDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// "2026-12-02" → "Wed Dec 2"
function formatDate(dateString) {
  return toDate(dateString).toLocaleDateString("en-CA", {
    weekday: "short",
    month: "short",
    day: "numeric"
  }).replace(/\./g, "").replace(",", "");
}

// 14 → "14:00-15:00"
function formatTime(hour) {
  return `${hour}:00-${hour + 1}:00`;
}

function findSeat(seatId) {
  return SEATS.find(function (seat) {
    return seat.id === seatId;
  });
}

// Simulated bookings from other customers so some seats appear taken.
// The pattern changes with the date so each day looks different.
function makeSampleBookings() {
  const bookings = [];
  const start = new Date();

  for (let i = 0; i < CAFE.daysAhead; i++) {
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const date = toDateString(day);

    // Every seat is taken at 12:00 (a busy lunch hour)
    SEATS.forEach(function (seat) {
      bookings.push({ id: `sample-${date}-12-${seat.id}`, seatId: seat.id, date: date, startHour: 12 });
    });

    // A few extra bookings that move around each day
    bookings.push({ id: `sample-${date}-a`, seatId: "couch-1", date: date, startHour: 14 + (i % 3) });
    bookings.push({ id: `sample-${date}-b`, seatId: "table-2", date: date, startHour: 14 });
    bookings.push({ id: `sample-${date}-c`, seatId: SEATS[i % SEATS.length].id, date: date, startHour: 16 });
  }

  return bookings;
}

function allBookings() {
  return $sampleBookings.concat($reservations);
}

// THE SHARED RULE: a seat is free if no booking has the same seat, date and hour.
// Used by F1 (open hours), F2 (disable booked seats) and F3 (re-check before saving).
function isSeatFree(seatId, date, hour) {
  return !allBookings().some(function (b) {
    return b.seatId === seatId && b.date === date && b.startHour === hour;
  });
}

// Is this hour still in the future (or is the date after today)?
function isFutureHour(date, hour) {
  const now = new Date();
  const today = toDateString(now);
  if (date > today) {
    return true;
  }
  return date === today && hour > now.getHours();
}

// Hours on this date that are not past and have at least one free seat.
function getOpenHours(date) {
  const hours = [];
  if (toDate(date).getDay() === CAFE.closedDay) {
    return hours;
  }

  for (let hour = CAFE.openHour; hour < CAFE.closeHour; hour++) {
    const anySeatFree = SEATS.some(function (seat) {
      return isSeatFree(seat.id, date, hour);
    });
    if (isFutureHour(date, hour) && anySeatFree) {
      hours.push(hour);
    }
  }
  return hours;
}

// The next 7 days, each marked with whether it can be booked.
function getAvailableDates() {
  const dates = [];
  const start = new Date();

  for (let i = 0; i < CAFE.daysAhead; i++) {
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const date = toDateString(day);
    // Closed on Mondays, and also "closed" today once the last booking hour has started
    const closed = day.getDay() === CAFE.closedDay || !isFutureHour(date, CAFE.closeHour - 1);
    const full = !closed && getOpenHours(date).length === 0;
    dates.push({ date: date, closed: closed, full: full });
  }
  return dates;
}

// Checks the form values. Returns an object of error messages (empty = valid).
function validateForm(name, phone, email) {
  const errors = {};
  const digits = phone.replace(/[\s\-().]/g, "");

  if (name === "") {
    errors.name = "Enter your name.";
  }
  if (phone === "") {
    errors.phone = "Enter your phone number.";
  } else if (!/^\d{10}$/.test(digits)) {
    errors.phone = "Enter a 10-digit phone number, like 613-555-0142.";
  }
  if (email === "") {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }
  return errors;
}


/* ---------------------------------------------------------------------
   5. DISPLAY FUNCTIONS (DOM updates)
   --------------------------------------------------------------------- */

function showDates() {
  $dateList.replaceChildren();

  getAvailableDates().forEach(function (item) {
    const li = document.createElement("li");
    const button = document.createElement("button");
    const [weekday, ...rest] = formatDate(item.date).split(" ");
    const small = document.createElement("span");

    button.type = "button";
    button.className = "choice";
    button.dataset.date = item.date;
    button.textContent = weekday;

    if (item.closed) {
      small.textContent = "Closed";
      button.disabled = true;
    } else if (item.full) {
      small.textContent = "Full";
      button.disabled = true;
    } else {
      small.textContent = rest.join(" ");
    }

    button.setAttribute("aria-pressed", String(item.date === $selectedDate));
    button.append(small);
    li.append(button);
    $dateList.append(li);
  });
}

function showTimes() {
  $timeList.replaceChildren();
  $timeInitial.hidden = $selectedDate !== null;
  $timeEmpty.hidden = true;

  if ($selectedDate === null) {
    $timeList.hidden = true;
    return;
  }

  const openHours = getOpenHours($selectedDate);
  if (openHours.length === 0) {
    $timeList.hidden = true;
    $timeEmpty.hidden = false;
    return;
  }

  $timeList.hidden = false;
  for (let hour = CAFE.openHour; hour < CAFE.closeHour; hour++) {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.dataset.hour = hour;
    button.textContent = `${hour}:00`;
    button.setAttribute("aria-pressed", String(hour === $selectedHour));

    if (!openHours.includes(hour)) {
      button.disabled = true;
      const note = document.createElement("span");
      note.className = "sr-only";
      note.textContent = isFutureHour($selectedDate, hour) ? " full" : " past";
      button.append(note);
    }
    li.append(button);
    $timeList.append(li);
  }
}

function showFloorplan() {
  const ready = $selectedDate !== null && $selectedHour !== null;

  $viewingBanner.hidden = !ready;
  $seatInitial.hidden = ready;
  $floorplan.classList.toggle("is-waiting", !ready);
  if (ready) {
    $viewingBanner.replaceChildren("Viewing: ");
    const strong = document.createElement("strong");
    strong.textContent = `${formatDate($selectedDate)} at ${$selectedHour}:00`;
    $viewingBanner.append(strong);
  }

  $floorplan.querySelectorAll(".seat").forEach(function (button) {
    const seat = findSeat(button.dataset.seat);
    const free = ready && isSeatFree(seat.id, $selectedDate, $selectedHour);

    button.textContent = seat.name;
    button.disabled = !free;

    if (ready && !free) {
      const status = document.createElement("span");
      status.className = "seat-status";
      status.textContent = "Booked";
      button.append(status);
    }
  });
}

function showReservations() {
  $reservations.sort(function (a, b) {
    return a.date === b.date ? a.startHour - b.startHour : a.date.localeCompare(b.date);
  });

  $reservationList.replaceChildren();
  $reservations.forEach(function (r) {
    const li = document.createElement("li");
    const button = document.createElement("button");
    const when = document.createElement("span");
    const seat = document.createElement("span");

    button.type = "button";
    button.className = "reservation";
    button.dataset.id = r.id;
    when.className = "reservation-when";
    when.textContent = `${formatDate(r.date)} · ${formatTime(r.startHour)}`;
    seat.className = "reservation-seat";
    seat.textContent = findSeat(r.seatId).name;

    button.append(when, seat);
    li.append(button);
    $reservationList.append(li);
  });

  const count = $reservations.length;
  $resCount.textContent = `(${count})`;
  $resEmpty.hidden = count > 0;
  $reservationList.hidden = count === 0;
  $clearBtn.hidden = count === 0;
}

function showMessage(text) {
  $statusMessage.textContent = text;
  $statusMessage.hidden = false;
}

function hideMessage() {
  $statusMessage.hidden = true;
  $statusMessage.textContent = "";
}

// Phone only: show one step at a time. Wide screens ignore the class.
function showStep(step) {
  $stepDate.classList.toggle("is-hidden-on-phone", step !== "date");
  $stepSeat.classList.toggle("is-hidden-on-phone", step !== "seat");
}

function render() {
  showDates();
  showTimes();
  showFloorplan();
  showReservations();
}

function clearFieldErrors() {
  FIELDS.forEach(function (field) {
    document.querySelector(`#${field}`).removeAttribute("aria-invalid");
    document.querySelector(`#${field}-error`).hidden = true;
  });
  $formError.hidden = true;
}

function openDialog(dialog, trigger) {
  $lastTrigger = trigger;
  dialog.showModal();
}


/* ---------------------------------------------------------------------
   6. EVENT HANDLERS (core interactions)
   --------------------------------------------------------------------- */

// F1: pick a date
function selectDate(event) {
  const button = event.target.closest("button");
  if (!button || button.disabled) {
    return;
  }

  $selectedDate = button.dataset.date;
  $selectedHour = null;
  $selectedSeatId = null;
  hideMessage();
  showDates();
  showTimes();
  showFloorplan();
  $dateList.querySelector(`[data-date="${$selectedDate}"]`).focus();
}

// F1: pick an arrival time
function selectTime(event) {
  const button = event.target.closest("button");
  if (!button || button.disabled) {
    return;
  }

  const hour = Number(button.dataset.hour);
  if (!getOpenHours($selectedDate).includes(hour)) {
    return;
  }

  $selectedHour = hour;
  hideMessage();
  showTimes();
  showFloorplan();
  showStep("seat");

  // On phones the seat step replaces the date step, so move focus there
  if (window.matchMedia("(max-width: 799px)").matches) {
    $seatHeading.focus();
  } else {
    $timeList.querySelector(`[data-hour="${hour}"]`).focus();
  }
}

// F1: back to the date step (phone only)
function goBack() {
  showStep("date");
  $dateHeading.focus();
}

// F2: pick a seat → open the booking form
function selectSeat(event) {
  const button = event.target.closest(".seat");
  if (!button || button.disabled) {
    return;
  }

  const seatId = button.dataset.seat;
  if (!isSeatFree(seatId, $selectedDate, $selectedHour)) {
    return;
  }

  $selectedSeatId = seatId;
  $bookingTitle.textContent = `Book ${findSeat(seatId).name}`;
  $bookingWhen.textContent = `${formatDate($selectedDate)} · ${formatTime($selectedHour)} (1 hour)`;
  $bookingForm.reset();
  clearFieldErrors();
  openDialog($bookingDialog, button);
  document.querySelector("#name").focus();
}

// F3: submit the booking form
function addReservation(event) {
  event.preventDefault();

  const values = {
    name: document.querySelector("#name").value.trim(),
    phone: document.querySelector("#phone").value.trim(),
    email: document.querySelector("#email").value.trim()
  };
  const errors = validateForm(values.name, values.phone, values.email);

  // Show or hide each field's error
  clearFieldErrors();
  FIELDS.forEach(function (field) {
    if (errors[field]) {
      const errorText = document.querySelector(`#${field}-error`);
      errorText.textContent = errors[field];
      errorText.hidden = false;
      document.querySelector(`#${field}`).setAttribute("aria-invalid", "true");
    }
  });

  const firstInvalid = FIELDS.find(function (field) {
    return errors[field];
  });
  if (firstInvalid) {
    document.querySelector(`#${firstInvalid}`).focus();
    return;
  }

  // Re-check the seat in case it was booked since the form opened
  if (!isSeatFree($selectedSeatId, $selectedDate, $selectedHour)) {
    $formError.textContent = "Sorry, this seat was just booked. Close the form and pick another seat.";
    $formError.hidden = false;
    return;
  }

  const reservation = {
    id: `r-${Date.now()}`,
    seatId: $selectedSeatId,
    date: $selectedDate,
    startHour: $selectedHour,
    name: values.name,
    phone: values.phone,
    email: values.email
  };

  $reservations.push(reservation);
  saveReservations();

  $lastTrigger = $resHeading;
  $bookingDialog.close();
  render();
  showMessage(`✓ ${findSeat(reservation.seatId).name} booked for ${formatDate(reservation.date)}, ${formatTime(reservation.startHour)}.`);
  $selectedSeatId = null;
}

// F4: open a reservation's details
function openDetails(event) {
  const button = event.target.closest(".reservation");
  if (!button) {
    return;
  }

  const reservation = $reservations.find(function (r) {
    return r.id === button.dataset.id;
  });
  if (!reservation) {
    return;
  }

  $activeReservationId = reservation.id;
  document.querySelector("#details-seat").textContent = findSeat(reservation.seatId).name;
  document.querySelector("#details-when").textContent = `${formatDate(reservation.date)} · ${formatTime(reservation.startHour)}`;
  document.querySelector("#details-name").textContent = reservation.name;
  document.querySelector("#details-contact").textContent = `${reservation.phone} · ${reservation.email}`;
  openDialog($detailsDialog, button);
}

// F5: cancel the open reservation
function cancelReservation() {
  const exists = $reservations.some(function (r) {
    return r.id === $activeReservationId;
  });
  if (!exists) {
    $detailsDialog.close();
    return;
  }

  $reservations = $reservations.filter(function (r) {
    return r.id !== $activeReservationId;
  });
  $activeReservationId = null;
  saveReservations();

  $lastTrigger = $resHeading;
  $detailsDialog.close();
  render();
  showMessage("Reservation cancelled.");
}

// Clear all saved reservations (removes only this app's key)
function clearAll() {
  if ($reservations.length === 0) {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  $reservations = [];
  render();
  showMessage("All reservations cleared.");
  $resHeading.focus();
}

// Return focus to whatever opened the dialog after it closes (✕, Cancel, Close or Esc)
function handleDialogClose() {
  if ($lastTrigger && document.contains($lastTrigger)) {
    $lastTrigger.focus();
  }
  $lastTrigger = null;
}


/* ---------------------------------------------------------------------
   7. EVENT LISTENERS
   --------------------------------------------------------------------- */

$dateList.addEventListener("click", selectDate);
$timeList.addEventListener("click", selectTime);
$backBtn.addEventListener("click", goBack);
$floorplan.addEventListener("click", selectSeat);
$bookingForm.addEventListener("submit", addReservation);
$reservationList.addEventListener("click", openDetails);
$cancelBtn.addEventListener("click", cancelReservation);
$clearBtn.addEventListener("click", clearAll);
$bookingDialog.addEventListener("close", handleDialogClose);
$detailsDialog.addEventListener("close", handleDialogClose);

document.querySelectorAll("[data-close]").forEach(function (button) {
  button.addEventListener("click", function () {
    button.closest("dialog").close();
  });
});

// Hide a field's error as soon as the user starts fixing it
FIELDS.forEach(function (field) {
  document.querySelector(`#${field}`).addEventListener("input", function () {
    document.querySelector(`#${field}`).removeAttribute("aria-invalid");
    document.querySelector(`#${field}-error`).hidden = true;
  });
});


/* ---------------------------------------------------------------------
   8. STARTUP
   --------------------------------------------------------------------- */

function init() {
  $sampleBookings = makeSampleBookings();
  $reservations = loadReservations();
  render();
  showStep("date");
}

init();