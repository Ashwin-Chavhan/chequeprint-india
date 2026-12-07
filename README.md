ChequePrint India

Fill. Align. Print. — On your own printer.

A browser-based cheque-filling and printing application designed for Indian bank cheques. Select a bank, enter payment details, preview your cheque, calibrate printer alignment, and print using physical measurement-based layouts.

Overview

ChequePrint India simplifies the process of filling and printing Indian bank cheques directly from your browser.

The application provides a guided workflow for selecting a bank and cheque format, entering payment information, adjusting printer alignment, and reviewing the final output before printing.

It is designed to make cheque preparation more convenient while giving users control over printer positioning and print settings.

Important accuracy notice

The application uses CTS-2010 reference cheque dimensions (203.2 × 93.13 mm), but the field positions have not been physically measured and independently verified for every supported bank.

Every listed bank format is currently a reference template and requires a test print. Always print on plain paper first, compare the result against your actual cheque leaf, and verify alignment before using a real cheque.

Key Features
Guided Cheque Printing Workflow

A structured five-step process makes cheque preparation straightforward:

Select Bank – Browse or search the supported Indian bank catalogue.
Choose Format – Select the savings or current reference format.
Enter Details – Add cheque date, payee, amount, and cheque type.
Align Printer – Adjust horizontal and vertical printer positioning.
Review & Print – Check the final preview, warnings, and print settings.
Bank Catalogue
Searchable catalogue of 20 Indian banks.
Two reference formats per bank: savings and current.
Consistent format selection across supported banks.
Bank-specific physical measurements are not yet independently verified.
Live Cheque Preview
Real-time preview as cheque information changes.
Clear representation of cheque fields.
Amount and payee positioning checks.
Final review before printing.
Indian Currency Support
Indian Rupee (INR) amount handling.
Automatic amount-to-words conversion.
Indian numbering system, including lakh and crore.
Support for amounts containing up to two decimal places.
Editable amount-in-words field with consistency validation.
Cheque Type Support

Depending on the selected reference format:

Self
Bearer
Order
A/C Payee
Printer Calibration
Horizontal and vertical alignment adjustments.
Fine adjustment increments of 0.5 mm.
Separate calibration profiles for each printer and cheque format.
Saved printer and alignment preferences.
Test-print marks to help verify physical positioning.
Print Validation

Before printing, the application checks:

Amount validity.
Payee text fit.
Amount-in-words consistency.
Test-print status.
Printer and alignment settings.
Physical-Size Printing
Print layout defined using millimetres and points.
Reference cheque dimensions of 203.2 × 93.13 mm.
Dedicated printable surface.
Separation between the interactive preview and final print output.
Designed for printing at 100% scale.
Supported Banks

The current bank catalogue includes 20 Indian banks:

# Bank

01 State Bank of India
02 HDFC Bank
03 ICICI Bank
04 Axis Bank
05 Bank of Baroda
06 Punjab National Bank
07 Kotak Mahindra Bank
08 Canara Bank
09 Union Bank of India
10 Indian Bank
11 Bank of India
12 Central Bank of India
13 UCO Bank
14 Bank of Maharashtra
15 Indian Overseas Bank
16 IndusInd Bank
17 IDFC FIRST Bank
18 Federal Bank
19 RBL Bank
20 Yes Bank

Each bank currently has two catalogue entries:

Savings reference format
Current reference format

Note: These are reference catalogue entries, not production-verified bank-specific cheque templates. Actual cheque layouts may differ between banks and cheque books.

How It Works

1. Select Your Bank

Choose your bank from the searchable catalogue or select one of the popular banks.

2. Select the Cheque Format

Choose the savings or current reference format that most closely matches your physical cheque leaf.

3. Enter Cheque Details

Enter the required payment information:

Cheque date
Payee name
Amount in INR
Cheque type
Amount in words

The application automatically generates the amount in words. Users can edit it when necessary.

4. Calibrate Printer Alignment

Print a test sheet on plain paper.

Compare its positioning with your actual cheque leaf and adjust the horizontal and vertical alignment using 0.5 mm increments.

Printer alignment settings are saved separately for each printer and cheque format.

5. Review and Print

Review the cheque preview and validation warnings.

When ready:

Load the cheque correctly into your printer.
Open the browser print dialog.
Select 100% scale.
Disable Fit to Page.
Verify paper size and printer margins.
Print only after confirming physical alignment.
Cheque Dimensions & Accuracy

The application uses the following reference dimensions:

Property Measurement
Width 203.2 mm
Height 93.13 mm
Width (inches) 8 inches
Height (inches) 3⅔ inches

These dimensions are based on the CTS-2010 reference size used by the project.

Important Limitations
Bank-specific field positions have not been physically measured and verified.
Different banks and cheque books may have different field placements.
Printer feed mechanisms and scaling settings can affect alignment.
A live preview does not guarantee accurate physical placement.
Every template requires physical test printing and alignment.

