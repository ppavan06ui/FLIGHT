/* Flight Booking Website - Core Script */

// Global State Object
const AppState = {
  theme: 'light',
  recentSearches: [],
  favorites: [],
  currentSearch: null,
  selectedFlight: null,
  selectedSeats: [],
  passengerDetails: null,
  bookings: []
};

// Mock Flights Database
const FlightDatabase = [
  {
    id: 'FL001',
    airline: 'Skyline Airways',
    flightNumber: 'SA-210',
    from: 'DXB',
    to: 'SIN',
    fromCity: 'Dubai',
    toCity: 'Singapore',
    departureTime: '08:30',
    arrivalTime: '20:45',
    duration: 735, // in minutes (12h 15m)
    stops: 1,
    price: 450,
    seatsAvailable: 12,
    aircraft: 'Boeing 777-300ER',
    terminal: 'Terminal 3',
    gate: 'A15',
    baggage: '30kg Check-in, 7kg Cabin',
    meal: 'Complimentary Hot Meals',
    wifi: 'High-speed Wi-Fi Available'
  },
  {
    id: 'FL002',
    airline: 'Emirates Jet',
    flightNumber: 'EJ-742',
    from: 'DXB',
    to: 'LHR',
    fromCity: 'Dubai',
    toCity: 'London',
    departureTime: '14:15',
    arrivalTime: '18:55',
    duration: 460, // 7h 40m
    stops: 0,
    price: 650,
    seatsAvailable: 8,
    aircraft: 'Airbus A380-800',
    terminal: 'Terminal 3',
    gate: 'B22',
    baggage: '35kg Check-in, 10kg Cabin',
    meal: 'Multi-course Dining & Drinks',
    wifi: 'Unlimited Wi-Fi for Business/First'
  },
  {
    id: 'FL003',
    airline: 'Oceanic Airlines',
    flightNumber: 'OA-409',
    from: 'LHR',
    to: 'JFK',
    fromCity: 'London',
    toCity: 'New York',
    departureTime: '10:00',
    arrivalTime: '12:45',
    duration: 465, // 7h 45m
    stops: 0,
    price: 520,
    seatsAvailable: 22,
    aircraft: 'Boeing 787-9 Dreamliner',
    terminal: 'Terminal 5',
    gate: 'C10',
    baggage: '23kg Check-in, 7kg Cabin',
    meal: 'Premium Meals Available',
    wifi: 'Paid Wi-Fi Available'
  },
  {
    id: 'FL004',
    airline: 'Pacific Air',
    flightNumber: 'PA-911',
    from: 'CDG',
    to: 'NRT',
    fromCity: 'Paris',
    toCity: 'Tokyo',
    departureTime: '13:00',
    arrivalTime: '09:30',
    duration: 750, // 12h 30m
    stops: 1,
    price: 880,
    seatsAvailable: 4,
    aircraft: 'Airbus A350-1000',
    terminal: 'Terminal 2E',
    gate: 'K32',
    baggage: '40kg Check-in, 8kg Cabin',
    meal: 'Gourmet French/Japanese Cuisine',
    wifi: 'Complimentary Wi-Fi'
  },
  {
    id: 'FL005',
    airline: 'Skyline Airways',
    flightNumber: 'SA-804',
    from: 'SYD',
    to: 'BKK',
    fromCity: 'Sydney',
    toCity: 'Bangkok',
    departureTime: '16:45',
    arrivalTime: '23:15',
    duration: 510, // 8h 30m
    stops: 0,
    price: 390,
    seatsAvailable: 15,
    aircraft: 'Boeing 787-8',
    terminal: 'Terminal 1',
    gate: 'G04',
    baggage: '30kg Check-in, 7kg Cabin',
    meal: 'Asian & International Menu',
    wifi: 'No Wi-Fi'
  },
  {
    id: 'FL006',
    airline: 'Oceanic Airlines',
    flightNumber: 'OA-112',
    from: 'JFK',
    to: 'SIN',
    fromCity: 'New York',
    toCity: 'Singapore',
    departureTime: '23:30',
    arrivalTime: '06:00',
    duration: 1110, // 18h 30m
    stops: 2,
    price: 1150,
    seatsAvailable: 6,
    aircraft: 'Airbus A350-900ULR',
    terminal: 'Terminal 4',
    gate: 'A03',
    baggage: '30kg Check-in, 7kg Cabin',
    meal: 'Full Dining Service',
    wifi: 'Complimentary High-speed Wi-Fi'
  },
  {
    id: 'FL007',
    airline: 'Pacific Air',
    flightNumber: 'PA-341',
    from: 'SIN',
    to: 'DXB',
    fromCity: 'Singapore',
    toCity: 'Dubai',
    departureTime: '09:40',
    arrivalTime: '13:00',
    duration: 440, // 7h 20m
    stops: 0,
    price: 490,
    seatsAvailable: 14,
    aircraft: 'Boeing 777-200LR',
    terminal: 'Terminal 1',
    gate: 'C18',
    baggage: '30kg Check-in, 7kg Cabin',
    meal: 'Buffet Style Catering',
    wifi: 'Wi-Fi Available'
  },
  {
    id: 'FL008',
    airline: 'Emirates Jet',
    flightNumber: 'EJ-509',
    from: 'LHR',
    to: 'DXB',
    fromCity: 'London',
    toCity: 'Dubai',
    departureTime: '20:15',
    arrivalTime: '06:15',
    duration: 420, // 7h
    stops: 0,
    price: 610,
    seatsAvailable: 9,
    aircraft: 'Airbus A380-800',
    terminal: 'Terminal 4',
    gate: '12',
    baggage: '30kg Check-in, 10kg Cabin',
    meal: 'Pre-ordered Choice Dining',
    wifi: 'Free Messaging App Wi-Fi'
  },
  {
    id: 'FL009',
    airline: 'Oceanic Airlines',
    flightNumber: 'OA-323',
    from: 'JFK',
    to: 'LHR',
    fromCity: 'New York',
    toCity: 'London',
    departureTime: '18:30',
    arrivalTime: '06:30',
    duration: 420, // 7h
    stops: 0,
    price: 540,
    seatsAvailable: 18,
    aircraft: 'Boeing 767-400ER',
    terminal: 'Terminal 8',
    gate: '45',
    baggage: '23kg Check-in, 7kg Cabin',
    meal: 'Hot Breakfast Provided',
    wifi: 'Paid High-speed Internet'
  },
  {
    id: 'FL010',
    airline: 'Pacific Air',
    flightNumber: 'PA-202',
    from: 'NRT',
    to: 'CDG',
    fromCity: 'Tokyo',
    toCity: 'Paris',
    departureTime: '21:55',
    arrivalTime: '04:15',
    duration: 860, // 14h 20m
    stops: 1,
    price: 920,
    seatsAvailable: 5,
    aircraft: 'Boeing 777-300ER',
    terminal: 'Terminal 1',
    gate: '28A',
    baggage: '30kg Check-in, 7kg Cabin',
    meal: 'Complimentary Drinks & Snacks',
    wifi: 'Wi-Fi Onboard'
  },
  {
    id: 'FL011',
    airline: 'Skyline Airways',
    flightNumber: 'SA-502',
    from: 'BKK',
    to: 'SYD',
    fromCity: 'Bangkok',
    toCity: 'Sydney',
    departureTime: '19:10',
    arrivalTime: '07:30',
    duration: 560, // 9h 20m
    stops: 0,
    price: 410,
    seatsAvailable: 20,
    aircraft: 'Airbus A330-300',
    terminal: 'Terminal E',
    gate: 'E7',
    baggage: '30kg Check-in, 7kg Cabin',
    meal: 'Complimentary Meals',
    wifi: 'No Wi-Fi'
  },
  {
    id: 'FL012',
    airline: 'Emirates Jet',
    flightNumber: 'EJ-119',
    from: 'SIN',
    to: 'JFK',
    fromCity: 'Singapore',
    toCity: 'New York',
    departureTime: '11:50',
    arrivalTime: '19:25',
    duration: 1055, // 17h 35m
    stops: 1,
    price: 1200,
    seatsAvailable: 2,
    aircraft: 'Airbus A350-900',
    terminal: 'Terminal 3',
    gate: 'B10',
    baggage: '35kg Check-in, 10kg Cabin',
    meal: 'Premium Dining Options',
    wifi: 'Complimentary Wi-Fi'
  }
];

