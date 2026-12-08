/* ==========================================================================
   RAO CARS — Jagatpura, Jaipur
   Curated Jaipur Fleet (6h/12h/24h Slabs & Pre-Book Luxury) + Concierge
   ========================================================================== */

const CONFIG = {
  brandName: 'RAO CARS',
  phoneRaw: '8955264895',
  phoneDisplay: '+91 89552 64895',
  whatsappNumber: '918955264895',
  bookingEmail: 'raocarsjpr@gmail.com',
  officeAddress: 'Jagatpura, Jaipur, Rajasthan 302017',
};

const FLEET = [
  {
    id: 'range-rover-velar',
    index: '01',
    name: 'Range Rover Velar',
    category: 'luxury',
    categoryLabel: 'Flagship Luxury SUV',
    badge: 'Pre-Book Only',
    image: 'assets/cars/range-rover-velar.jpg',
    transmission: 'Automatic AWD',
    fuel: 'Petrol / Diesel',
    seats: '5 Seats',
    preBookOnly: true,
    preBookTitle: 'Price on Pre-Booking',
    preBookNote: 'Custom tariff shared according to your pre-booking dates & occasion.',
    summary:
      'Minimalist British architectural design with commanding road presence for luxury weddings, palace resorts, and high-profile Jaipur arrivals.',
    highlights: [
      'Tariff shared on Pre-Booking Inquiry',
      'Flush Deployable Door Handles',
      'Meridian Signature Audio & Panoramic Sunroof',
      'White-Glove Chauffeur Available',
    ],
  },
  {
    id: 'mercedes-e-class',
    index: '02',
    name: 'Mercedes-Benz E-Class',
    category: 'luxury',
    categoryLabel: 'Executive Sedan',
    badge: 'Pre-Book Only',
    image: 'assets/cars/mercedes-e-class.jpg',
    transmission: '9G-Tronic Auto',
    fuel: 'Petrol / Diesel',
    seats: '5 Seats',
    preBookOnly: true,
    preBookTitle: 'Price on Pre-Booking',
    preBookNote: 'Custom tariff shared according to your pre-booking dates & itinerary.',
    summary:
      'Long-wheelbase rear cabin comfort tailored for Jaipur corporate leaders, airport VIP pickups, and understated wedding entries.',
    highlights: [
      'Tariff shared on Pre-Booking Inquiry',
      'Burmester Surround Sound',
      'Reclining Executive Rear Seats',
      'JAI Airport Meet & Greet Ready',
    ],
  },
  {
    id: 'fortuner-legender',
    index: '03',
    name: 'Toyota Fortuner Legender',
    category: 'suv',
    categoryLabel: 'Signature SUV',
    badge: 'Most Requested',
    image: 'assets/cars/fortuner-legender.jpg',
    transmission: '6-Speed Automatic',
    fuel: '4x2 / 4x4 Diesel',
    seats: '7 Seats',
    packages: [
      { label: '6 Hours', price: '₹5,500' },
      { label: '12 Hours', price: '₹9,500' },
      { label: '24 Hours', price: '₹14,000' },
    ],
    summary:
      'Rajasthan’s benchmark full-size SUV for effortless highway cruising to Udaipur, Jodhpur, Ranthambore, and grand Jaipur events.',
    highlights: [
      '6 Hours — ₹5,500 | 12 Hours — ₹9,500 | 24 Hours — ₹14,000',
      'Dual-Tone Pearl & Obsidian Roof',
      'Ventilated Leather Seats (7-Seater)',
      'Outstation & Wedding Convoy Ready',
    ],
  },
  {
    id: 'thar-roxx',
    index: '04',
    name: 'Mahindra Thar Roxx',
    category: 'suv',
    categoryLabel: '5-Door Lifestyle SUV',
    badge: 'New Arrival',
    image: 'assets/cars/thar-roxx.jpg',
    transmission: 'Automatic / Manual',
    fuel: 'Diesel / Petrol',
    seats: '5 Seats',
    packages: [
      { label: '6 Hours', price: '₹2,200' },
      { label: '12 Hours', price: '₹4,000' },
      { label: '24 Hours', price: '₹6,000' },
    ],
    summary:
      'The commanding 5-door Thar Roxx combining iconic off-road stance with panoramic sunroof comfort and generous rear cabin space.',
    highlights: [
      '6 Hours — ₹2,200 | 12 Hours — ₹4,000 | 24 Hours — ₹6,000',
      '5-Door Practical Luxury Cabin',
      'Panoramic Skyroof & Harman Audio',
      'Available for Self-Drive & Events',
    ],
  },
  {
    id: 'mahindra-thar',
    index: '05',
    name: 'Mahindra Thar 4x4',
    category: 'suv',
    categoryLabel: '3-Door Lifestyle SUV',
    badge: 'Self-Drive Icon',
    image: 'assets/cars/mahindra-thar.jpg',
    transmission: '6-Speed Auto / Manual',
    fuel: 'Diesel 4x4',
    seats: '4 Seats',
    packages: [
      { label: '6 Hours', price: '₹1,800' },
      { label: '12 Hours', price: '₹3,500' },
      { label: '24 Hours', price: '₹5,500' },
    ],
    summary:
      'Stealth-black hard-top 4x4 crafted for weekend desert escapes, Nahargarh sunsets, and spirited self-drive adventures around Jaipur.',
    highlights: [
      '6 Hours — ₹1,800 | 12 Hours — ₹3,500 | 24 Hours — ₹5,500',
      'Hard-Top Climate Cabin',
      '4x4 Low-Range Capability',
      'Quick Jagatpura Pickup',
    ],
  },
  {
    id: 'scorpio-n',
    index: '06',
    name: 'Mahindra Scorpio-N',
    category: 'suv',
    categoryLabel: 'Executive SUV',
    badge: 'Jaipur Favourite',
    image: 'assets/cars/scorpio-n.jpg',
    transmission: 'Automatic / Manual',
    fuel: 'Diesel',
    seats: '7 Seats',
    packages: [
      { label: '6 Hours', price: '₹2,200' },
      { label: '12 Hours', price: '₹4,000' },
      { label: '24 Hours', price: '₹6,500' },
    ],
    summary:
      'Refined big-daddy SUV posture with plush 7-seater comfort—ideal for family weddings, corporate roadshows, and highway travel.',
    highlights: [
      '6 Hours — ₹2,200 | 12 Hours — ₹4,000 | 24 Hours — ₹6,500',
      'Sony 3D Immersion Audio & Sunroof',
      '7-Seater Spacious Cabin',
      'Active FASTag Included',
    ],
  },
  {
    id: 'scorpio-s11',
    index: '07',
    name: 'Mahindra Scorpio S11',
    category: 'suv',
    categoryLabel: 'Iconic Classic SUV',
    badge: 'High Demand',
    image: 'assets/cars/scorpio-s11.jpg',
    transmission: '6-Speed Manual',
    fuel: 'mHawk Diesel',
    seats: '7 Seats',
    packages: [
      { label: '6 Hours', price: '₹2,200' },
      { label: '12 Hours', price: '₹4,000' },
      { label: '24 Hours', price: '₹6,500' },
    ],
    summary:
      'Jaipur’s all-time classic Black Scorpio S11—rugged reliability, unmistakable road presence, and spacious 7-seater practicality.',
    highlights: [
      '6 Hours — ₹2,200 | 12 Hours — ₹4,000 | 24 Hours — ₹6,500',
      'Powerful mHawk Diesel Engine',
      '7-Seater Rugged Comfort',
      'Ideal for Weddings & Outstation',
    ],
  },
  {
    id: 'toyota-hyryder-cng',
    index: '08',
    name: 'Toyota Urban Cruiser Hyryder (CNG)',
    category: 'suv',
    categoryLabel: 'Compact Eco SUV',
    badge: '6h / 12h / 24h Plans',
    image: 'assets/cars/toyota-hyryder.jpg',
    transmission: '5-Speed Manual',
    fuel: 'Factory E-CNG + Petrol',
    seats: '5 Seats',
    packages: [
      { label: '6 Hours', price: '₹1,500' },
      { label: '12 Hours', price: '₹2,500' },
      { label: '24 Hours', price: '₹4,200' },
    ],
    summary:
      'Refined Toyota Hyryder E-CNG SUV with high fuel efficiency and flexible 6-hour, 12-hour, and 24-hour Jaipur rental slabs.',
    highlights: [
      '6 Hours — ₹1,500 | 12 Hours — ₹2,500 | 24 Hours — ₹4,200',
      'Factory E-CNG + Petrol Dual Fuel',
      'Plush SUV Ride Quality',
      'Fast KYC at Jagatpura Hub',
    ],
  },
  {
    id: 'suzuki-fronx',
    index: '09',
    name: 'Maruti Suzuki Fronx',
    category: 'suv',
    categoryLabel: 'Coupe Compact SUV',
    badge: 'New Arrival',
    image: 'assets/cars/suzuki-fronx.png',
    transmission: 'Manual / AMT',
    fuel: 'Petrol / CNG',
    seats: '5 Seats',
    packages: [
      { label: '6 Hours', price: '₹1,300' },
      { label: '12 Hours', price: '₹1,700' },
      { label: '24 Hours', price: '₹2,800' },
    ],
    summary:
      'Sleek coupe-SUV styling with NEXA cabin refinement, high ground clearance, and flexible 6-hour, 12-hour, and 24-hour Jaipur plans.',
    highlights: [
      '6 Hours — ₹1,300 | 12 Hours — ₹1,700 | 24 Hours — ₹2,800',
      'NEXA Coupe Crossover Styling',
      'Wireless CarPlay & Rear AC Vents',
      'Quick Jagatpura & Airport Pickup',
    ],
  },
  {
    id: 'innova-hycross',
    index: '10',
    name: 'Toyota Innova Hycross ZX',
    category: 'luxury',
    categoryLabel: 'Executive MPV',
    badge: 'Airport & Family',
    image: 'assets/cars/innova-hycross.jpg',
    transmission: 'e-CVT Hybrid',
    fuel: 'Strong Hybrid',
    seats: '7 Seats',
    chauffeurPrice: '₹4,800',
    chauffeurUnit: '8 Hr / 80 Km · Chauffeur',
    selfPrice: '₹5,500',
    selfUnit: '24 Hr · Self-Drive',
    summary:
      'Whisper-quiet hybrid MPV featuring powered ottoman captain seats—ideal for airport delegations and heritage Rajasthan tours.',
    highlights: [
      'Powered Ottoman Captain Seats',
      'Panoramic Sunroof',
      'Silent Hybrid Powertrain',
      'Generous Luggage Capacity',
    ],
  },
  {
    id: 'hyundai-i20',
    index: '11',
    name: 'Hyundai i20',
    category: 'hatchback',
    categoryLabel: 'Premium Hatchback',
    badge: 'City Executive',
    image: 'assets/cars/hyundai-i20.jpg',
    transmission: 'IVT Auto / Manual',
    fuel: 'Petrol',
    seats: '5 Seats',
    chauffeurPrice: '₹2,600',
    chauffeurUnit: '8 Hr / 80 Km · Chauffeur',
    selfPrice: '₹2,000',
    selfUnit: '24 Hr · Self-Drive',
    summary:
      'Refined, tech-rich premium hatchback offering effortless city maneuverability, quiet cabin acoustics, and sleek styling.',
    highlights: [
      'Touchscreen Apple CarPlay & Android Auto',
      'Rear AC Vents & Cruise Control',
      'Sunroof & Ambient Lighting',
      'Easy Jagatpura & JAI Pickup',
    ],
  },
  {
    id: 'swift-petrol',
    index: '12',
    name: 'Maruti Suzuki Swift (Petrol)',
    category: 'hatchback',
    categoryLabel: 'Agile City Hatchback',
    badge: 'Best Seller',
    image: 'assets/cars/swift-petrol.jpg',
    transmission: 'Manual / AMT',
    fuel: 'Petrol',
    seats: '5 Seats',
    packages: [
      { label: '6 Hours', price: '₹1,000' },
      { label: '12 Hours', price: '₹1,500' },
      { label: '24 Hours', price: '₹2,500' },
    ],
    summary:
      'Crisp, punchy petrol performance with effortless parking and smooth highway manners for daily Jaipur errands or weekend trips.',
    highlights: [
      '6 Hours — ₹1,000 | 12 Hours — ₹1,500 | 24 Hours — ₹2,500',
      'Peppy K-Series Petrol Engine',
      'Chilled AC & Infotainment',
      'Spotless Sanitized Interior',
    ],
  },
  {
    id: 'swift-cng',
    index: '13',
    name: 'Maruti Suzuki Swift (CNG)',
    category: 'hatchback',
    categoryLabel: 'Eco City Hatchback',
    badge: 'Ultra Economical',
    image: 'assets/cars/swift-cng.jpg',
    transmission: '5-Speed Manual',
    fuel: 'Factory S-CNG + Petrol',
    seats: '5 Seats',
    packages: [
      { label: '6 Hours', price: '₹1,300' },
      { label: '12 Hours', price: '₹1,700' },
      { label: '24 Hours', price: '₹2,800' },
    ],
    summary:
      'Maximum mileage and unbeatable running cost with company-fitted S-CNG—perfect for long city commutes and budget-smart travel.',
    highlights: [
      '6 Hours — ₹1,300 | 12 Hours — ₹1,700 | 24 Hours — ₹2,800',
      'Company-Fitted S-CNG (30+ km/kg)',
      'Dual-Fuel Petrol Backup',
      'Fast KYC at Jagatpura Hub',
    ],
  },
  {
    id: 'hyundai-i10',
    index: '14',
    name: 'Hyundai Grand i10',
    category: 'hatchback',
    categoryLabel: 'Compact City Hatchback',
    badge: 'Value Choice',
    image: 'assets/cars/hyundai-i10.jpg',
    transmission: 'Manual / AMT',
    fuel: 'Petrol',
    seats: '5 Seats',
    packages: [
      { label: '6 Hours', price: '₹900' },
      { label: '12 Hours', price: '₹1,400' },
      { label: '24 Hours', price: '₹2,300' },
    ],
    summary:
      'Easy-to-drive, refined compact hatchback ideal for quick Jaipur errands, university commutes around Jagatpura, and smart daily rides.',
    highlights: [
      '6 Hours — ₹900 | 12 Hours — ₹1,400 | 24 Hours — ₹2,300',
      'Compact Footprint & Smooth Steering',
      'Chilled AC & Bluetooth Audio',
      'Instant Jagatpura Office Pickup',
    ],
  },
];

