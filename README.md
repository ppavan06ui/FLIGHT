# Flight Booking Website

A modern, highly interactive, and responsive Flight Booking Website built using vanilla HTML5, CSS3, and JavaScript. The site provides a clean and professional airline booking experience, incorporating dynamic flight search, custom filters and sorting, interactive plane seat mapping, real-time ticket fare calculation, passenger checking validations, local storage state persistence, and a dark theme toggle.

## Project Structure
```
Flight-Booking-Website/
├── index.html                  # Home Page (Hero banners, Search form, Destinations, Offers, FAQ, Contact support)
├── style.css                   # Global CSS, styling tokens, responsive resets, animations, dark mode rules
├── script.js                   # Application state, mock flights DB, search validations, filters, seats, calculations, alerts
└── pages/
    ├── flights.html            # Flight results page with sidebar filters and sort triggers
    ├── booking.html            # Passenger forms, bag additions, promo inputs, and grand totals summary
    ├── seat-selection.html     # Immersive plane fuselage layout with category-based seating selections
    ├── offers.html             # Coupon panels with copy actions and active countdown expiry timer
    ├── my-bookings.html        # Booking board displaying confirmed and cancelled digital passes
    ├── about.html              # Airline overview, cabin classes, and baggage regulations
    └── contact.html            # Contact helpline details and dynamic ticket inquiry forms
```

## Key Features

### ✈️ Home Page & Navigation
- **Glassmorphic Sticky Nav Bar**: Fluid design that updates sizing on scroll. Includes mobile responsive side drawer navigation and light/dark mode buttons.
- **Flight Search Form**: Restricts inputs appropriately. Tab controls toggle One Way and Round Trip forms.
- **Promo Countdown Clock**: Active timer showing when offers expire (persisted via session storage).
- **Collapsible FAQ Accordion**: Interactive questions with rotate indicators.

### 🛫 Dynamic Flight Search & Sidebar Filters
- **Airline Database**: Integrated mock data containing schedules, pricing, terminal gates, and aircraft models.
- **Sidebar Filters**: Real-time filtering by stops (Direct, 1, 2+), airlines, and price ranges.
- **Sorting Options**: Sort results dynamically by price (cheapest), duration (fastest), or departure (earliest).
- **Favorites System**: Users can click the heart icon on any flight. Favorite lists are persisted in local storage.

### 💺 Airplane Seating Configuration
- **Interactive Aircraft Fuse**: Layout representing first class (rows 1-2), business class (rows 3-4), and economy class (rows 5-12). Row 6 acts as an Exit Row.
- **Dynamic Seating Types**: Custom charges are applied for First Class (+$150), Business (+$80), Exit Rows (+$40), Window columns A/F (+$15), and Aisle columns C/D (+$10).
- **Seat Status Codes**: Differentiates Available, Selected, and Reserved (disabled) seats.
- **Passenger Allocation**: Prevents choosing more seats than search passenger counts.

### 💳 Passenger Forms & Dynamic Fare Receipts
- **Checkout validations**: Form checkups validate name, email (regex), phone (number length), passport format, and date of birth ranges.
- **Excess Baggage**: Passengers can add extra checked bags which automatically calculates fees.
- **Coupon Coupons**: Validates promotional codes (`STUDENT10`, `CARD10`, `FAMILY12`, `FESTIVE15`, `EARLY05`) and applies discount subtractions.
- **Reservation Receipts**: Breaks down Base Fare, Taxes, Seat Surcharges, Baggage additions, Coupon deductions, and computes the final payable total.
- **Confirmation popup**: Generates a booking ID (e.g., `FL-82A9C1`) with flight details, printing actions, and redirect shortcuts.

### 🎫 Bookings Management
- **Digital Passes**: "My Bookings" fetches tickets from local storage and displays boarding passes.
- **Print Option**: Isolated print stylesheet allows print-outs of boarding passes directly from browsers.
- **Instant Cancellations**: Users can click "Cancel" to deactivate reservations, changing pass status to "Cancelled" in storage.

## Setup & Running
1. Open the project folder on a local machine.
2. Directly open `index.html` in any web browser to explore.
3. Toggle the light/dark mode icon to verify themes.
4. Try searching a flight (e.g. from **Singapore (SIN)** to **Dubai (DXB)**), and step through seat selectors and checkout to check boarding passes.
