/**
 * ==========================================================================
 * DIGITAL HORIZON - Main JavaScript Logic
 * Website: www.DGHORIZON.in
 * ==========================================================================
 */

/* ==========================================================================
   1. EASY CONFIGURATION PANEL
   Modify these values to easily update business details, logo, or WhatsApp
   ========================================================================== */
const CONFIG = {
  BUSINESS_WHATSAPP: "9739289614",
  WEBSITE_NAME: "DIGITAL HORIZON",
  WEBSITE_DOMAIN: "www.DGHORIZON.in",
  LOGO_PATH: "images/logo.svg"
};

/* ==========================================================================
   2. PRODUCTS DATABASE
   Easily add, modify or reorder products here
   ========================================================================== */
const PRODUCTS = [
  {
    id: 1,
    name: "KA RC PDF",
    price: "₹299",
    category: "RC",
    frontImage: "images/ka_rc_pdf_front.svg",
    backImage: "images/ka_rc_pdf_back.svg"
  },
  {
    id: 2,
    name: "KA RC PVC CARD",
    price: "₹599",
    category: "RC",
    frontImage: "images/ka_rc_pvc_front.svg",
    backImage: "images/ka_rc_pvc_back.svg"
  },
  {
    id: 3,
    name: "KA DL PDF",
    price: "₹299",
    category: "DL",
    frontImage: "images/ka_dl_pdf_front.svg",
    backImage: "images/ka_dl_pdf_back.svg"
  },
  {
    id: 4,
    name: "KA DL PVC CARD",
    price: "₹599",
    category: "DL",
    frontImage: "images/ka_dl_pvc_front.svg",
    backImage: "images/ka_dl_pvc_back.svg"
  },
  {
    id: 5,
    name: "ALL INDIA DL PDF",
    price: "₹299",
    category: "DL",
    frontImage: "images/all_india_dl_pdf_front.svg",
    backImage: "images/all_india_dl_pdf_back.svg"
  },
  {
    id: 6,
    name: "ALL INDIA DL PVC CARD",
    price: "₹599",
    category: "DL",
    frontImage: "images/all_india_dl_pvc_front.svg",
    backImage: "images/all_india_dl_pvc_back.svg"
  },
  {
    id: 7,
    name: "ALL INDIA RC PDF",
    price: "₹299",
    category: "RC",
    frontImage: "images/all_india_rc_pdf_front.svg",
    backImage: "images/all_india_rc_pdf_back.svg"
  },
  {
    id: 8,
    name: "ALL INDIA RC PVC CARD",
    price: "₹599",
    category: "RC",
    frontImage: "images/all_india_rc_pvc_front.svg",
    backImage: "images/all_india_rc_pvc_back.svg"
  },
  {
    id: 9,
    name: "FIND YOUR DL",
    subText: "(Lost your Driving Licence)",
    price: "₹599",
    category: "FIND DL",
    frontImage: "images/find_dl_front.svg",
    backImage: "images/find_dl_back.svg"
  }
];

// Global Active Product & Payment Flow State
let activeProduct = null;
let currentModalStep = 1;
let savedCustomerData = {};

/* ==========================================================================
   3. INITIALIZATION ON DOM READY
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts("ALL");
  setupNavigation();
  setupFilterTabs();
  setupModalEvents();
  setupFloatingWhatsApp();
});

/* ==========================================================================
   4. RENDER PRODUCTS GRID WITH 3D FLIP CARDS
   ========================================================================== */
