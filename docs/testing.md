# Testing Record - Curious Cat Cafe

 - Tested by: Holly Davis
 - Browser: Chrome on Mac
 - Local Testing Date: Dec 13th 2026
 - Published site testing date: Dec 13th 2026

 # T1 - Startup

 - No saved data (first visit)
 - Action: Open the app
 - Expected Results: 7 dates from today show. Times say "pick a date to see avaible times." My reservations shows (0) and "You have noreservations yet." Seats look plain white.
 - Results: Same as expected


 # T2 - F1 

  - App open
  - Action: Count the date buttons
  - Expected Results: Monday is greyed out, says "CLosed", and can't be clicked
  - Results: Same as expected

# T3 - F1 LIMIT

 - App open
 - Action: Count the date buttons 
 - Expectated results: Exactly 7 dates show, starting today. The 8th day isn't listed
 - Results: 7 dates shown (Dec 13–19), Dec 20 not listed

# T4 - F1 

 - App open
 - Action: Click an open date
 - Expected Results:
 - Results: 10 times shown, 12:00 disabled as full

# T5 - F1

 - A date is selected
 - Action: Click 14:00
 - Expected Results: The banner shows "Viewing [date] at 14:00." Some seats say "Booked"
 - Results: Banner showed Tue Dec 15 at 14:00, Table 2 marked Booked

# T6 - F1

 - Date and time selected 
 - Action: Click a seat marked "Booked"
 - Expected Results: Nothing happens. The seat cannot be clicked
 - Results: Clicking Table 2 did nothing, seat disabled

# T7 - F2 

 - Date and time selected
 - Action: Click a free seat
 - Expected Results: The booking form opens with "Book [seat]" and [date]. 14:00=15:00 (1 hour)"
 - Results: Form opened: Book Cozy Nook, Tue Dec 15 14:00-15:00 (1 hour), focus in Name

 # T8 - F3 INVALID

  - Booking form open, all fields empty
  - Action: Click "request reservation"
  - Expected Results: 3 red errors appear. Focus moves to Name, nothing is saved. 
  - Results: 3 errors shown, focus moved to Name, nothing saved

# T9 - F3 INVALID

 - Form open
 - Action: Name - spaces only, Phone - 12345, Email - name@. Submit
 - Expected Results: Errors under all 3 fields, with examples of the correct format. Nothing is saved
 - Results: All 3 errors shown with examples, nothing saved

# T10 - F3 

 - Form showing errors
 - Action: Start typing in a fields
 - Expected Results: That field's error disappears
 - Results: Phone error disappeared when typing, other errors stayed


# T11 - F3

 - Form open
 - Action: Enter "Your Name", "613-555-0142", urname@example.com" Submit
 - Expected Results: Form closes ["*check mark* [seat] booked for [date], 14:00-15:00" shows. The booked appears in my reservations (1). The seat now says "Booked]
 - Results: Form closed, success message shown, booking listed (1), Cozy Nook marked Booked

# T12 - F3 REPEAT

 - After T11
 - Action: Select the same date and time and click the same seat
 - Expected Results: The seat says "Booked" and can't be clicked (No double booking)
- Results: Cozy Nook showed Booked and couldn't be clicked again


# T13 - F3 ONE BLOCK

 - After T11 
 - Action: Pick 15:00 and click the same seat
 Expected Results: The seat is free. Booking it adds a second, seperate 1-hour reservation
- Results: Cozy Nook free at 15:00, second booking added, list shows 2 in order


# T14 - F3 REPEA

 - Form filled in correctly
 - Action: Double click "request reservation" quickly
 - Expected results: Only one booking is created
 - Results: Double clicked submit, only one booking added (3 total)


# T15 - SAVE

 - After T11
 - Acition: Refresh the page
 - Expected Results: The booking is still in my reservations and the seat is still booked at that time
 - Results: After refresh, all 3 bookings still listed, Cozy Nook still Booked at 14:00

# T16 - T4

 - One booking saved 
 - Action: Click it in my reservations
 - Expected results: The deatls popup shows, the seat, the date, time, name and contact
 - Results: Details popup showed correct seat, time, name and contact


# T17 - F4 

 - Details popup open
 - Action: Press esc 
 Expected results: the popup closes and focus goes back to the booking
- results: Esc closed the popup, focus returned to the booking, nothing changed


# T18 - F5

 - Deatils popup open 
 - Action: Clicl "Cancel my reservation"
 Expected results: The popup closes, the booking is removed, "Reservation cancelled" shows, and the seat is free again
 - Results: Popup closed, Reservation cancelled shown, booking removed (2 left), Cozy Nook free at 14:00


# T19 - F5 + SAVE

 - After T18 
 - Action - Refresh the page 
 - Expected results: The cancledd booking stays gone
 - Results: After refresh, 2 bookings shown, cancelled booking stayed gone

 # T20 - F5

  - Two bookings saved
  - Action: Click "Cancel one"
  - ER: Cancel one
  - Results: Covered by T18 – only the selected booking was removed

# T21 -CLEAR

 - 2 or more bookings saved
 - Action: Click "Clear all my reservations"
 - ER: The list is empty (0), "All reservations cleared." shows, and the Clear button hides
 - Results: Both bookings removed, (0) shown, empty message and confirmation shown, Clear button hidden

# T22 - CLEAR + SAVED

- After T21
- Action: Refresh the page
- ER: The list is still empty
- Results: After refresh, list still empty (0), storage key removed

# T23 CLEAR

 - After T21
 - Action: Click Clear all
 - ER: Only curiousCatCafe.reservations is removed. Other keys stay
 - Results: Clear all removed curiousCatCafe.reservations only, otherApp.settings kept


# T24 STARTUP

 - Saved data set to broken text in DevTools
 - Action: Refresh
 - ER: The app loads with an empty list and no errors
 - App loaded normally with empty list, no console errors

# T25 - F1 CHANGE

 - Date, time and seat chosen
 - Action: Pick a different date
 - ER: The time selection, banner and message reset
 - Results: New date selected, time and banner reset, seats back to waiting state


# T26 KEYBOARD

 - Date, time and seat chosen
 - Action: Pick a different date
 - ER: The time selection, banner and message reset
 - Results: Booked and cancelled using only Tab, Enter and Esc. Focus outline visible throughout


# T27 NARROW

 - Phone view (390px)
 - Action: Pick a date and time
 - ER: Step 1 hides and the floorplan shows. "← Change date or time" goes back. No sideways scrolling
 - Results: Phone view showed one step at a time, back button worked, no sideways scrolling

# T28 WIDE

 - Laptop width (1280px)
 - Action: Look at the layout
 - ER: Two columns: dates and reservations on the left, floorplan and cats on the right
 - Results: Two-column layout, 4-wide floorplan, back button hidden

# T29 PUBLISHED 

 - GitHub Pages link
 - Action: Repeat T11, T15, T18, T22
 - ER: Same results as local
 - Results: Booking, refresh, cancel and clear all worked on the published site. Checked on my phone (Iphone 13 pro) and laptop