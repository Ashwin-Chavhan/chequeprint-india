  
# 🏦 ChequePrint India

<p align="center">
  <img src="public/favicon.png" width="100" alt="ChequePrint India Logo" />
</p>

<h3 align="center">Smart Indian Cheque Filling & Printing Platform</h3>

<p align="center">
  A modern browser-based application for preparing, aligning, and printing Indian bank cheques using your own printer.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/TanStack-Start-FF4154?style=for-the-badge" alt="TanStack Start" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

<p align="center">
  <a href="https://github.com/Ashwin-Chavhan/chequeprint-india">GitHub Repository</a>
  &nbsp;
  <a href="https://chequeprint-india.vercel.app" target="_blank">
    <img src="https://img.shields.io/badge/🚀_Live-Demo-00C853?style=for-the-badge" alt="Live Demo" />
  </a>
  •
  <a href="#-features">Features</a>
  •
  <a href="#-installation--setup">Installation</a>
  •
  <a href="#-disclaimer">Disclaimer</a>
</p>

---

## 📌 About The Project

**ChequePrint India** is a modern, browser-based cheque preparation and printing application designed to simplify the process of filling and printing Indian bank cheques.

The application provides a guided five-step workflow that allows users to:

1. Select a bank.
2. Choose a cheque reference format.
3. Enter payment details.
4. Calibrate printer alignment.
5. Review the final output before printing.

With an interactive live preview, Indian Rupee amount conversion, printer-specific calibration settings, and measurement-based print layouts, the application offers a convenient way to prepare cheque information directly from a web browser.

Unlike conventional manual cheque filling, ChequePrint India helps users organize payment information and position printed content using adjustable printer settings.

---

## ✨ Project Highlights

| Feature | Description |
|---|---|
| 🏦 Bank Catalogue | 20 Indian bank reference entries |
| 📄 Cheque Formats | Savings and current formats |
| 👁️ Live Preview | Dynamic cheque preview |
| 🇮🇳 INR Support | Indian Rupee formatting |
| 🔤 Amount Conversion | Automatic amount-to-words conversion |
| 🖨️ Printer Calibration | Horizontal and vertical alignment |
| 📐 Physical Printing | Measurement-based print layout |
| 💾 Local Persistence | Printer-specific saved settings |
| ✅ Validation | Pre-print checks and warnings |
| 🔒 Browser-Based | No application backend required |

---

## 🖥️ Application Screenshots

Explore the application's interface and its major features.

### 🏠 Home Dashboard

<p align="center">
  <img src="public/Screenshot (510).png" width="100%" alt="ChequePrint India Dashboard" />
</p>

<p align="center">
  <b>Modern Dashboard</b><br/>
  A clean interface for accessing the cheque preparation workflow.
</p>

### 🏦 Bank Selection

<p align="center">
  <img src="public/Screenshot (511).png" width="90%" alt="Bank Selection Interface" />
</p>

<p align="center">
  Search and select from the supported Indian bank catalogue.
</p>

### 🖊️ Cheque Details

<p align="center">
  <img src="public/Screenshot (512).png" width="90%" alt="Cheque Details Interface" />
</p>

<p align="center">
  Enter cheque information with automatic amount conversion.
</p>

### 👁️ Live Cheque Preview

<p align="center">
  <img src="public/Screenshot (514).png" width="90%" alt="Live Cheque Preview" />
</p>

<p align="center">
  Preview cheque details dynamically before printing.
</p>

### 🖨️ Printer Alignment

<p align="center">
  <img src="public/Screenshot (513).png" width="90%" alt="Printer Alignment Interface" />
</p>

<p align="center">
  Adjust horizontal and vertical positioning with fine calibration controls.
</p>

### 📄 Final Print Preview

<p align="center">
  <img src="public/Screenshot (515).png" width="90%" alt="Final Cheque Print Preview" />
</p>

<p align="center">
  Review the final printable layout before sending it to your printer.
</p>

---

## 🚀 Features

### 1. 🏦 Bank Selection & Reference Catalogue

- Searchable catalogue of 20 Indian banks.
- Separate savings and current reference formats.
- Easy bank discovery and selection.
- Structured bank and template management.

### 2. 🖊️ Smart Cheque Filling

Enter the required cheque information through an intuitive interface.

**Supported fields:**