function renderProducts(filterCategory = "ALL") {
  const container = document.getElementById("productsGrid");
  if (!container) return;

  container.innerHTML = "";

  const filtered = filterCategory === "ALL" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filterCategory);

  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.setAttribute("data-category", product.category);

    const displayName = product.subText 
      ? `${product.name} <span style="font-size: 0.8rem; font-weight: 500; color: #94A3B8; display: block;">${product.subText}</span>` 
      : product.name;

    card.innerHTML = `
      <span class="card-category-badge">${product.category}</span>
      
      <div class="card-image-stage" onclick="handleCardFlip(this)">
        <div class="card-3d-inner">
          <div class="card-face card-face-front">
            <img src="${product.frontImage}" alt="${product.name} Front" loading="lazy" referrerPolicy="no-referrer">
          </div>
          <div class="card-face card-face-back">
            <img src="${product.backImage}" alt="${product.name} Back" loading="lazy" referrerPolicy="no-referrer">
          </div>
        </div>
        <div class="flip-hint-badge">
          <i class="fa-solid fa-rotate"></i> Tap to Flip 3D
        </div>
      </div>

      <div class="card-details">
        <h3 class="product-name">${displayName}</h3>
        <div class="product-meta">
          <span class="product-price">${product.price}</span>
          <button class="btn-select" onclick="openOrderModal(${product.id})">
            Select <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

/* ==========================================================================
   5. 3D CARD ROTATION HANDLER
   Rotates card Front -> Back -> Front smoothly in 3D
   ========================================================================== */
function handleCardFlip(stageElement) {
  const cardInner = stageElement.querySelector(".card-3d-inner");
  if (!cardInner) return;

  // Perform 3D rotation sequence: Front -> Back -> Front
  if (!cardInner.classList.contains("is-flipped")) {
    cardInner.classList.add("is-flipped");
    
    // Auto-return sequence after showing back side
    setTimeout(() => {
      cardInner.classList.remove("is-flipped");
    }, 2800);
  } else {
    cardInner.classList.remove("is-flipped");
  }
}

/* ==========================================================================
   6. CATEGORY FILTER TABS
   ========================================================================== */
function setupFilterTabs() {
  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const cat = tab.getAttribute("data-filter");
      renderProducts(cat);
    });
  });
}

/* ==========================================================================
   7. ORDER MODAL POPUP & PAYMENT FLOW
   ========================================================================== */
function openOrderModal(productId) {
  activeProduct = PRODUCTS.find(p => p.id === productId);
  if (!activeProduct) return;

  currentModalStep = 1;
  savedCustomerData = {};

  const modalOverlay = document.getElementById("orderModal");
  renderModalStep1();

  if (modalOverlay) {
    modalOverlay.classList.add("active");
  }
  document.body.style.overflow = "hidden";
}

function renderModalStep1() {
  if (!activeProduct) return;

  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const formContainer = document.getElementById("modalDynamicForm");

  modalTitle.innerText = activeProduct.name;
  modalSubtitle.innerText = `Category: ${activeProduct.category} • Price: ${activeProduct.price}`;

  let formHTML = "";

  if (activeProduct.category === "RC") {
    formHTML = `
      <div class="form-group">
        <label for="vehicleNumber"><i class="fa-solid fa-car"></i> Vehicle Number <span style="color:#EF4444">*</span></label>
        <input type="text" id="vehicleNumber" class="form-control" placeholder="e.g. KA 01 AB 1234" required style="text-transform: uppercase;" value="${savedCustomerData.vehicleVal || ''}">
        <div class="error-text" id="errVehicle">Please enter a valid Vehicle Registration Number.</div>
      </div>
      <div class="form-group">
        <label for="customerWhatsapp"><i class="fa-brands fa-whatsapp"></i> Customer WhatsApp Number <span style="color:#EF4444">*</span></label>
        <input type="tel" id="customerWhatsapp" class="form-control" placeholder="e.g. 9876543210" maxlength="10" required value="${savedCustomerData.whatsappVal || ''}">
        <div class="error-text" id="errWhatsapp">Please enter a valid 10-digit WhatsApp Number.</div>
      </div>
    `;
  } else if (activeProduct.category === "DL") {
    formHTML = `
      <div class="form-group">
        <label for="dlNumber"><i class="fa-solid fa-id-card"></i> DL Number <span style="color:#EF4444">*</span></label>
        <input type="text" id="dlNumber" class="form-control" placeholder="e.g. KA01 20230098765" required style="text-transform: uppercase;" value="${savedCustomerData.dlVal || ''}">
        <div class="error-text" id="errDl">Please enter a valid Driving Licence Number.</div>
      </div>
      <div class="form-group">
        <label for="dob"><i class="fa-solid fa-calendar-days"></i> Date of Birth (DOB) <span style="color:#EF4444">*</span></label>
        <input type="date" id="dob" class="form-control" required value="${savedCustomerData.dobVal || ''}">
        <div class="error-text" id="errDob">Please select your Date of Birth.</div>
      </div>
      <div class="form-group">
        <label for="customerWhatsapp"><i class="fa-brands fa-whatsapp"></i> Customer WhatsApp Number <span style="color:#EF4444">*</span></label>
        <input type="tel" id="customerWhatsapp" class="form-control" placeholder="e.g. 9876543210" maxlength="10" required value="${savedCustomerData.whatsappVal || ''}">
        <div class="error-text" id="errWhatsapp">Please enter a valid 10-digit WhatsApp Number.</div>
      </div>
    `;
  } else if (activeProduct.category === "FIND DL") {
    formHTML = `
      <div class="form-group">
        <label for="fullName"><i class="fa-solid fa-user"></i> Full Name <span style="color:#EF4444">*</span></label>
        <input type="text" id="fullName" class="form-control" placeholder="As per RTO Records" required value="${savedCustomerData.nameVal || ''}">
        <div class="error-text" id="errName">Please enter your Full Name.</div>
      </div>
      <div class="form-group">
        <label for="dob"><i class="fa-solid fa-calendar-days"></i> Date of Birth (DOB) <span style="color:#EF4444">*</span></label>
        <input type="date" id="dob" class="form-control" required value="${savedCustomerData.dobVal || ''}">
        <div class="error-text" id="errDob">Please select your Date of Birth.</div>
      </div>
      <div class="form-group">
        <label for="district"><i class="fa-solid fa-location-dot"></i> District <span style="color:#EF4444">*</span></label>
        <input type="text" id="district" class="form-control" placeholder="e.g. Bengaluru / Mysuru / All India" required value="${savedCustomerData.districtVal || ''}">
        <div class="error-text" id="errDistrict">Please enter your District.</div>
      </div>
      <div class="form-group">
        <label for="customerWhatsapp"><i class="fa-brands fa-whatsapp"></i> Customer WhatsApp Number <span style="color:#EF4444">*</span></label>
        <input type="tel" id="customerWhatsapp" class="form-control" placeholder="e.g. 9876543210" maxlength="10" required value="${savedCustomerData.whatsappVal || ''}">
        <div class="error-text" id="errWhatsapp">Please enter a valid 10-digit WhatsApp Number.</div>
      </div>
    `;
  }

  formHTML += `
    <button type="submit" class="btn-proceed-payment" id="btnProceedPayment">
      <i class="fa-solid fa-credit-card"></i> Proceed to Payment
    </button>
  `;

  if (formContainer) {
    formContainer.innerHTML = formHTML;
  }

  const extBtn = document.getElementById("btnSubmitWhatsapp");
  if (extBtn) extBtn.style.display = "none";
}

function renderModalStep2() {
  if (!activeProduct) return;

  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const formContainer = document.getElementById("modalDynamicForm");

  modalTitle.innerText = "Complete Payment";
  modalSubtitle.innerText = "Scan the QR code below using PhonePe, Google Pay, Paytm or any UPI app and complete your payment.";

  let formHTML = `
    <div class="payment-qr-wrapper">
      <div class="qr-code-card">
        <img src="images/merchant_qr.svg?v=2" alt="PhonePe Merchant QR Code" class="qr-code-img" id="merchantQrImage">
      </div>

      <div class="amount-payable-box">
        <span class="amount-payable-label">Amount Payable:</span>
        <span class="amount-payable-value">${activeProduct.price}</span>
      </div>

      <p class="payment-instruction-text">
        After completing your payment, enter your UPI Transaction ID below.
      </p>

      <div class="trust-note-badge">
        <i class="fa-solid fa-shield-halved"></i> Your order will be processed after payment verification.
      </div>

      <div class="form-group" style="text-align: left; position: relative; z-index: 20;">
        <label for="transactionId"><i class="fa-solid fa-receipt"></i> Enter UPI Transaction ID <span style="color:#EF4444">*</span></label>
        <input 
          type="text" 
          id="transactionId" 
          name="transactionId" 
          class="form-control" 
          placeholder="Example: T240817123456789" 
          required 
          autocomplete="off"
          autocorrect="off"
          autocapitalize="characters"
          spellcheck="false"
          style="pointer-events: auto !important; touch-action: auto !important; user-select: text !important; -webkit-user-select: text !important; position: relative !important; z-index: 30 !important; cursor: text !important;"
        >
        <div class="error-text" id="errTxn">Please enter your payment transaction ID.</div>
      </div>

      <button type="submit" class="btn-submit-order" id="btnSubmitOrder" style="position: relative; z-index: 20;">
        <i class="fa-brands fa-whatsapp"></i> Submit Order
      </button>
    </div>
  `;

  if (formContainer) {
    formContainer.innerHTML = formHTML;
  }

  const modalBox = document.querySelector(".modal-box");
  if (modalBox) {
    modalBox.scrollTop = 0;
  }

  // Ensure focus and interactive responsiveness on mobile and desktop
  setTimeout(() => {
    const txnInput = document.getElementById("transactionId");
    if (txnInput) {
      txnInput.addEventListener("focus", () => {
        setTimeout(() => {
          txnInput.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 150);
      });
    }
  }, 100);
}

function closeModal() {
  const modalOverlay = document.getElementById("orderModal");
  if (modalOverlay) {
    modalOverlay.classList.remove("active");
  }
  document.body.style.overflow = "auto";
  activeProduct = null;
  currentModalStep = 1;
  savedCustomerData = {};
}

function setupModalEvents() {
  const closeBtn = document.getElementById("modalCloseBtn");
  const modalOverlay = document.getElementById("orderModal");
  const form = document.getElementById("orderForm");

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  if (form) {
    form.addEventListener("submit", handleFormSubmission);
  }
}

/* ==========================================================================
   8. FORM VALIDATION, PAYMENT DISPLAY & WHATSAPP MESSAGE GENERATOR
   ========================================================================== */
function handleFormSubmission(e) {
  e.preventDefault();
  if (!activeProduct) return;

  if (currentModalStep === 1) {
    let isValid = true;

    const whatsappInput = document.getElementById("customerWhatsapp");
    const whatsappVal = whatsappInput ? whatsappInput.value.trim() : "";
    const errWhatsapp = document.getElementById("errWhatsapp");

    if (!/^[6-9]\d{9}$/.test(whatsappVal)) {
      if (errWhatsapp) errWhatsapp.style.display = "block";
      isValid = false;
    } else {
      if (errWhatsapp) errWhatsapp.style.display = "none";
    }

    if (activeProduct.category === "RC") {
      const vehicleInput = document.getElementById("vehicleNumber");
      const vehicleVal = vehicleInput ? vehicleInput.value.trim().toUpperCase() : "";
      const errVehicle = document.getElementById("errVehicle");

      if (!vehicleVal || vehicleVal.length < 5) {
        if (errVehicle) errVehicle.style.display = "block";
        isValid = false;
      } else {
        if (errVehicle) errVehicle.style.display = "none";
      }

      if (!isValid) return;

      savedCustomerData = { vehicleVal, whatsappVal };

    } else if (activeProduct.category === "DL") {
      const dlInput = document.getElementById("dlNumber");
      const dobInput = document.getElementById("dob");
      const errDl = document.getElementById("errDl");
      const errDob = document.getElementById("errDob");

      const dlVal = dlInput ? dlInput.value.trim().toUpperCase() : "";
      const dobVal = dobInput ? dobInput.value : "";

      if (!dlVal) {
        if (errDl) errDl.style.display = "block";
        isValid = false;
      } else {
        if (errDl) errDl.style.display = "none";
      }

      if (!dobVal) {
        if (errDob) errDob.style.display = "block";
        isValid = false;
      } else {
        if (errDob) errDob.style.display = "none";
      }

      if (!isValid) return;

      const formattedDob = formatDateString(dobVal);
      savedCustomerData = { dlVal, dobVal, formattedDob, whatsappVal };

    } else if (activeProduct.category === "FIND DL") {
      const nameInput = document.getElementById("fullName");
      const dobInput = document.getElementById("dob");
      const districtInput = document.getElementById("district");

      const errName = document.getElementById("errName");
      const errDob = document.getElementById("errDob");
      const errDistrict = document.getElementById("errDistrict");

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const dobVal = dobInput ? dobInput.value : "";
      const districtVal = districtInput ? districtInput.value.trim() : "";

      if (!nameVal) {
        if (errName) errName.style.display = "block";
        isValid = false;
      } else {
        if (errName) errName.style.display = "none";
      }

      if (!dobVal) {
        if (errDob) errDob.style.display = "block";
        isValid = false;
      } else {
        if (errDob) errDob.style.display = "none";
      }

      if (!districtVal) {
        if (errDistrict) errDistrict.style.display = "block";
        isValid = false;
      } else {
        if (errDistrict) errDistrict.style.display = "none";
      }

      if (!isValid) return;

      const formattedDob = formatDateString(dobVal);
      savedCustomerData = { nameVal, dobVal, formattedDob, districtVal, whatsappVal };
    }

    // Transition modal to Step 2 (Payment Page with Merchant QR Code)
    currentModalStep = 2;
    renderModalStep2();

  } else if (currentModalStep === 2) {
    const txnInput = document.getElementById("transactionId");
    const txnVal = txnInput ? txnInput.value.trim() : "";
    const errTxn = document.getElementById("errTxn");

    if (!txnVal) {
      if (errTxn) {
        errTxn.innerText = "Please enter your payment transaction ID.";
        errTxn.style.display = "block";
      }
      return;
    } else {
      if (errTxn) errTxn.style.display = "none";
    }

    let waMessage = "";

    if (activeProduct.category === "RC") {
      waMessage = `Hello DGHORIZON,\n\nNew Order Received\n\nProduct:\n${activeProduct.name}\n\nVehicle Number:\n${savedCustomerData.vehicleVal}\n\nCustomer WhatsApp:\n${savedCustomerData.whatsappVal}\n\nPayment Status:\nPaid\n\nTransaction ID:\n${txnVal}\n\nPlease process my order.`;

    } else if (activeProduct.category === "DL") {
      waMessage = `Hello DGHORIZON,\n\nNew Order Received\n\nProduct:\n${activeProduct.name}\n\nDL Number:\n${savedCustomerData.dlVal}\n\nDate of Birth:\n${savedCustomerData.formattedDob}\n\nCustomer WhatsApp:\n${savedCustomerData.whatsappVal}\n\nPayment Status:\nPaid\n\nTransaction ID:\n${txnVal}\n\nPlease process my order.`;

    } else if (activeProduct.category === "FIND DL") {
      waMessage = `Hello DGHORIZON,\n\nNew Order Received\n\nProduct:\nFind Your DL\n\nName:\n${savedCustomerData.nameVal}\n\nDate of Birth:\n${savedCustomerData.formattedDob}\n\nDistrict:\n${savedCustomerData.districtVal}\n\nCustomer WhatsApp:\n${savedCustomerData.whatsappVal}\n\nPayment Status:\nPaid\n\nTransaction ID:\n${txnVal}\n\nPlease process my order.`;
    }

    const waUrl = `https://wa.me/91${CONFIG.BUSINESS_WHATSAPP}?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, "_blank");

    closeModal();
  }
}