let state = {
  mode: 'chauffeur', // 'chauffeur' | 'self'
  filter: 'all', // 'all' | 'suv' | 'hatchback' | 'luxury'
};

// DOM References
const siteHeader = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const fleetGrid = document.getElementById('fleetGrid');
const selectedCarSelect = document.getElementById('selectedCar');
const driveModeSelect = document.getElementById('driveMode');
const bookingForm = document.getElementById('bookingForm');
const mailSubmitBtn = document.getElementById('mailSubmitBtn');
const whatsappSubmitBtn = document.getElementById('whatsappSubmitBtn');
const formError = document.getElementById('formError');
const bookingSummaryBox = document.getElementById('bookingSummaryBox');
const summaryStatusLabel = document.getElementById('summaryStatusLabel');
const summaryPreview = document.getElementById('summaryPreview');
const summaryNote = document.getElementById('summaryNote');
const copyBriefBtn = document.getElementById('copyBriefBtn');
const vehicleModal = document.getElementById('vehicleModal');
const modalBody = document.getElementById('modalBody');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(`${label} copied to clipboard`),
      () => showToast(`Copy: ${text}`)
    );
  } else {
    showToast(`${label}: ${text}`);
  }
}

window.addEventListener('scroll', () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
});

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileMenu.hidden;
    mobileMenu.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function populateCarDropdown() {
  if (!selectedCarSelect) return;
  const options = FLEET.map(
    (car) => `<option value="${car.name}">${car.name} (${car.categoryLabel})</option>`
  ).join('');
  selectedCarSelect.innerHTML =
    options + `<option value="Bespoke / Multiple Vehicles">Bespoke Request / Wedding Convoy</option>`;
}

