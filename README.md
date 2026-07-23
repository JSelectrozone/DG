# DIGITAL HORIZON - Premium Website

**Website Name**: DIGITAL HORIZON  
**Domain**: www.DGHORIZON.in  
**Business WhatsApp**: +91 9739289614  

This is a modern, responsive, 100% static HTML, CSS, and JavaScript one-page website for **DIGITAL HORIZON** (Digital RC & Driving Licence Services).

---

## 🚀 Features

- **Theme**: Premium Black + Dark Gray + Royal Blue Gradient with Glassmorphism, Glowing effects, and 3D card perspective.
- **3D Card Rotation**: Tap or click any card image to view 3D rotation showing Front and Back card preview images.
- **Dynamic Category Modals**:
  - **RC Category**: Prompts for Vehicle Number & WhatsApp Number.
  - **DL Category**: Prompts for DL Number, Date of Birth & WhatsApp Number.
  - **FIND DL Category**: Prompts for Full Name, DOB, District & WhatsApp Number.
- **Direct WhatsApp Ordering**: Automatically formats and encodes the order message and opens `https://wa.me/919739289614`.
- **100% GitHub Pages Compatible**: Pure static web application requiring zero backend server.

---

## 📂 Project Structure

```
.
├── index.html            # Main website entry point
├── style.css             # Main styling, glassmorphic effects & 3D animations
├── script.js             # Application logic, configuration & WhatsApp formatting
├── README.md             # Instructions and documentation
├── assets/
│   └── config.json       # Asset configuration metadata
└── images/
    ├── logo.svg                   # Brand logo
    ├── ka_rc_pdf_front.svg        # KA RC PDF Front Image
    ├── ka_rc_pdf_back.svg         # KA RC PDF Back Image
    ├── ka_rc_pvc_front.svg        # KA RC PVC Front Image
    ├── ka_rc_pvc_back.svg         # KA RC PVC Back Image
    ├── ka_dl_pdf_front.svg        # KA DL PDF Front Image
    ├── ka_dl_pdf_back.svg         # KA DL PDF Back Image
    ├── ka_dl_pvc_front.svg        # KA DL PVC Front Image
    ├── ka_dl_pvc_back.svg         # KA DL PVC Back Image
    ├── all_india_dl_pdf_front.svg # All India DL PDF Front Image
    ├── all_india_dl_pdf_back.svg  # All India DL PDF Back Image
    ├── all_india_dl_pvc_front.svg # All India DL PVC Front Image
    ├── all_india_dl_pvc_back.svg  # All India DL PVC Back Image
    ├── all_india_rc_pdf_front.svg # All India RC PDF Front Image
    ├── all_india_rc_pdf_back.svg  # All India RC PDF Back Image
    ├── all_india_rc_pvc_front.svg # All India RC PVC Front Image
    ├── all_india_rc_pvc_back.svg  # All India RC PVC Back Image
    ├── find_dl_front.svg          # Find DL Front Image
    └── find_dl_back.svg           # Find DL Back Image
```

---

## ⚙️ Easy Customization Guide

### 1. How to Replace Business WhatsApp Number
Open `script.js` and locate the `CONFIG` object at line 12:

```javascript
const CONFIG = {
  BUSINESS_WHATSAPP: "9739289614", // Change your 10-digit phone number here
  WEBSITE_NAME: "DIGITAL HORIZON",
  WEBSITE_DOMAIN: "www.DGHORIZON.in",
  LOGO_PATH: "images/logo.svg"
};
```

### 2. How to Replace Logo
1. Upload your new logo file (e.g. `logo.png` or `logo.svg`) to the `images/` directory.
2. In `index.html`, update the logo `src`:
   ```html
   <img src="images/logo.png" alt="DIGITAL HORIZON Logo" class="logo-img" id="siteLogo">
   ```

### 3. How to Replace Product Images
Place your front and back image files (`.jpg`, `.png`, `.webp`, `.svg`) in the `images/` folder.
In `script.js`, update the image paths inside the `PRODUCTS` array:

```javascript
{
  id: 1,
  name: "KA RC PDF",
  price: "₹299",
  category: "RC",
  frontImage: "images/my_new_front_image.jpg",
  backImage: "images/my_new_back_image.jpg"
}
```

### 4. How to Add New Products
To add a new product, append a new object to the `PRODUCTS` array in `script.js`:

```javascript
{
  id: 10,
  name: "NEW SERVICE NAME",
  price: "₹499",
  category: "RC", // Choose from "RC", "DL", or "FIND DL"
  frontImage: "images/new_front.jpg",
  backImage: "images/new_back.jpg"
}
```

---

## 🌐 Deploying to GitHub Pages

1. Push all files (`index.html`, `style.css`, `script.js`, `images/`, `assets/`, `README.md`) to your GitHub Repository.
2. Go to your repository **Settings** -> **Pages**.
3. Under **Build and deployment** -> **Source**, select `Deploy from a branch`.
4. Choose `main` (or `master`) branch and `/ (root)` folder.
5. Click **Save**. Your website will be live at `https://<username>.github.io/<repo-name>/`!