/* Helper function to format YYYY-MM-DD date to DD/MM/YYYY */
function formatDateString(dateStr) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return dateStr;
}

/* ==========================================================================
   9. NAVIGATION & MOBILE MENU TOGGLE
   ========================================================================== */
function setupNavigation() {
  const toggleBtn = document.getElementById("mobileToggle");
  const mobileNav = document.getElementById("mobileNav");
  const navLinks = document.querySelectorAll(".mobile-nav a, .nav-links a");

  if (toggleBtn && mobileNav) {
    toggleBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
      const icon = toggleBtn.querySelector("i");
      if (icon) {
        if (mobileNav.classList.contains("open")) {
          icon.className = "fa-solid fa-xmark";
        } else {
          icon.className = "fa-solid fa-bars";
        }
      }
    });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (mobileNav) {
        mobileNav.classList.remove("open");
        const icon = toggleBtn?.querySelector("i");
        if (icon) icon.className = "fa-solid fa-bars";
      }
    });
  });
}

/* ==========================================================================
   10. FLOATING WHATSAPP BUTTON LINK
   ========================================================================== */
function setupFloatingWhatsApp() {
  const floatBtn = document.getElementById("floatingWhatsappBtn");
  if (floatBtn) {
    const greetingMsg = encodeURIComponent(`Hello ${CONFIG.WEBSITE_NAME}, I have an inquiry regarding your Digital RC & Driving Licence services.`);
    floatBtn.href = `https://wa.me/91${CONFIG.BUSINESS_WHATSAPP}?text=${greetingMsg}`;
  }
}
