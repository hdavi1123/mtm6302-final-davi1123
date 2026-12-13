# Curious Cat Café – Seat Reservations

A responsive web app that lets visitors to the Curious Cat Café reserve a seating area for a chosen date and a 1 hour time slot, so they can skip long walk in waits and plan their visit with the cats.

# LIVE SITE: 
- https://github.com/hdavi1123/mtm6302-final-davi1123/settings/pages

# Developer: Holly Davis
# Course: MTM6302 – Final Project

-----------------------------------------------

# ABOUT THIS PROJECT
- Assigned project (Cat Café): Curious Cat Café, from a client brief written by a classmate. I planned, designed and built this app.
- My separate client idea: Lost and Found, a different app that I wrote a brief for and that another student is building. It isn't in this repository.

-----------------------------------------------

# FEATURES

# F1 PICK MY DATE AND TIME
- Choose one of the next 7 days and an arrival time. Closed days (Mondays), past times and full times are disabled

# F2 PICK MY SEAT 
- See a floorplan of 8 seating areas. Booked seats are greyed out and marked "Booked." Free seats open the booking form

# F3 BOOK MY RESERVATION
- Enter name, phone and email. The form checks each field and explains how to fix mistakes. Each booking is 1 hour

# F4 VIEW MY RESERVATIONS 
- See all bookings, sorted by date and time. Click one to see its details

# F5 CANCEL MY RESERVATION 
- Cancel a booking from its details popup. The seat becomes free again

# EXTRA CLEAR ALL
- Remove every saved booking at once

-----------------------------------------------

# HOW TO USE THE APP
- Pick a date under Pick a date.
- Pick an arrival time. On a phone, the floorplan appears next.
- Click a free seat on the floorplan.
- Fill in your name, phone number and email, then click Request reservation.
- Your booking appears under My reservations. Click it to see the details or cancel it.
- To remove all bookings, click Clear all my reservations.

The whole app can be used with the keyboard: Tab to move, Enter to choose, Esc to close a popup.

-----------------------------------------------

# SETUP

No installation or build step is needed.

- Online: open the live site link above.
- Locally: download or clone this repository and open index.html in a browser. Using the Live Server extension in VS Code is recommended.

-----------------------------------------------

# DATE SOURCES

- Café settings and seats: written into js/main.js (CAFE and SEATS). Open 10:00–20:00, closed Mondays, 8 seating areas.
- Other customers' bookings: there is no server, so makeSampleBookings() creates sample bookings so some seats and times appear taken. For example, 12:00 is fully booked every day. These are not saved.
- User bookings: entered by the user through the booking form.
- No API is used.

-----------------------------------------------

# LOCAL STORAGE
- Key: curiousCatCafe.reservations
- What is saved: the user's bookings, as an array of objects saved with JSON.stringify().
- When it saves: right after a booking is made or cancelled.
- On page load: the app checks for saved data. If there is any, it is read with JSON.parse() and shown. Past bookings are dropped. If nothing is saved, or the data is broken, the app starts with an empty list.
- Clearing: Clear all my reservations removes only this one key with localStorage.removeItem(). Other sites' or apps' data is not affected.

-----------------------------------------------


# TECHNICAL SUMMARY

All code is in js/main.js, organized into numbered sections.

# VARIABLES 
- const for settings and page elements (STORAGE_KEY, CAFE, SEATS, $dateList…). let for values that change: $reservations, $selectedDate, $selectedHour, $selectedSeatId, $activeReservationId

# OBJECTS
- CAFE settings object. SEATS array of seat objects. Each booking is an object (id, seatId, date, startHour, name, phone, email) stored in the $reservations array

# FUNCTIONS
- Named functions with one job each, e.g. isSeatFree(), getOpenHours(), validateForm(), showReservations(), addReservation(), cancelReservation(). isSeatFree() is the one shared availability rule used by F1, F2 and F3

# LOGIC
- if statements and comparisons in isSeatFree() (same seat, date and hour), getOpenHours() (past or full hours), getAvailableDates() (closed Mondays), validateForm() (empty fields, 10-digit phone, email format), and loadReservations() (missing or broken data)

# UPDATING THE DOM
- showDates(), showTimes(), showFloorplan() and showReservations() build buttons and lists, set disabled, aria-pressed and hidden, and add "Booked" labels. showMessage() shows confirmations. Errors appear under each form field

# DOM EVENTS 
- addEventListener() for click (dates, times, seats, bookings, Cancel, Clear all, back button), submit (booking form), input (hide an error while fixing a field) and close (return focus after a popup)

# LOCAL STORAGE 
- loadReservations() on startup (with JSON.parse() inside try…catch), saveReservations() after booking or cancelling (JSON.stringify()), clearAll() with localStorage.removeItem()

-----------------------------------------------

# CHANGES FROM THE CLIENTS's BRIEF
- Instructor decision: bookings are limited to 7 days ahead (not 14), and each booking is 1 hour, so the length-of-stay dropdown was removed. To stay longer, users book the next hour separately.
- Other customers' bookings are simulated, since there is no shared server.

-----------------------------------------------

# KNOWN LIMITATIONS
Bookings are saved only in this browser on this device. The café can't see them, and other users can't see each other's bookings.
Other customers' bookings are sample data, not real.
There is no "modify booking" option (it was optional in the brief). Users cancel and book again.
No confirmation email or text is sent.

-----------------------------------------------

# CREDITS
Fonts: Fredoka and Nunito from Google Fonts.
Logo: a simple cat-face SVG drawn for this project.
Client brief: written by a classmate for MTM6302 Milestone 1.

-----------------------------------------------


# DOCUMENTS
- Original client brief: docs/client-brief-original.pdf
- Application plan: docs/application-plan.pdf
- Wireframes: docs/wireframes/
- Communication log: docs/communication-log.md
- Milestone 3 progress note: docs/progress-note.md
- Testing record: docs/testing.md
- Screenshots: docs/screenshots/
- Reflection: docs/reflection.md

-----------------------------------------------
                                               
                                               