function renderPricingMarkup(car) {
  if (car.preBookOnly) {
    return `
      <div class="car-pricing">
        <span class="car-price-unit">${car.categoryLabel}</span>
        <button type="button" class="btn-icon-text" data-open-modal="${car.id}">Specs</button>
      </div>
      <div class="prebook-box">
        <span class="prebook-title">${car.preBookTitle}</span>
        <span class="prebook-sub">${car.preBookNote}</span>
      </div>
    `;
  }

  if (car.packages) {
    return `
      <div class="car-pricing">
        <div>
          <span class="car-price-val">${car.packages[0].price}</span>
          <span class="car-price-unit"> starting (${car.packages[0].label})</span>
        </div>
        <button type="button" class="btn-icon-text" data-open-modal="${car.id}">Specs</button>
      </div>
      <div class="car-tiers">
        ${car.packages
          .map(
            (pkg) => `
              <div class="car-tier">
                <span class="car-tier-label">${pkg.label}</span>
                <span class="car-tier-price">${pkg.price}</span>
              </div>
            `
          )
          .join('')}
      </div>
    `;
  }

  const price = state.mode === 'chauffeur' ? car.chauffeurPrice : car.selfPrice;
  const unit = state.mode === 'chauffeur' ? car.chauffeurUnit : car.selfUnit;
  return `
    <div class="car-pricing">
      <div>
        <span class="car-price-val">${price}</span>
        <span class="car-price-unit"> / ${unit}</span>
      </div>
      <button type="button" class="btn-icon-text" data-open-modal="${car.id}">Specs</button>
    </div>
  `;
}