The application does not reproduce bank logos, MICR lines, account details, signatures, or other bank security features.

Always verify the printed output on plain paper before printing on an actual cheque leaf.

Amount Validation & Formatting

ChequePrint India supports Indian currency formatting and amount validation.

Supported Amount Range
Currency: Indian Rupee (INR).
Maximum supported amount: ₹99,99,99,999.99.
Maximum decimal precision: Two decimal places.
Minimum valid amount: Greater than zero.
Amount in Words

The application uses Indian numbering conventions, including:

Thousand
Lakh
Crore

The amount-in-words field is checked against the numeric amount.

If manually edited wording does not match the automatically generated value, printing is blocked until the wording matches again.

Users can reset the field to restore the automatically generated wording.

Privacy & Data Handling

ChequePrint India is designed to handle cheque information directly in the browser.

No account registration is required.
Cheque details are processed within the browser.
Cheque details are not sent to an application backend.
Cheque details are not maintained as a saved cheque history.
Printer names and alignment profiles are stored in browser local storage.
Printer preferences remain specific to the browser and device.

Clearing browser site data may remove saved printer and alignment settings.

Technology Stack

Built using modern React and TypeScript technologies.

Technology Purpose
React 19 User interface
TypeScript Type-safe application development
TanStack Start Full-stack React application framework
TanStack Router File-based routing
Vite Development and build tooling
Tailwind CSS v4 Styling and responsive UI
Lucide React Icon library
Browser Print API / CSS Print functionality
Local Storage Printer calibration preferences
Getting Started

Follow these steps to run ChequePrint India locally.

Prerequisites

Make sure you have installed:

Node.js (compatible with the project's dependencies)
npm
Git (optional)

1. Clone the Repository
   bash
   git clone <your-repository-url>

Alternatively, download the project ZIP and extract it.

2. Navigate to the Project Directory
   bash
   cd chequeprint-india

3. Install Dependencies
   bash
   npm install

4. Start the Development Server
   bash
   npm run dev

Open the local URL displayed in your terminal.

Available Scripts
Command Description
npm run dev Start the development server
npm run build Create a production build
npm run build:dev Create a development-mode build
npm run preview Preview the production build
npm run lint Run ESLint
npm run format Format project files using Prettier
Project Structure
text
chequeprint-india/
│
├── public/
│ └── favicon.png
│
├── src/
│ ├── components/
│ │ └── cheque/
│ │ ├── ChequeLeaf.tsx
│ │ └── PrintSurface.tsx
│ │
│ ├── data/
│ │ └── cheque-registry.ts
│ │
│ ├── lib/
│ │ └── cheque/
│ │ ├── amount.ts
│ │ ├── calibration.ts
│ │ ├── render.ts
│ │ ├── types.ts
│ │ └── units.ts
│ │
│ ├── routes/
│ │ ├── index.tsx
│ │ └── __root.tsx
│ │
│ └── styles.css
│
├── package.json
├── tsconfig.json
└── vite.config.ts

Important Modules
File Responsibility
ChequeLeaf.tsx Interactive cheque preview
PrintSurface.tsx Physical-size cheque print output
cheque-registry.ts Bank catalogue and reference formats
amount.ts INR validation and amount-to-words conversion
calibration.ts Printer alignment and local storage
render.ts Cheque field values and print validation
types.ts TypeScript types and interfaces
units.ts Millimetre, inch, and point conversions
index.tsx Main cheque printing workflow
__root.tsx Shared application shell
styles.css Application styling and print styles
Current Limitations & Future Improvements

The current version provides a functional cheque preparation and printing workflow. There are several opportunities for further development.

Potential improvements include:

Physically measure and verify templates for individual banks.
Introduce production-verified bank-specific cheque layouts.
Add a template management interface.
Improve printer calibration and verification workflows.
Expand compatibility testing across printers and browsers.
Add more bank formats where verified measurements are available.
Introduce optional PDF export.
Add automated tests for amount conversion and print positioning.

These are potential future improvements, not features currently claimed as implemented.

Security & Responsible Usage

ChequePrint India is intended as a convenience tool for preparing cheque payment details.

Users are responsible for:

Verifying cheque details before printing.
Confirming the payee and amount.
Testing printer alignment.
Using genuine cheque leaves issued by their bank.
Protecting their cheque information and printed documents.

The application does not generate valid bank-issued cheques or replace official banking processes.

Disclaimer

ChequePrint India is an independent software project and is not affiliated with, endorsed by, or officially associated with any bank listed in the application.

All bank names are used solely to identify the reference cheque formats available in the catalogue.

The application is provided as-is. Printing accuracy depends on the actual cheque format, printer hardware, browser settings, and manual calibration.

Always verify the output before using an actual cheque leaf.

License

No open-source license has been specified yet.

Add an appropriate LICENSE file before distributing the project under an open-source license.

<div align="center">

ChequePrint India

Fill. Align. Print. — On your own printer.

Built with React, TypeScript & TanStack Start.

</div>