// Helper to check current path depth
const isSubPage = window.location.pathname.includes('/pages/');

// Path helper for relative links
const getRelativePath = (target) => {
  if (isSubPage) {
    if (target.startsWith('pages/')) {
      return target.replace('pages/', '');
    }
    if (target === 'index.html') {
      return '../index.html';
    }
    return target;
  } else {
    return target;
  }
};

// Local Storage Helper
const Storage = {
  get: (key, defaultValue = null) => {
    try {
      const value = localStorage.getItem(`FlightBooking_${key}`);
      return value ? JSON.parse(value) : defaultValue;
    } catch (e) {
      console.error('Error reading localStorage', e);
      return defaultValue;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(`FlightBooking_${key}`, JSON.stringify(value));
    } catch (e) {
      console.error('Error writing localStorage', e);
    }
  }
};

// Toast Notifications Function
const showToast = (message, type = 'success') => {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  // Icon based on type
  const checkIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`;
  const errorIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>`;
  
  toast.innerHTML = `
    ${type === 'success' ? checkIcon : errorIcon}
    <span>${message}</span>
  `;

  container.appendChild(toast);
  
  // Trigger entry animation
  setTimeout(() => toast.classList.add('show'), 10);

  // Auto remove toast
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
};

// Load Saved App State
const initAppState = () => {
  AppState.theme = Storage.get('theme', 'light');
  AppState.recentSearches = Storage.get('recentSearches', []);
  AppState.favorites = Storage.get('favorites', []);
  AppState.currentSearch = Storage.get('currentSearch', null);
  AppState.selectedFlight = Storage.get('selectedFlight', null);
  AppState.selectedSeats = Storage.get('selectedSeats', []);
  AppState.passengerDetails = Storage.get('passengerDetails', null);
  AppState.bookings = Storage.get('bookings', []);
  
  // Apply current theme
  if (AppState.theme === 'dark') {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }
};

// Initialize Application UI
document.addEventListener('DOMContentLoaded', () => {
  initAppState();
  
  // Toast container setup
  if (!document.getElementById('toast-container')) {
    const toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  // Header scroll detection
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Back to top button
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile hamburger menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
    // Close mobile menu on clicking any link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
      });
    });
  }

  // Theme Toggle Logic
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      AppState.theme = isDark ? 'dark' : 'light';
      Storage.set('theme', AppState.theme);
      showToast(`Switched to ${AppState.theme} mode!`);
    });
  }

  // Scroll Animations using IntersectionObserver
  const animatedElements = document.querySelectorAll('.animate');
  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(el => observer.observe(el));
  }

  // Special Offer Countdown Timer
  const countdownEl = document.getElementById('countdown-timer');
  if (countdownEl) {
    // Generate an expiration time (e.g., 2 hours, 14 minutes, 45 seconds from loading)
    let expirationTime = sessionStorage.getItem('offerExpiration');
    if (!expirationTime) {
      expirationTime = new Date().getTime() + (2 * 60 * 60 * 1000) + (14 * 60 * 1000) + (45 * 1000);
      sessionStorage.setItem('offerExpiration', expirationTime);
    }
    
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = expirationTime - now;
      
      if (distance < 0) {
        countdownEl.innerHTML = "OFFER EXPIRED";
        clearInterval(timerInterval);
        return;
      }
      
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      countdownEl.innerHTML = `Expires in: <strong>${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s</strong>`;
    };
    
    updateCountdown();
    const timerInterval = setInterval(updateCountdown, 1000);
  }

  // Dispatch page-specific logic
  const bodyId = document.body.id;
  switch (bodyId) {
    case 'page-home':
      initHomePage();
      break;
    case 'page-flights':
      initFlightsPage();
      break;
    case 'page-seat-selection':
      initSeatSelectionPage();
      break;
    case 'page-booking':
      initBookingPage();
      break;
    case 'page-my-bookings':
      initMyBookingsPage();
      break;
    case 'page-contact':
      initContactPage();
      break;
    default:
      break;
  }
});

/* ==========================================
   PAGE-SPECIFIC INITIALIZATIONS
   ========================================== */