- Cheque date
- Payee name
- Amount in figures
- Amount in words
- Cheque type

The live preview updates automatically when the entered details change.

### 3. 👁️ Live Cheque Preview

- Real-time cheque preview.
- Dynamic updates based on user input.
- Visual representation of cheque fields.
- Payee text-fit validation.
- Separate interactive preview and printable output.

### 4. 🇮🇳 Indian Currency Conversion

The application supports Indian Rupee formatting and automatic conversion of numerical amounts into words.

**Capabilities include:**

- INR amount formatting.
- Automatic amount-to-words conversion.
- Indian numbering conventions.
- Lakh and crore support.
- Decimal handling up to two places.
- Editable amount-in-words field.
- Amount consistency validation.

**Supported amount range:**

```text
₹0.01 – ₹99,99,99,999.99
```

Printing is blocked when manually edited amount wording does not match the automatically generated wording.

### 5. 📋 Cheque Type Selection

The application supports the following cheque types when available in the selected format:

- Self
- Bearer
- Order
- A/C Payee

### 6. 🖨️ Printer Calibration & Alignment

The printer calibration module helps users adjust the printable content according to their physical cheque leaf.

**Calibration capabilities:**

- Horizontal alignment adjustment.
- Vertical alignment adjustment.
- Fine adjustment increments of 0.5 mm.
- Printer-specific alignment profiles.
- Separate settings for each cheque format.
- Persistent settings using browser local storage.
- Test-print marks for physical alignment verification.

### 7. 📐 Physical-Size Printing

The printable layout uses physical measurement units to define cheque dimensions and field positioning.

- Millimetre-based measurements.
- Point-based print positioning.
- Reference cheque dimensions.
- Dedicated printable surface.
- Print-specific CSS styling.
- Separation of preview elements and printable content.

### 8. ✅ Pre-Print Validation

Before printing, the application performs checks related to:

- Amount validity.
- Payee text fit.
- Amount-in-words consistency.
- Test-print status.
- Printer selection.
- Alignment settings.

These checks help identify potential problems before printing.

---

## 🏦 Supported Indian Banks

The current reference catalogue contains 20 Indian banks.

| No. | Bank Name |
|:---:|---|
| 01 | State Bank of India |
| 02 | HDFC Bank |
| 03 | ICICI Bank |
| 04 | Axis Bank |
| 05 | Bank of Baroda |
| 06 | Punjab National Bank |
| 07 | Kotak Mahindra Bank |
| 08 | Canara Bank |
| 09 | Union Bank of India |
| 10 | Indian Bank |
| 11 | Bank of India |
| 12 | Central Bank of India |
| 13 | UCO Bank |
| 14 | Bank of Maharashtra |
| 15 | Indian Overseas Bank |
| 16 | IndusInd Bank |
| 17 | IDFC FIRST Bank |
| 18 | Federal Bank |
| 19 | RBL Bank |
| 20 | Yes Bank |

Each bank currently has two reference catalogue entries:

- Savings
- Current

> **Note:** These are reference catalogue formats, not independently measured or production-verified bank-specific cheque templates.

---

## ⚙️ How It Works

ChequePrint India follows a structured five-step workflow.

```text
       STEP 01
      Select Bank
          |
          ▼
       STEP 02
  Choose Cheque Format
          |
          ▼
       STEP 03
 Enter Cheque Details
          |
          ▼
       STEP 04
    Align Printer
          |
          ▼
       STEP 05
    Review & Print
```

### Step 01 — Select Bank

Search the available bank catalogue and choose the bank whose cheque you want to prepare.

### Step 02 — Choose Cheque Format

Select the savings or current reference format that most closely matches your actual cheque leaf.

### Step 03 — Enter Cheque Details

Provide the date, payee name, amount, cheque type, and amount in words.

The application automatically generates the amount in words.

### Step 04 — Align Printer

1. Print a test sheet on plain paper.
2. Compare its positioning against your actual cheque leaf.
3. Adjust horizontal and vertical alignment in 0.5 mm increments.
4. Save your printer-specific calibration settings.

The application saves calibration settings locally in the browser.

### Step 05 — Review & Print

Review the cheque information, check validation warnings, confirm printer settings, and use the browser print dialog.

**Recommended printing settings:**