function renderFleet() {
  if (!fleetGrid) return;
  const filtered = FLEET.filter((car) =>
    state.filter === 'all' ? true : car.category === state.filter
  );

  fleetGrid.innerHTML = filtered
    .map((car) => {
      const waText = encodeURIComponent(
        car.preBookOnly
          ? `Hello RAO CARS Jaipur,\nI would like to request a pre-booking quote for the ${car.name}. Please share availability & bespoke pricing.`
          : `Hello RAO CARS Jaipur,\nI would like to book the ${car.name} (${
              state.mode === 'chauffeur' ? 'Chauffeur-Driven' : 'Self-Drive'
            }). Please share availability & booking confirmation.`
      );

      const ctaLabel = car.preBookOnly ? 'Request Pre-Book' : 'Reserve Vehicle';

      return `
        <article class="car-card" data-car-id="${car.id}">
          <div class="car-media" data-open-modal="${car.id}" role="button" tabindex="0" aria-label="View details for ${car.name}">
            <img src="${car.image}" alt="${car.name} — RAO CARS Jaipur" loading="lazy" />
            <span class="car-index">${car.index}</span>
            <span class="car-badge">${car.badge}</span>
          </div>
          <div class="car-body">
            <div>
              <p class="car-category">${car.categoryLabel}</p>
              <h3 class="car-name">${car.name}</h3>
            </div>

            <div class="car-specs">
              <span>${car.transmission}</span>
              <span>${car.fuel}</span>
              <span>${car.seats}</span>
            </div>

            ${renderPricingMarkup(car)}

            <div class="car-actions">
              <button type="button" class="btn btn-obsidian btn-sm" data-reserve-car="${car.name}">
                ${ctaLabel}
              </button>
              <a
                href="https://wa.me/${CONFIG.whatsappNumber}?text=${waText}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline btn-sm"
                aria-label="Inquire on WhatsApp for ${car.name}"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.mode = btn.dataset.mode;
    if (driveModeSelect) {
      driveModeSelect.value = state.mode === 'chauffeur' ? 'Chauffeur-Driven' : 'Self-Drive';
    }
    renderFleet();
  });
});

document.querySelectorAll('.filter-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
    pill.classList.add('is-active');
    state.filter = pill.dataset.filter;
    renderFleet();
  });
});

function selectCarAndScroll(carName) {
  if (selectedCarSelect) {
    selectedCarSelect.value = carName;
  }
  if (driveModeSelect) {
    driveModeSelect.value = state.mode === 'chauffeur' ? 'Chauffeur-Driven' : 'Self-Drive';
  }
  closeModal();
  const concierge = document.getElementById('concierge');
  if (concierge) {
    concierge.scrollIntoView({ behavior: 'smooth' });
  }
  const nameInput = document.getElementById('clientName');
  if (nameInput) {
    setTimeout(() => nameInput.focus({ preventScroll: true }), 500);
  }
  showToast(`${carName} selected in Concierge Brief`);
}

function openModal(carId) {
  const car = FLEET.find((item) => item.id === carId);
  if (!car || !vehicleModal || !modalBody) return;

  const waText = encodeURIComponent(
    car.preBookOnly
      ? `Hello RAO CARS Jaipur, I would like a pre-booking quote for the ${car.name}.`
      : `Hello RAO CARS Jaipur, I am interested in booking the ${car.name}. Please confirm availability.`
  );

  let pricingBlock = '';
  if (car.preBookOnly) {
    pricingBlock = `
      <div class="prebook-box">
        <span class="prebook-title">${car.preBookTitle}</span>
        <span class="prebook-sub">${car.preBookNote}</span>
      </div>
    `;
  } else if (car.packages) {
    pricingBlock = `
      <div class="car-tiers">
        ${car.packages
          .map(
            (pkg) => `
              <div class="car-tier">
                <span class="car-tier-label">${pkg.label}</span>
                <span class="car-tier-price">${pkg.price}</span>
              </div>
            `
          )
          .join('')}
      </div>
    `;
  } else {
    pricingBlock = `
      <div class="modal-specs-list">
        <div class="modal-spec-item">
          <span class="spec-label">CHAUFFEUR</span>
          <span class="spec-value">${car.chauffeurPrice} <small style="color:var(--text-muted)">(${car.chauffeurUnit})</small></span>
        </div>
        <div class="modal-spec-item">
          <span class="spec-label">SELF-DRIVE</span>
          <span class="spec-value">${car.selfPrice} <small style="color:var(--text-muted)">(${car.selfUnit})</small></span>
        </div>
      </div>
    `;
  }

  modalBody.innerHTML = `
    <div class="modal-grid">
      <div class="modal-media">
        <img src="${car.image}" alt="${car.name}" />
      </div>
      <div class="modal-info">
        <div>
          <p class="car-category">${car.index} · ${car.categoryLabel}</p>
          <h3 class="car-name" id="modalCarName">${car.name}</h3>
        </div>
        <p style="font-size:0.9rem; color:var(--text-secondary);">${car.summary}</p>
        ${pricingBlock}
        <div class="modal-specs-list">
          <div class="modal-spec-item">
            <span class="spec-label">TRANSMISSION</span>
            <span class="spec-value">${car.transmission}</span>
          </div>
          <div class="modal-spec-item">
            <span class="spec-label">FUEL &amp; SEATING</span>
            <span class="spec-value">${car.fuel} · ${car.seats}</span>
          </div>
        </div>
        <ul style="list-style:none; display:grid; gap:0.4rem; font-size:0.84rem; color:var(--text-secondary);">
          ${car.highlights.map((h) => `<li>— ${h}</li>`).join('')}
        </ul>
        <div class="car-actions" style="margin-top:0.5rem;">
          <button type="button" class="btn btn-obsidian btn-sm" data-reserve-car="${car.name}">
            ${car.preBookOnly ? 'Request Pre-Book Quote' : 'Book via Email / Form'}
          </button>
          <a
            href="https://wa.me/${CONFIG.whatsappNumber}?text=${waText}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-crimson btn-sm"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  `;

  vehicleModal.hidden = false;
  vehicleModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!vehicleModal) return;
  vehicleModal.hidden = true;
  vehicleModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.addEventListener('click', (e) => {
  const reserveBtn = e.target.closest('[data-reserve-car]');
  if (reserveBtn) {
    selectCarAndScroll(reserveBtn.dataset.reserveCar);
    return;
  }

  const modalTrigger = e.target.closest('[data-open-modal]');
  if (modalTrigger) {
    openModal(modalTrigger.dataset.openModal);
    return;
  }

  if (e.target === vehicleModal) {
    closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && vehicleModal && !vehicleModal.hidden) {
    closeModal();
  }
});

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeModal);
}

const copyPhoneBtn = document.getElementById('copyPhoneBtn');
if (copyPhoneBtn) {
  copyPhoneBtn.addEventListener('click', () => copyText(CONFIG.phoneDisplay, 'Mobile number'));
}

const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', () => copyText(CONFIG.bookingEmail, 'Booking email'));
}

function setDefaultDates() {
  const pickupInput = document.getElementById('pickupDate');
  const returnInput = document.getElementById('returnDate');
  if (!pickupInput) return;

  const today = new Date();
  const isoToday = today.toISOString().split('T')[0];
  pickupInput.min = isoToday;
  if (!pickupInput.value) pickupInput.value = isoToday;

  if (returnInput) {
    returnInput.min = isoToday;
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    if (!returnInput.value) returnInput.value = tomorrow.toISOString().split('T')[0];

    pickupInput.addEventListener('change', () => {
      returnInput.min = pickupInput.value || isoToday;
      if (returnInput.value && returnInput.value < pickupInput.value) {
        returnInput.value = pickupInput.value;
      }
    });
  }
}

function getValidatedBookingData() {
  const clientName = document.getElementById('clientName')?.value.trim() || '';
  const clientPhone = document.getElementById('clientPhone')?.value.trim() || '';
  const clientEmail = document.getElementById('clientEmail')?.value.trim() || '';
  const selectedCar = document.getElementById('selectedCar')?.value || '';
  const driveMode = document.getElementById('driveMode')?.value || '';
  const pickupLocation = document.getElementById('pickupLocation')?.value || '';
  const pickupDate = document.getElementById('pickupDate')?.value || '';
  const returnDate = document.getElementById('returnDate')?.value || '';
  const tripNotes = document.getElementById('tripNotes')?.value.trim() || 'None';

  if (!clientName) {
    return { error: 'Please enter your full name to prepare your booking brief.' };
  }
  const digits = clientPhone.replace(/\D/g, '');
  if (digits.length < 10) {
    return { error: 'Please enter a valid 10-digit mobile or WhatsApp number.' };
  }
  if (!pickupDate) {
    return { error: 'Please select a pickup date.' };
  }

  const brief = [
    `RAO CARS JAIPUR — BOOKING REQUEST`,
    `--------------------------------`,
    `Client Name : ${clientName}`,
    `Phone       : ${clientPhone}`,
    `Email       : ${clientEmail || 'Not provided'}`,
    `Vehicle     : ${selectedCar}`,
    `Experience  : ${driveMode}`,
    `Pickup Hub  : ${pickupLocation}`,
    `Pickup Date : ${pickupDate}`,
    `Return Date : ${returnDate || 'Same Day / Flexible'}`,
    `Notes/Route : ${tripNotes}`,
    `--------------------------------`,
    `Office: Jagatpura, Jaipur | +91 89552 64895`,
  ].join('\n');

  return {
    data: {
      clientName,
      clientPhone,
      clientEmail,
      selectedCar,
      driveMode,
      pickupLocation,
      pickupDate,
      returnDate,
      tripNotes,
    },
    brief,
  };
}

function generateBookingRef() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `RAO-${rand}`;
}

function showBookingSummary(brief, statusText, noteHtml) {
  if (!bookingSummaryBox || !summaryPreview) return;
  if (summaryStatusLabel && statusText) {
    summaryStatusLabel.textContent = statusText;
  }
  if (summaryNote && noteHtml) {
    summaryNote.innerHTML = noteHtml;
  }
  summaryPreview.textContent = brief;
  bookingSummaryBox.hidden = false;
}

if (bookingForm) {
  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const result = getValidatedBookingData();
    if (result.error) {
      formError.textContent = result.error;
      formError.hidden = false;
      return;
    }
    formError.hidden = true;

    const refId = generateBookingRef();
    const fullBrief = `Booking Ref : ${refId}\n${result.brief}`;
    const btnSpan = mailSubmitBtn?.querySelector('span');
    const originalBtnText = btnSpan ? btnSpan.textContent : 'Reserve & Send Email';

    if (mailSubmitBtn) mailSubmitBtn.disabled = true;
    if (btnSpan) btnSpan.textContent = 'Sending Reservation...';

    const canUseAjax = window.location.protocol === 'http:' || window.location.protocol === 'https:';

    if (canUseAjax) {
      try {
        const response = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(CONFIG.bookingEmail)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              _subject: `New RAO CARS Booking (${refId}) — ${result.data.selectedCar}`,
              _template: 'table',
              _captcha: 'false',
              Booking_Reference: refId,
              Client_Name: result.data.clientName,
              Mobile_WhatsApp: result.data.clientPhone,
              Client_Email: result.data.clientEmail || 'Not provided',
              Vehicle: result.data.selectedCar,
              Experience: result.data.driveMode,
              Pickup_Location: result.data.pickupLocation,
              Pickup_Date: result.data.pickupDate,
              Return_Date: result.data.returnDate || 'Same Day / Flexible',
              Notes: result.data.tripNotes,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const payload = await response.json();
        if (payload.success === 'true' || payload.success === true) {
          showBookingSummary(
            fullBrief,
            `Reservation Sent · ${refId}`,
            `Your reservation request (${refId}) has been emailed directly to <strong>${CONFIG.bookingEmail}</strong>. For urgent dispatch, call <a href="tel:+918955264895">+91 89552 64895</a>.`
          );
          showToast(`Reservation ${refId} sent!`);
          if (mailSubmitBtn) mailSubmitBtn.disabled = false;
          if (btnSpan) btnSpan.textContent = originalBtnText;
          return;
        }
        throw new Error(payload.message || 'Email gateway returned pending state');
      } catch (err) {
        // Fallback to mailto if network/gateway is unavailable
      }
    }

    // Fallback: open mail client if opened via file:// or offline
    showBookingSummary(
      fullBrief,
      `Reservation Prepared · ${refId}`,
      `Direct mail fallback triggered. If your mail app didn’t open, copy this brief and send via WhatsApp or call <a href="tel:+918955264895">+91 89552 64895</a>.`
    );
    const subject = encodeURIComponent(
      `Booking Inquiry (${refId}): ${result.data.selectedCar} (${result.data.pickupDate}) — ${result.data.clientName}`
    );
    const body = encodeURIComponent(fullBrief);
    window.location.href = `mailto:${CONFIG.bookingEmail}?subject=${subject}&body=${body}`;
    showToast('Opening mail app with reservation brief');

    if (mailSubmitBtn) mailSubmitBtn.disabled = false;
    if (btnSpan) btnSpan.textContent = originalBtnText;
  });
}

if (whatsappSubmitBtn) {
  whatsappSubmitBtn.addEventListener('click', () => {
    const result = getValidatedBookingData();
    if (result.error) {
      formError.textContent = result.error;
      formError.hidden = false;
      return;
    }
    formError.hidden = true;
    showBookingSummary(result.brief);

    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(result.brief)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast('Launching WhatsApp Concierge');
  });
}

if (copyBriefBtn) {
  copyBriefBtn.addEventListener('click', () => {
    if (summaryPreview?.textContent) {
      copyText(summaryPreview.textContent, 'Booking brief');
    }
  });
}

const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

populateCarDropdown();
renderFleet();
setDefaultDates();