// --- 1. HOME PAGE LOGIC ---
const initHomePage = () => {
  // Setup Search Form Type Toggles (One Way / Round Trip)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const returnDateGroup = document.getElementById('return-date-group');
  const returnInput = document.getElementById('return-date');
  let tripType = 'oneway';

  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      tripType = btn.dataset.type;
      
      if (tripType === 'roundtrip') {
        returnDateGroup.style.display = 'flex';
        returnInput.setAttribute('required', 'true');
      } else {
        returnDateGroup.style.display = 'none';
        returnInput.removeAttribute('required');
        returnInput.value = '';
      }
    });
  });

  // Limit date selectors to today and onwards
  const today = new Date().toISOString().split('T')[0];
  const departureInput = document.getElementById('dep-date');
  if (departureInput) departureInput.min = today;
  if (returnInput) returnInput.min = today;

  if (departureInput) {
    departureInput.addEventListener('change', () => {
      if (returnInput) returnInput.min = departureInput.value;
    });
  }

  // Handle Search Submission
  const searchForm = document.getElementById('flight-search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const from = document.getElementById('from-airport').value;
      const to = document.getElementById('to-airport').value;
      const depDate = departureInput.value;
      const retDate = returnInput ? returnInput.value : '';
      const passengers = parseInt(document.getElementById('passengers').value) || 1;
      const travelClass = document.getElementById('travel-class').value;

      // Validations
      if (from === to) {
        showToast('Source and Destination airports cannot be the same.', 'error');
        return;
      }

      if (passengers < 1 || passengers > 9) {
        showToast('Passenger count must be between 1 and 9.', 'error');
        return;
      }

      if (tripType === 'roundtrip' && retDate && new Date(retDate) < new Date(depDate)) {
        showToast('Return date must be after departure date.', 'error');
        return;
      }

      // Save search parameters
      const currentSearch = {
        tripType,
        from,
        to,
        depDate,
        retDate,
        passengers,
        travelClass
      };
      
      AppState.currentSearch = currentSearch;
      Storage.set('currentSearch', currentSearch);

      // Save to recent searches
      let recent = AppState.recentSearches.filter(s => !(s.from === from && s.to === to));
      recent.unshift(currentSearch);
      recent = recent.slice(0, 3); // keep last 3
      AppState.recentSearches = recent;
      Storage.set('recentSearches', recent);

      // Show loading and redirect
      const loader = document.getElementById('loading-screen');
      if (loader) {
        loader.classList.add('show');
        setTimeout(() => {
          window.location.href = getRelativePath('pages/flights.html');
        }, 1200);
      } else {
        window.location.href = getRelativePath('pages/flights.html');
      }
    });
  }

  // Accordion FAQ implementation
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const active = document.querySelector('.faq-item.active');
      if (active && active !== q.parentElement) {
        active.classList.remove('active');
      }
      q.parentElement.classList.toggle('active');
    });
  });
};