- Print scaling: 100%.
- Disable Fit to Page.
- Verify paper size and orientation.
- Confirm printer selection.
- Test on plain paper before using an actual cheque leaf.

---

## 🏗️ System Architecture

The application follows a modular frontend architecture that separates cheque data management, rendering, validation, calibration, and printing responsibilities.

```text
                   USER INTERFACE
                         |
                         ▼
                FIVE-STEP WORKFLOW
                         |
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
     BANK DATA       CHEQUE DATA    PRINTER SETTINGS
          |              |              |
          ▼              ▼              ▼
    BANK REGISTRY    AMOUNT LOGIC    CALIBRATION
          |              |              |
          └──────────────┼──────────────┘
                         |
                         ▼
                  CHEQUE RENDERING
                         |
                  ┌──────┴──────┐
                  ▼             ▼
             LIVE PREVIEW   PRINT SURFACE
                  |             |
                  ▼             ▼
              VALIDATION    PRINT STYLES
                  |             |
                  └──────┬──────┘
                         |
                         ▼
                   BROWSER PRINT
                         |
                         ▼
                   PHYSICAL OUTPUT
```

---

## 🛠️ Technology Stack

The project is developed using modern frontend technologies and a TypeScript-based application architecture.

### Frontend Development

| Technology | Purpose |
|---|---|
| React 19 | Component-based UI |
| TypeScript 5.8 | Type-safe development |
| TanStack Start | React application framework |
| TanStack Router | Application routing |
| Vite 8 | Development and build tooling |
| Tailwind CSS v4 | Utility-first styling |
| Lucide React | Icon library |

### Browser & Printing Technologies

| Technology | Purpose |
|---|---|
| Browser Print Dialog | Physical cheque printing |
| CSS Print Styles | Print-specific styling |
| Millimetres (mm) | Physical measurements |
| Points (pt) | Print positioning |
| Local Storage | Printer calibration persistence |

---

## 📂 Project Structure

```text
chequeprint-india/
│
├── public/
│   └── favicon.png
│
├── screenshots/
│   ├── home-dashboard.png
│   ├── bank-selection.png
│   ├── cheque-details.png
│   ├── live-preview.png
│   ├── printer-alignment.png
│   └── final-print-preview.png
│
├── src/
│   │
│   ├── components/
│   │   └── cheque/
│   │       ├── ChequeLeaf.tsx
│   │       └── PrintSurface.tsx
│   │
│   ├── data/
│   │   └── cheque-registry.ts
│   │
│   ├── lib/
│   │   └── cheque/
│   │       ├── amount.ts
│   │       ├── calibration.ts
│   │       ├── render.ts
│   │       ├── types.ts
│   │       └── units.ts
│   │
│   ├── routes/
│   │   ├── index.tsx
│   │   └── __root.tsx
│   │
│   └── styles.css
│
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

### Core Module Responsibilities

| File | Responsibility |
|---|---|
| `ChequeLeaf.tsx` | Interactive cheque preview |
| `PrintSurface.tsx` | Physical-size printable output |
| `cheque-registry.ts` | Bank catalogue and reference templates |
| `amount.ts` | INR validation and amount conversion |
| `calibration.ts` | Printer alignment and local storage |
| `render.ts` | Cheque rendering and print validation |
| `types.ts` | TypeScript interfaces and application types |
| `units.ts` | Measurement conversions |
| `index.tsx` | Main cheque preparation workflow |
| `__root.tsx` | Shared application shell |
| `styles.css` | Global styling and print-specific CSS |

---

## 💻 Installation & Setup

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/) (optional)

### 1. Clone the Repository

```bash
git clone https://github.com/Ashwin-Chavhan/chequeprint-india.git
```

### 2. Navigate to the Project Directory

```bash
cd chequeprint-india
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local development URL displayed in your terminal.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Generate production build |
| `npm run build:dev` | Generate development-mode build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint checks |
| `npm run format` | Format project files using Prettier |

---

## 📏 Cheque Dimensions & Printing Accuracy

The reference templates use the following dimensions:

| Property | Measurement |
|---|---:|
| Width | 203.2 mm |
| Height | 93.13 mm |
| Width in inches | 8 inches |
| Height in inches | 3⅔ inches |

These dimensions are based on the CTS-2010 reference size used in the project.

### ⚠️ Important Accuracy Notice

The application does not currently contain physically measured and independently verified field positions for every supported bank.

Actual cheque layouts may vary between banks and cheque books. Printer feed mechanisms, scaling, margins, and hardware differences can also affect alignment.

**Therefore:**

- All bank formats should be treated as reference templates.
- Every format requires a physical test print.
- Always compare test output against your actual cheque leaf.
- Never assume the live preview guarantees physical printing accuracy.

The printable layer contains entered cheque details. It does not reproduce bank logos, MICR lines, account details, signatures, or other bank security features.

> **Important:** Always test on plain paper before printing on an actual cheque leaf.

---

## 🔐 Privacy & Data Handling

ChequePrint India is designed to handle cheque information directly within the browser.

### Privacy Characteristics

- No user registration or login required.
- No application backend required for cheque preparation.
- Cheque details are processed in the browser.
- Cheque information is not sent to an application backend.
- Cheque details are not stored as a persistent cheque history.
- Printer names and alignment profiles are stored using browser local storage.

### Local Storage

Printer configuration and calibration settings are stored locally in the browser.

These settings are specific to the browser and device. Clearing browser site data may remove saved printer preferences and calibration profiles.

---

## ⚠️ Current Limitations

The current version provides a complete cheque preparation workflow, but certain capabilities require further development and physical verification.

- Bank-specific field measurements are not independently verified.
- Production-verified cheque templates are not yet available.
- Test printing is recommended but is not a mandatory hard requirement.
- No administrative interface for creating or verifying bank templates.
- No user authentication system.
- No cloud database or cross-device synchronization.
- Printing depends on browser print settings and the selected printer.

---

## 🔮 Future Enhancements

Potential improvements planned for future versions:

- Physically measured and verified bank-specific templates.
- Dedicated cheque template management interface.
- Advanced printer calibration and verification.
- Expanded bank catalogue with verified formats.
- PDF export functionality.
- Improved cross-browser printing compatibility.
- Automated testing for amount conversion and cheque positioning.
- Enhanced print preview and validation.
- Optional downloadable print reports.

---

## 🎯 Learning Outcomes

This project demonstrates practical implementation of:

- Modern React application development.
- TypeScript and type-safe architecture.
- Component-based UI development.
- TanStack Start and application routing.
- Indian currency conversion and validation.
- Physical measurement-based print layouts.
- Browser-based printing workflows.
- Printer calibration and local storage.
- Responsive frontend development.
- Modular software architecture.

---

## 🔒 Security & Responsible Usage

ChequePrint India is an independent cheque preparation tool.

Users should verify all cheque information before printing and use genuine cheque leaves issued by their respective banks.

The application does not generate bank-issued cheques, reproduce banking security features, or replace official banking procedures.

---

## 📌 Disclaimer

ChequePrint India is an independent software project and is not affiliated with, sponsored by, or officially associated with any bank listed in the application.

Bank names are referenced only to identify the available cheque reference formats.

All cheque layouts are reference templates and should not be considered officially verified bank-specific templates.

The application is provided as-is. Users are responsible for checking cheque details and verifying physical print alignment before using actual cheque leaves.

---

## 👨‍💻 Developer

<p align="center">
  <b>Ashwin Chavhan</b>
  <br/>
  Full-Stack Developer | MCA Student
  <br/><br/>
  <a href="https://github.com/Ashwin-Chavhan">
    <img src="https://img.shields.io/badge/GitHub-Ashwin--Chavhan-181717?style=for-the-badge&logo=github" alt="GitHub Profile" />
  </a>
  <br/><br/>
  <a href="https://github.com/Ashwin-Chavhan/chequeprint-india">
    <img src="https://img.shields.io/badge/Project-ChequePrint%20India-blue?style=for-the-badge&logo=github" alt="Project Repository" />
  </a>
</p>

---

<p align="center">
  <h3 align="center">🏦 ChequePrint India</h3>
  <b>Fill. Align. Print. — On your own printer.</b>
  <br/><br/>
  Built with ❤️ using React, TypeScript & TanStack Start.
  <br/><br/>
  ⭐ If you find this project interesting, consider giving it a star on GitHub!
</p>

## 📏 Cheque Dimensions & Printing Accuracy

The reference templates use the following dimensions:

| Property | Measurement |
|---|---:|
| Width | 203.2 mm |
| Height | 93.13 mm |
| Width in inches | 8 inches |
| Height in inches | 3⅔ inches |