// --- 2. FLIGHTS LIST PAGE LOGIC ---
const initFlightsPage = () => {
  const searchParams = Storage.get('currentSearch');
  const resultsContainer = document.getElementById('flights-results-container');
  const summaryFrom = document.getElementById('summary-from');
  const summaryTo = document.getElementById('summary-to');
  const summaryDetails = document.getElementById('summary-details');

  if (!searchParams) {
    if (resultsContainer) {
      resultsContainer.innerHTML = `
        <div class="empty-state">
          <h3>No Active Flight Search</h3>
          <p>Please return to the home page to start booking.</p>
          <a href="../index.html" class="btn btn-primary" style="margin-top:16px;">Go Home</a>
        </div>
      `;
    }
    return;
  }

  // Fill in search summary details
  if (summaryFrom) summaryFrom.textContent = searchParams.from;
  if (summaryTo) summaryTo.textContent = searchParams.to;
  if (summaryDetails) {
    const formattedDate = new Date(searchParams.depDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const passengersText = `${searchParams.passengers} Passenger${searchParams.passengers > 1 ? 's' : ''}`;
    const classText = searchParams.travelClass.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase());
    summaryDetails.textContent = `${formattedDate} • ${passengersText} • ${classText} • ${searchParams.tripType === 'roundtrip' ? 'Round Trip' : 'One Way'}`;
  }

  // Pre-fill filter fields if they exist
  const filterFrom = document.getElementById('filter-search-from');
  const filterTo = document.getElementById('filter-search-to');
  if (filterFrom) filterFrom.value = searchParams.from;
  if (filterTo) filterTo.value = searchParams.to;

  // Render Flights Logic
  let flights = FlightDatabase.filter(f => 
    f.from.toLowerCase() === searchParams.from.toLowerCase() && 
    f.to.toLowerCase() === searchParams.to.toLowerCase()
  );

  // If no direct routes in database, generate a few mock dynamic flights to keep it robust and responsive
  if (flights.length === 0) {
    const fromCity = searchParams.from.toUpperCase();
    const toCity = searchParams.to.toUpperCase();
    flights = [
      {
        id: 'DYN001',
        airline: 'Skyline Airways',
        flightNumber: 'SA-' + Math.floor(100 + Math.random() * 900),
        from: fromCity,
        to: toCity,
        fromCity: fromCity,
        toCity: toCity,
        departureTime: '06:15',
        arrivalTime: '11:30',
        duration: 315,
        stops: 0,
        price: 320,
        seatsAvailable: 15,
        aircraft: 'Airbus A320neo',
        terminal: 'Terminal 1',
        gate: '12A',
        baggage: '23kg Check-in, 7kg Cabin',
        meal: 'Snacks & Drinks',
        wifi: 'No Wi-Fi'
      },
      {
        id: 'DYN002',
        airline: 'Emirates Jet',
        flightNumber: 'EJ-' + Math.floor(100 + Math.random() * 900),
        from: fromCity,
        to: toCity,
        fromCity: fromCity,
        toCity: toCity,
        departureTime: '13:40',
        arrivalTime: '21:10',
        duration: 450,
        stops: 1,
        price: 490,
        seatsAvailable: 7,
        aircraft: 'Boeing 787 Dreamliner',
        terminal: 'Terminal 3',
        gate: 'C09',
        baggage: '30kg Check-in, 7kg Cabin',
        meal: 'Complimentary Hot Meal',
        wifi: 'Wi-Fi Available'
      },
      {
        id: 'DYN003',
        airline: 'Oceanic Airlines',
        flightNumber: 'OA-' + Math.floor(100 + Math.random() * 900),
        from: fromCity,
        to: toCity,
        fromCity: fromCity,
        toCity: toCity,
        departureTime: '22:10',
        arrivalTime: '08:50',
        duration: 640,
        stops: 2,
        price: 280,
        seatsAvailable: 3,
        aircraft: 'Airbus A330',
        terminal: 'Terminal 2',
        gate: 'B18',
        baggage: '20kg Check-in, 5kg Cabin',
        meal: 'Pre-purchase Meal Option',
        wifi: 'Paid Wi-Fi Available'
      }
    ];
  }

  // Adjust price base on travel class multiplier
  let classMultiplier = 1;
  if (searchParams.travelClass === 'premium-economy') classMultiplier = 1.25;
  if (searchParams.travelClass === 'business') classMultiplier = 2.0;
  if (searchParams.travelClass === 'first-class') classMultiplier = 3.5;

  flights = flights.map(f => {
    return { ...f, price: Math.round(f.price * classMultiplier) };
  });

  const favorites = Storage.get('favorites', []);

  // Render Function
  const renderFlightCards = (flightList) => {
    if (!resultsContainer) return;
    
    if (flightList.length === 0) {
      resultsContainer.innerHTML = `
        <div class="empty-state">
          <h3>No Flights Found</h3>
          <p>Try adjusting your search filters or dates.</p>
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = '';
    
    flightList.forEach(f => {
      const isFav = favorites.includes(f.id);
      
      const card = document.createElement('div');
      card.className = 'flight-card glass animate active';
      card.dataset.id = f.id;
      
      // Compute hours and mins for display
      const durationHours = Math.floor(f.duration / 60);
      const durationMins = f.duration % 60;
      const stopsText = f.stops === 0 ? 'Direct' : f.stops === 1 ? '1 Stop' : `${f.stops} Stops`;
      
      card.innerHTML = `
        <div class="flight-card-main">
          <div class="airline-info">
            <div class="airline-logo-box">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <div class="airline-name">${f.airline}</div>
              <div class="flight-no">${f.flightNumber} • ${f.aircraft}</div>
            </div>
          </div>
          <div class="flight-schedule">
            <div class="time-block departure">
              <div class="time">${f.departureTime}</div>
              <div class="airport">${f.from}</div>
            </div>
            <div class="duration-block">
              <div class="duration-time">${durationHours}h ${durationMins}m</div>
              <div class="flight-line">
                <span class="dot"></span>
                <span class="line"></span>
                <span class="dot"></span>
              </div>
              <div class="stops-count">${stopsText}</div>
            </div>
            <div class="time-block arrival">
              <div class="time">${f.arrivalTime}</div>
              <div class="airport">${f.to}</div>
            </div>
          </div>
          <div class="flight-pricing">
            <div class="price">$${f.price}</div>
            <div class="seats-left">${f.seatsAvailable} seats remaining</div>
            <div class="card-buttons">
              <button class="btn btn-primary select-flight-btn">Book Now</button>
              <button class="btn btn-secondary favorite-btn ${isFav ? 'active' : ''}" title="Add to Favorites">
                <svg xmlns="http://www.w3.org/2000/svg" fill="${isFav ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div class="flight-details-drawer">
          <div class="details-grid">
            <div><strong>Terminal:</strong> ${f.terminal}</div>
            <div><strong>Boarding Gate:</strong> ${f.gate}</div>
            <div><strong>Baggage Limit:</strong> ${f.baggage}</div>
            <div><strong>Meals:</strong> ${f.meal}</div>
            <div><strong>Wi-Fi connectivity:</strong> ${f.wifi}</div>
            <div class="toggle-details">View Details</div>
          </div>
        </div>
      `;
      
      // Details toggle handler
      const toggleBtn = card.querySelector('.toggle-details');
      const detailsDrawer = card.querySelector('.flight-details-drawer');
      toggleBtn.addEventListener('click', () => {
        detailsDrawer.classList.toggle('expanded');
        toggleBtn.textContent = detailsDrawer.classList.contains('expanded') ? 'Hide Details' : 'View Details';
      });

      // Favorite toggle handler
      const favBtn = card.querySelector('.favorite-btn');
      favBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const favs = Storage.get('favorites', []);
        if (favs.includes(f.id)) {
          const index = favs.indexOf(f.id);
          favs.splice(index, 1);
          favBtn.classList.remove('active');
          favBtn.querySelector('svg').setAttribute('fill', 'none');
          showToast('Flight removed from favorites', 'error');
        } else {
          favs.push(f.id);
          favBtn.classList.add('active');
          favBtn.querySelector('svg').setAttribute('fill', 'currentColor');
          showToast('Flight added to favorites!');
        }
        Storage.set('favorites', favs);
        AppState.favorites = favs;
      });

      // Select flight handler
      const selectBtn = card.querySelector('.select-flight-btn');
      selectBtn.addEventListener('click', () => {
        AppState.selectedFlight = f;
        Storage.set('selectedFlight', f);
        
        // Reset selected seats
        AppState.selectedSeats = [];
        Storage.set('selectedSeats', []);
        
        window.location.href = 'seat-selection.html';
      });

      resultsContainer.appendChild(card);
    });
  };

  // Perform search initial render
  renderFlightCards(flights);

  // Filter Event Handlers
  const priceRange = document.getElementById('price-range');
  const priceVal = document.getElementById('price-val');
  const filterAirlines = document.querySelectorAll('input[name="airline"]');
  const filterStops = document.querySelectorAll('input[name="stops"]');
  const sortBySelect = document.getElementById('sort-by');

  const applyFilters = () => {
    let filtered = [...flights];

    // Filter by Search parameters (if filter sidebar has options)
    const searchFromVal = filterFrom ? filterFrom.value.toUpperCase() : '';
    const searchToVal = filterTo ? filterTo.value.toUpperCase() : '';
    if (searchFromVal && searchToVal) {
      filtered = filtered.filter(f => f.from.includes(searchFromVal) && f.to.includes(searchToVal));
    }

    // Filter by Price
    if (priceRange) {
      const maxPrice = parseInt(priceRange.value);
      if (priceVal) priceVal.textContent = `$${maxPrice}`;
      filtered = filtered.filter(f => f.price <= maxPrice);
    }

    // Filter by Airline
    const selectedAirlines = Array.from(filterAirlines)
      .filter(cb => cb.checked)
      .map(cb => cb.value.toLowerCase());
    
    if (selectedAirlines.length > 0) {
      filtered = filtered.filter(f => selectedAirlines.includes(f.airline.toLowerCase()));
    }

    // Filter by Stops
    const selectedStops = Array.from(filterStops)
      .filter(cb => cb.checked)
      .map(cb => parseInt(cb.value));

    if (selectedStops.length > 0) {
      filtered = filtered.filter(f => selectedStops.includes(f.stops));
    }

    // Sorting
    if (sortBySelect) {
      const sortBy = sortBySelect.value;
      if (sortBy === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'duration-fast') {
        filtered.sort((a, b) => a.duration - b.duration);
      } else if (sortBy === 'dep-early') {
        filtered.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
      }
    }

    renderFlightCards(filtered);
  };

  if (priceRange) priceRange.addEventListener('input', applyFilters);
  filterAirlines.forEach(cb => cb.addEventListener('change', applyFilters));
  filterStops.forEach(cb => cb.addEventListener('change', applyFilters));
  if (sortBySelect) sortBySelect.addEventListener('change', applyFilters);
  
  const searchFilterBtn = document.getElementById('apply-search-filter');
  if (searchFilterBtn) {
    searchFilterBtn.addEventListener('click', applyFilters);
  }
};

// --- 3. SEAT SELECTION PAGE LOGIC ---
const initSeatSelectionPage = () => {
  const selectedFlight = Storage.get('selectedFlight');
  const searchParams = Storage.get('currentSearch');
  
  if (!selectedFlight || !searchParams) {
    window.location.href = '../index.html';
    return;
  }

  const seatMap = document.getElementById('seat-map-grid');
  const flightDetailsBrief = document.getElementById('flight-details-brief');
  const selectedSeatsCount = document.getElementById('selected-seats-count');
  const selectedSeatsList = document.getElementById('selected-seats-list');
  const seatChargesTotal = document.getElementById('seat-charges-total');
  const checkoutBtn = document.getElementById('confirm-seats-btn');

  // Load flight summary
  if (flightDetailsBrief) {
    flightDetailsBrief.innerHTML = `
      <h3>${selectedFlight.airline} - ${selectedFlight.flightNumber}</h3>
      <p>${selectedFlight.fromCity} (${selectedFlight.from}) &rarr; ${selectedFlight.toCity} (${selectedFlight.to})</p>
      <p>Class selected: <strong>${searchParams.travelClass.replace('-', ' ')}</strong></p>
    `;
  }

  // Generate airplane layout configuration
  // Grid layout: 12 rows, A B | C D | E F
  const numRows = 12;
  const columns = ['A', 'B', 'C', 'D', 'E', 'F'];
  
  // A seat is available, reserved, or selected.
  // Pre-seed some reserved seats to make it look active
  const seedReserved = ['1A', '2F', '3C', '4D', '5B', '6E', '8C', '10A', '12F'];
  let currentSelection = [];

  const renderSeatGrid = () => {
    if (!seatMap) return;
    seatMap.innerHTML = '';

    for (let r = 1; r <= numRows; r++) {
      // Row Label
      const rowLabelLeft = document.createElement('div');
      rowLabelLeft.className = 'seat-row-number';
      rowLabelLeft.textContent = r;
      seatMap.appendChild(rowLabelLeft);

      // Seats A-F
      columns.forEach((col, idx) => {
        // Add Aisle Spacer
        if (idx === 2 || idx === 4) {
          const spacer = document.createElement('div');
          spacer.className = 'seat-aisle-spacer';
          seatMap.appendChild(spacer);
        }

        const seatId = `${r}${col}`;
        const seatBtn = document.createElement('button');
        seatBtn.className = 'seat-btn';
        seatBtn.dataset.id = seatId;
        
        // Define seat types
        let seatType = 'middle';
        if (col === 'A' || col === 'F') seatType = 'window';
        if (col === 'C' || col === 'D') seatType = 'aisle';
        if (r === 6) seatType = 'exit';

        seatBtn.classList.add(`seat-${seatType}`);
        seatBtn.title = `Seat ${seatId} (${seatType.toUpperCase()})`;

        // Status assignment
        if (seedReserved.includes(seatId)) {
          seatBtn.classList.add('reserved');
          seatBtn.disabled = true;
        } else if (currentSelection.includes(seatId)) {
          seatBtn.classList.add('selected');
        } else {
          seatBtn.classList.add('available');
        }

        seatBtn.addEventListener('click', () => {
          toggleSeatSelection(seatId, seatType);
        });

        seatMap.appendChild(seatBtn);
      });

      // Row Label Right
      const rowLabelRight = document.createElement('div');
      rowLabelRight.className = 'seat-row-number';
      rowLabelRight.textContent = r;
      seatMap.appendChild(rowLabelRight);
    }
  };

  const toggleSeatSelection = (seatId, seatType) => {
    const idx = currentSelection.indexOf(seatId);
    
    if (idx > -1) {
      // Unselect
      currentSelection.splice(idx, 1);
      showToast(`Seat ${seatId} unselected`, 'error');
    } else {
      // Check passenger counts limit
      if (currentSelection.length >= searchParams.passengers) {
        showToast(`You can only select up to ${searchParams.passengers} seats (for ${searchParams.passengers} passenger${searchParams.passengers > 1 ? 's' : ''}).`, 'error');
        return;
      }
      
      // Select
      currentSelection.push(seatId);
      showToast(`Seat ${seatId} selected successfully!`);
    }

    updateSeatInfo();
    renderSeatGrid();
  };

  const calculateSeatCharges = () => {
    let total = 0;
    currentSelection.forEach(seat => {
      const row = parseInt(seat);
      const col = seat.charAt(seat.length - 1);
      
      // Charges system:
      // Exit row (Row 6): +$40
      // Window (A/F): +$15
      // Aisle (C/D): +$10
      // First class rows (1-2): +$150
      // Business class rows (3-4): +$80
      if (row === 6) total += 40;
      else if (col === 'A' || col === 'F') total += 15;
      else if (col === 'C' || col === 'D') total += 10;

      if (row <= 2) total += 150;
      else if (row <= 4) total += 80;
    });
    return total;
  };

  const updateSeatInfo = () => {
    if (selectedSeatsCount) selectedSeatsCount.textContent = currentSelection.length;
    if (selectedSeatsList) {
      selectedSeatsList.textContent = currentSelection.length > 0 ? currentSelection.join(', ') : 'None';
    }
    
    const charges = calculateSeatCharges();
    if (seatChargesTotal) seatChargesTotal.textContent = `$${charges}`;

    if (checkoutBtn) {
      // Only enable if matches passenger count
      checkoutBtn.disabled = currentSelection.length !== searchParams.passengers;
    }
  };

  updateSeatInfo();
  renderSeatGrid();

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (currentSelection.length !== searchParams.passengers) {
        showToast('Please select seats for all passengers to proceed.', 'error');
        return;
      }
      Storage.set('selectedSeats', currentSelection);
      Storage.set('seatCharges', calculateSeatCharges());
      window.location.href = 'booking.html';
    });
  }
};

// --- 4. BOOKING DETAILS & FARE SUMMARY PAGE ---
const initBookingPage = () => {
  const selectedFlight = Storage.get('selectedFlight');
  const searchParams = Storage.get('currentSearch');
  const selectedSeats = Storage.get('selectedSeats');
  const seatCharges = Storage.get('seatCharges', 0);

  if (!selectedFlight || !searchParams || !selectedSeats) {
    window.location.href = '../index.html';
    return;
  }

  // Load Summaries
  const flightSummaryEl = document.getElementById('booking-flight-summary');
  if (flightSummaryEl) {
    flightSummaryEl.innerHTML = `
      <div class="booking-ticket-strip">
        <h3>${selectedFlight.airline}</h3>
        <p>${selectedFlight.flightNumber} • ${selectedFlight.aircraft}</p>
        <hr style="border:0; border-top:1px dashed var(--surface-border); margin:12px 0;">
        <div style="display:flex; justify-content:space-between;">
          <div>
            <strong>Departure</strong><br>
            ${selectedFlight.departureTime} • Terminal ${selectedFlight.terminal.replace(/\D/g, '') || '3'}<br>
            ${selectedFlight.fromCity} (${selectedFlight.from})
          </div>
          <div>
            <strong>Arrival</strong><br>
            ${selectedFlight.arrivalTime}<br>
            ${selectedFlight.toCity} (${selectedFlight.to})
          </div>
        </div>
        <p style="margin-top:12px; font-size:0.9rem; color:var(--text-muted);">
          Seats selected: <strong>${selectedSeats.join(', ')}</strong> (${searchParams.travelClass.replace('-', ' ')})
        </p>
      </div>
    `;
  }

  // Dynamic Passenger Forms generation based on passenger count
  const passengerContainer = document.getElementById('passenger-forms-container');
  if (passengerContainer) {
    passengerContainer.innerHTML = '';
    for (let i = 1; i <= searchParams.passengers; i++) {
      const fieldset = document.createElement('div');
      fieldset.className = 'passenger-fieldset glass animate active';
      fieldset.style.marginBottom = '24px';
      fieldset.style.padding = '24px';
      fieldset.style.borderRadius = 'var(--radius-md)';
      
      fieldset.innerHTML = `
        <h3 style="margin-bottom: 16px; color: var(--primary);">Passenger #${i} Details</h3>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:16px;">
          <div class="form-group">
            <label>Full Name *</label>
            <input type="text" class="form-control p-name" placeholder="Enter Full Name" required>
            <span class="error-message">Name is required</span>
          </div>
          <div class="form-group">
            <label>Passport Number *</label>
            <input type="text" class="form-control p-passport" placeholder="Enter Passport No" required>
            <span class="error-message">Invalid Passport (e.g. A1234567)</span>
          </div>
          <div class="form-group">
            <label>Date of Birth *</label>
            <input type="date" class="form-control p-dob" max="${new Date().toISOString().split('T')[0]}" required>
            <span class="error-message">Invalid date of birth</span>
          </div>
          <div class="form-group">
            <label>Nationality *</label>
            <input type="text" class="form-control p-nationality" placeholder="e.g. American" required>
            <span class="error-message">Nationality is required</span>
          </div>
          <div class="form-group">
            <label>Gender *</label>
            <select class="form-control p-gender" required style="padding-left:14px;">
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <span class="error-message">Please select gender</span>
          </div>
        </div>
      `;
      passengerContainer.appendChild(fieldset);
    }
  }

  // Fare calculations
  const baseFareVal = document.getElementById('base-fare');
  const seatChargesVal = document.getElementById('seat-charges');
  const baggageChargesVal = document.getElementById('baggage-charges');
  const taxesVal = document.getElementById('taxes-charges');
  const discountVal = document.getElementById('discount-charges');
  const totalVal = document.getElementById('total-amount');

  // Base pricing details
  const passengersCount = searchParams.passengers;
  const baseFareTotal = selectedFlight.price * passengersCount;
  
  let baggageFee = 0;
  let taxFee = Math.round(baseFareTotal * 0.12); // 12% tax
  let discountFee = 0;
  let appliedPromo = null;

  const updateFareSummary = () => {
    if (baseFareVal) baseFareVal.textContent = `$${baseFareTotal}`;
    if (seatChargesVal) seatChargesVal.textContent = `$${seatCharges}`;
    if (baggageChargesVal) baggageChargesVal.textContent = `$${baggageFee}`;
    if (taxesVal) taxesVal.textContent = `$${taxFee}`;
    if (discountVal) discountVal.textContent = `-$${discountFee}`;
    
    const grandTotal = baseFareTotal + seatCharges + baggageFee + taxFee - discountFee;
    if (totalVal) totalVal.textContent = `$${grandTotal}`;
  };

  // Baggage handlers
  const baggageSelect = document.getElementById('baggage-option');
  if (baggageSelect) {
    baggageSelect.addEventListener('change', () => {
      const option = baggageSelect.value;
      if (option === 'extra-15') baggageFee = 40 * passengersCount;
      else if (option === 'extra-30') baggageFee = 75 * passengersCount;
      else baggageFee = 0;
      updateFareSummary();
    });
  }

  // Promo Code Validation
  const promoInput = document.getElementById('promo-code');
  const applyPromoBtn = document.getElementById('apply-promo-btn');
  const promoStatus = document.getElementById('promo-status');

  if (applyPromoBtn) {
    applyPromoBtn.addEventListener('click', () => {
      const code = promoInput.value.toUpperCase().trim();
      let percent = 0;

      // Offers definitions
      if (code === 'STUDENT10') {
        percent = 10;
        appliedPromo = 'Student Discount';
      } else if (code === 'FESTIVE15') {
        percent = 15;
        appliedPromo = 'Festival Offer';
      } else if (code === 'FAMILY12' && passengersCount >= 3) {
        percent = 12;
        appliedPromo = 'Family Discount';
      } else if (code === 'CARD10') {
        percent = 10;
        appliedPromo = 'Credit Card Offer';
      } else if (code === 'EARLY05') {
        percent = 5;
        appliedPromo = 'Early Bird Offer';
      } else {
        if (code === 'FAMILY12' && passengersCount < 3) {
          promoStatus.innerHTML = '<span style="color:var(--error);">FAMILY12 requires at least 3 passengers.</span>';
        } else {
          promoStatus.innerHTML = '<span style="color:var(--error);">Invalid Promo Code</span>';
        }
        discountFee = 0;
        updateFareSummary();
        return;
      }

      discountFee = Math.round(baseFareTotal * (percent / 100));
      promoStatus.innerHTML = `<span style="color:var(--success);">${appliedPromo} (${percent}%) Applied!</span>`;
      showToast('Offer applied successfully!');
      updateFareSummary();
    });
  }

  // Set initial calculation
  updateFareSummary();

  // Booking Form Submission validation & execution
  const checkoutForm = document.getElementById('booking-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Form validation
      let isValid = true;

      // Contact details
      const cEmail = document.getElementById('contact-email');
      const cPhone = document.getElementById('contact-phone');
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^\+?[0-9\s-]{8,15}$/;

      if (cEmail && !emailRegex.test(cEmail.value)) {
        cEmail.classList.add('error');
        isValid = false;
      } else if (cEmail) {
        cEmail.classList.remove('error');
      }

      if (cPhone && !phoneRegex.test(cPhone.value)) {
        cPhone.classList.add('error');
        isValid = false;
      } else if (cPhone) {
        cPhone.classList.remove('error');
      }

      // Passenger Fields validation
      const names = document.querySelectorAll('.p-name');
      const passports = document.querySelectorAll('.p-passport');
      const dobs = document.querySelectorAll('.p-dob');
      const nationalities = document.querySelectorAll('.p-nationality');
      const genders = document.querySelectorAll('.p-gender');
      
      const passDetailsArray = [];
      const passportRegex = /^[a-zA-Z0-9]{6,12}$/;

      for (let i = 0; i < passengersCount; i++) {
        const nameVal = names[i].value.trim();
        const passportVal = passports[i].value.trim();
        const dobVal = dobs[i].value;
        const natVal = nationalities[i].value.trim();
        const genVal = genders[i].value;

        if (nameVal.length < 3) {
          names[i].classList.add('error');
          isValid = false;
        } else {
          names[i].classList.remove('error');
        }

        if (!passportRegex.test(passportVal)) {
          passports[i].classList.add('error');
          isValid = false;
        } else {
          passports[i].classList.remove('error');
        }

        if (!dobVal || new Date(dobVal) > new Date()) {
          dobs[i].classList.add('error');
          isValid = false;
        } else {
          dobs[i].classList.remove('error');
        }

        if (!natVal) {
          nationalities[i].classList.add('error');
          isValid = false;
        } else {
          nationalities[i].classList.remove('error');
        }

        if (!genVal) {
          genders[i].classList.add('error');
          isValid = false;
        } else {
          genders[i].classList.remove('error');
        }

        if (isValid) {
          passDetailsArray.push({
            name: nameVal,
            passport: passportVal,
            dob: dobVal,
            nationality: natVal,
            gender: genVal
          });
        }
      }

      if (!isValid) {
        showToast('Please correct form errors before booking.', 'error');
        return;
      }

      // Generate Booking
      const bookingId = 'FL-' + Math.floor(100000 + Math.random() * 900000);
      const grandTotal = baseFareTotal + seatCharges + baggageFee + taxFee - discountFee;
      
      const newBooking = {
        bookingId,
        flight: selectedFlight,
        searchParams,
        seats: selectedSeats,
        passengers: passDetailsArray,
        baseFare: baseFareTotal,
        seatCharges,
        baggageCharges: baggageFee,
        taxes: taxFee,
        discount: discountFee,
        total: grandTotal,
        promoCode: appliedPromo,
        contactEmail: cEmail.value,
        contactPhone: cPhone.value,
        status: 'Confirmed',
        bookingDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      // Add to bookings array in Local Storage
      const allBookings = Storage.get('bookings', []);
      allBookings.push(newBooking);
      Storage.set('bookings', allBookings);

      // Save Last Booking for quick display
      Storage.set('lastBooking', newBooking);

      // Trigger Confirmation Modal Popup
      showBookingConfirmationPopup(newBooking);
    });
  }

  const showBookingConfirmationPopup = (booking) => {
    // Show Modal
    const modalOverlay = document.getElementById('confirmation-modal');
    const modalBody = document.getElementById('modal-booking-details');
    
    if (modalOverlay && modalBody) {
      modalBody.innerHTML = `
        <div style="font-size: 4rem; color: var(--success); margin-bottom: 16px;">&check;</div>
        <h2>Booking Successful!</h2>
        <p style="color: var(--text-muted); margin-bottom: 24px;">Your flight ticket has been confirmed. Confirmation code is below.</p>
        
        <div class="booking-receipt" style="background: var(--background); border: 1px solid var(--surface-border); border-radius: var(--radius-md); padding: 20px; text-align: left; margin-bottom: 24px;">
          <div style="display:flex; justify-content:space-between; margin-bottom: 12px;">
            <span><strong>Booking ID:</strong></span>
            <span style="color:var(--primary); font-weight:700;">${booking.bookingId}</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom: 12px;">
            <span><strong>Airline & Flight:</strong></span>
            <span>${booking.flight.airline} (${booking.flight.flightNumber})</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom: 12px;">
            <span><strong>Departure:</strong></span>
            <span>${booking.flight.fromCity} (${booking.flight.from}) &rarr; ${booking.flight.departureTime}</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom: 12px;">
            <span><strong>Seats:</strong></span>
            <span>${booking.seats.join(', ')} (${booking.searchParams.travelClass.replace('-', ' ')})</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom: 12px;">
            <span><strong>Lead Passenger:</strong></span>
            <span>${booking.passengers[0].name}</span>
          </div>
          <hr style="border:0; border-top:1px dashed var(--surface-border); margin: 12px 0;">
          <div style="display:flex; justify-content:space-between; font-weight:700; font-size:1.1rem;">
            <span>Total Amount Paid:</span>
            <span>$${booking.total}</span>
          </div>
        </div>
        
        <div style="display:flex; gap:12px; justify-content:center;">
          <button class="btn btn-primary" onclick="window.print()">Print Ticket</button>
          <a href="my-bookings.html" class="btn btn-secondary">My Bookings</a>
        </div>
      `;
      modalOverlay.classList.add('show');
      showToast('Booking Confirmed Successfully!', 'success');
    }
  };
};

// --- 5. MY BOOKINGS PAGE LOGIC ---
const initMyBookingsPage = () => {
  const bookingsContainer = document.getElementById('my-bookings-container');
  const bookings = Storage.get('bookings', []);

  if (!bookingsContainer) return;

  const renderBookings = () => {
    if (bookings.length === 0) {
      bookingsContainer.innerHTML = `
        <div class="empty-state glass" style="padding: 60px; text-align: center;">
          <h3 style="font-size:1.8rem; margin-bottom:12px;">No Bookings Found</h3>
          <p style="color:var(--text-muted); margin-bottom:24px;">You have not booked any flight tickets yet. Explore destinations and search flights.</p>
          <a href="../index.html" class="btn btn-primary">Find Flights Now</a>
        </div>
      `;
      return;
    }

    bookingsContainer.innerHTML = '';
    
    // Render bookings from newest to oldest
    [...bookings].reverse().forEach((b, idx) => {
      const ticketCard = document.createElement('div');
      ticketCard.className = `booking-ticket glass animate active ${b.status === 'Cancelled' ? 'cancelled-ticket' : ''}`;
      ticketCard.style.marginBottom = '32px';
      ticketCard.style.borderRadius = 'var(--radius-lg)';
      ticketCard.style.overflow = 'hidden';

      const statusColor = b.status === 'Confirmed' ? 'var(--success)' : 'var(--error)';
      
      ticketCard.innerHTML = `
        <div class="ticket-header" style="background: linear-gradient(135deg, var(--primary), var(--secondary)); color:#ffffff; padding: 20px 32px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
          <div>
            <div style="font-size:0.875rem; text-transform:uppercase; opacity:0.8; font-weight:600;">Flight Ticket Boarding Pass</div>
            <div style="font-size:1.25rem; font-weight:700;">${b.flight.airline} &bull; ${b.flight.flightNumber}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.875rem; text-transform:uppercase; opacity:0.8; font-weight:600;">Booking ID</div>
            <div style="font-size:1.25rem; font-weight:700; color:var(--accent);">${b.bookingId}</div>
          </div>
        </div>
        
        <div class="ticket-body" style="padding: 32px; display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:24px; position:relative;">
          
          <div>
            <span style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted); font-weight:600;">Departure</span>
            <div style="font-size:1.4rem; font-weight:700; margin-top:4px;">${b.flight.departureTime}</div>
            <div style="font-weight:600; color:var(--primary);">${b.flight.fromCity} (${b.flight.from})</div>
            <span style="font-size:0.85rem; color:var(--text-muted);">Terminal ${b.flight.terminal.replace(/\D/g, '') || '3'}, Gate ${b.flight.gate}</span>
          </div>

          <div style="text-align:center; display:flex; flex-direction:column; justify-content:center; align-items:center;">
            <div style="font-size:0.85rem; color:var(--text-muted); font-weight:600; margin-bottom:4px;">${Math.floor(b.flight.duration/60)}h ${b.flight.duration%60}m</div>
            <div style="width:100%; max-width:120px; border-top:2px dashed var(--surface-border); position:relative; margin-bottom:8px;">
              <svg viewBox="0 0 24 24" fill="none" width="16" height="16" style="position:absolute; top:-9px; left:calc(50% - 8px); color:var(--text-muted); background:var(--surface);">
                <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" fill="currentColor"/>
              </svg>
            </div>
            <span style="font-size:0.8rem; background:var(--background); padding:4px 10px; border-radius:10px;">${b.flight.stops === 0 ? 'Direct' : b.flight.stops + ' Stop(s)'}</span>
          </div>

          <div style="text-align:right;">
            <span style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted); font-weight:600;">Arrival</span>
            <div style="font-size:1.4rem; font-weight:700; margin-top:4px;">${b.flight.arrivalTime}</div>
            <div style="font-weight:600; color:var(--primary);">${b.flight.toCity} (${b.flight.to})</div>
            <span style="font-size:0.85rem; color:var(--text-muted);">${b.flight.wifi}</span>
          </div>
        </div>

        <div style="background:var(--background); padding: 20px 32px; border-top:1px solid var(--surface-border); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
          <div>
            <span style="font-size:0.8rem; color:var(--text-muted); font-weight:600;">PASSENGERS / SEATS</span>
            <div style="font-weight:700; margin-top:4px;">
              ${b.passengers.map(p => p.name).join(', ')} &rarr; <span style="color:var(--secondary);">${b.seats.join(', ')}</span>
            </div>
            <div style="font-size:0.85rem; color:var(--text-muted); margin-top:2px;">Travel Class: ${b.searchParams.travelClass.toUpperCase()}</div>
          </div>
          <div>
            <span style="font-size:0.8rem; color:var(--text-muted); font-weight:600;">STATUS</span>
            <div style="font-weight:700; color:${statusColor}; text-transform:uppercase; margin-top:4px;">${b.status}</div>
          </div>
          <div style="display:flex; gap:12px;">
            <button class="btn btn-secondary print-ticket-btn" data-id="${b.bookingId}">Print</button>
            ${b.status === 'Confirmed' ? `<button class="btn btn-secondary cancel-ticket-btn" style="color:var(--error); border-color:var(--error);" data-id="${b.bookingId}">Cancel</button>` : ''}
          </div>
        </div>
      `;

      // Bind print action
      ticketCard.querySelector('.print-ticket-btn').addEventListener('click', () => {
        window.print();
      });

      // Bind cancel action
      const cancelBtn = ticketCard.querySelector('.cancel-ticket-btn');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
          if (confirm('Are you sure you want to cancel this booking? This action is irreversible.')) {
            cancelBooking(b.bookingId);
          }
        });
      }

      bookingsContainer.appendChild(ticketCard);
    });
  };

  const cancelBooking = (id) => {
    const allBookings = Storage.get('bookings', []);
    const bookingToCancel = allBookings.find(b => b.bookingId === id);
    if (bookingToCancel) {
      bookingToCancel.status = 'Cancelled';
      Storage.set('bookings', allBookings);
      showToast('Booking cancelled successfully!', 'error');
      
      // Re-initialize lists
      initMyBookingsPage();
    }
  };

  renderBookings();
};

// --- 6. CONTACT PAGE LOGIC ---
const initContactPage = () => {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const message = document.getElementById('contact-message').value;

      if (!name || !email || !message) {
        showToast('Please fill out all contact fields.', 'error');
        return;
      }

      showToast('Message sent! Support will contact you shortly.', 'success');
      contactForm.reset();
    });
  }
};