These dimensions are based on the CTS-2010 reference size used in the project.

### ⚠️ Important Accuracy Notice

The application does not currently contain physically measured and independently verified field positions for every supported bank.

Actual cheque layouts may vary between banks and cheque books. Printer feed mechanisms, scaling, margins, and hardware differences can also affect alignment.

**Therefore:**

- All bank formats should be treated as reference templates.
- Every format requires a physical test print.
- Always compare test output against your actual cheque leaf.
- Never assume the live preview guarantees physical printing accuracy.

The printable layer contains entered cheque details. It does not reproduce bank logos, MICR lines, account details, signatures, or other bank security features.

> **Important:** Always test on plain paper before printing on an actual cheque leaf.

---

## 🔐 Privacy & Data Handling

ChequePrint India is designed to handle cheque information directly within the browser.

### Privacy Characteristics

- No user registration or login required.
- No application backend required for cheque preparation.
- Cheque details are processed in the browser.
- Cheque information is not sent to an application backend.
- Cheque details are not stored as a persistent cheque history.
- Printer names and alignment profiles are stored using browser local storage.

### Local Storage

Printer configuration and calibration settings are stored locally in the browser.

These settings are specific to the browser and device. Clearing browser site data may remove saved printer preferences and calibration profiles.

---

## ⚠️ Current Limitations

The current version provides a complete cheque preparation workflow, but certain capabilities require further development and physical verification.

- Bank-specific field measurements are not independently verified.
- Production-verified cheque templates are not yet available.
- Test printing is recommended but is not a mandatory hard requirement.
- No administrative interface for creating or verifying bank templates.
- No user authentication system.
- No cloud database or cross-device synchronization.
- Printing depends on browser print settings and the selected printer.

---

## 🔮 Future Enhancements

Potential improvements planned for future versions:

- Physically measured and verified bank-specific templates.
- Dedicated cheque template management interface.
- Advanced printer calibration and verification.
- Expanded bank catalogue with verified formats.
- PDF export functionality.
- Improved cross-browser printing compatibility.
- Automated testing for amount conversion and cheque positioning.
- Enhanced print preview and validation.
- Optional downloadable print reports.

---

## 🎯 Learning Outcomes

This project demonstrates practical implementation of:

- Modern React application development.
- TypeScript and type-safe architecture.
- Component-based UI development.
- TanStack Start and application routing.
- Indian currency conversion and validation.
- Physical measurement-based print layouts.
- Browser-based printing workflows.
- Printer calibration and local storage.
- Responsive frontend development.
- Modular software architecture.

---

## 🔒 Security & Responsible Usage

ChequePrint India is an independent cheque preparation tool.

Users should verify all cheque information before printing and use genuine cheque leaves issued by their respective banks.

The application does not generate bank-issued cheques, reproduce banking security features, or replace official banking procedures.

---

## 📌 Disclaimer

ChequePrint India is an independent software project and is not affiliated with, sponsored by, or officially associated with any bank listed in the application.

Bank names are referenced only to identify the available cheque reference formats.

All cheque layouts are reference templates and should not be considered officially verified bank-specific templates.

The application is provided as-is. Users are responsible for checking cheque details and verifying physical print alignment before using actual cheque leaves.

---

## 👨‍💻 Developer

<p align="center">
  <b>Ashwin Chavhan</b>
  <br/>
  Full-Stack Developer | MCA Student
  <br/><br/>
  <a href="https://github.com/Ashwin-Chavhan">
    <img src="https://img.shields.io/badge/GitHub-Ashwin--Chavhan-181717?style=for-the-badge&logo=github" alt="GitHub Profile" />
  </a>
  <br/><br/>
  <a href="https://github.com/Ashwin-Chavhan/chequeprint-india">
    <img src="https://img.shields.io/badge/Project-ChequePrint%20India-blue?style=for-the-badge&logo=github" alt="Project Repository" />
  </a>
</p>

---

<p align="center">
  <h3 align="center">🏦 ChequePrint India</h3>
  <b>Fill. Align. Print. — On your own printer.</b>
  <br/><br/>
  Built with ❤️ using React, TypeScript & TanStack Start.
  <br/><br/>
  ⭐ If you find this project interesting, consider giving it a star on GitHub!
</p>
