# Alert24 Safety Systems - Checkout Page

A responsive checkout page built with React that collects traveller details, applies dynamic pricing logic, validates inputs, and generates a comprehensive price summary.

## Features

- ✅ **Traveller Details Management**
  - Add/remove multiple travellers (minimum 1 required)
  - Customer name and contact number for each traveller
  - Simulated thumbprint capture (button-based, no real biometric data)

- ✅ **Travel Date Selection**
  - Date picker with past dates disabled
  - Mandatory field validation

- ✅ **Dynamic Pricing Logic**
  - Ticket cost: Rs.1,000 per person
  - Life jacket cost: Rs.100 per person
  - GST: 18% on ticket price
  - Coupon discounts:
    - NEW10: Rs.100 off (minimum 2 travellers)
    - NEW20: Rs.200 off (minimum 4 travellers)

- ✅ **Comprehensive Price Summary**
  - Number of travellers
  - Ticket total
  - GST amount
  - Life jacket cost
  - Discount (if applicable)
  - Final payable amount

- ✅ **Form Validation**
  - Required field validation
  - Contact number format validation (10 digits)
  - Past date prevention
  - Thumbprint capture requirement

- ✅ **Responsive Design**
  - Mobile-first approach
  - Clean and modern UI
  - Optimized for all screen sizes

## Tech Stack

- React 18.2.0
- HTML5
- CSS3
- JavaScript (ES6+)

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd alert24-checkout
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - The application will automatically open at `http://localhost:3000`
   - If it doesn't open automatically, navigate to the URL manually

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Pricing Logic Explanation

### Base Calculations

1. **Ticket Total** = Number of Travellers × Rs.1,000
2. **GST** = Ticket Total × 18% (0.18)
3. **Life Jacket Total** = Number of Travellers × Rs.100

### Coupon Discount Logic

The system checks coupon codes in the following order:

1. **NEW10 Coupon**
   - Valid when: Number of travellers ≥ 2
   - Discount: Rs.100

2. **NEW20 Coupon**
   - Valid when: Number of travellers ≥ 4
   - Discount: Rs.200

**Note:** If both conditions are met (4+ travellers with NEW20), NEW20 takes precedence as it provides a higher discount.

### Final Amount Calculation

```
Final Payable Amount = Ticket Total + GST + Life Jacket Total - Discount
```

### Example Calculations

**Example 1: 2 travellers with NEW10 coupon**
- Ticket Total: 2 × Rs.1,000 = Rs.2,000
- GST: Rs.2,000 × 18% = Rs.360
- Life Jacket: 2 × Rs.100 = Rs.200
- Discount (NEW10): Rs.100
- Final Amount: Rs.2,000 + Rs.360 + Rs.200 - Rs.100 = Rs.2,460

**Example 2: 4 travellers with NEW20 coupon**
- Ticket Total: 4 × Rs.1,000 = Rs.4,000
- GST: Rs.4,000 × 18% = Rs.720
- Life Jacket: 4 × Rs.100 = Rs.400
- Discount (NEW20): Rs.200
- Final Amount: Rs.4,000 + Rs.720 + Rs.400 - Rs.200 = Rs.4,920

**Example 3: 1 traveller, no coupon**
- Ticket Total: 1 × Rs.1,000 = Rs.1,000
- GST: Rs.1,000 × 18% = Rs.180
- Life Jacket: 1 × Rs.100 = Rs.100
- Discount: Rs.0
- Final Amount: Rs.1,000 + Rs.180 + Rs.100 = Rs.1,280

## Validation Rules

1. **Travel Date**
   - Required field
   - Cannot select past dates
   - Minimum date is today

2. **Traveller Name**
   - Required field
   - Cannot be empty

3. **Contact Number**
   - Required field
   - Must be exactly 10 digits
   - Only numeric characters allowed

4. **Thumbprint Capture**
   - Required for each traveller
   - Simulated via button click
   - Can be reset if needed

## Project Structure

```
alert24-checkout/
│
├── public/                          # Public assets folder
│   └── index.html                   # HTML template with root div
│
├── src/                             # Source code folder
│   ├── App.js                       # Main React component
│   │                                # - State management (travellers, date, coupon, errors)
│   │                                # - Form validation logic
│   │                                # - Dynamic pricing calculations
│   │                                # - Traveller add/remove functionality
│   │                                # - Thumbprint capture simulation
│   │                                # - Form submission handling
│   │
│   ├── App.css                      # Component-specific styles
│   │                                # - Responsive layout styles
│   │                                # - Form styling
│   │                                # - Button styles and animations
│   │                                # - Card and section styling
│   │                                # - Price summary styling
│   │                                # - Mobile responsive breakpoints
│   │
│   ├── index.js                     # React application entry point
│   │                                # - ReactDOM root rendering
│   │                                # - StrictMode wrapper
│   │
│   └── index.css                    # Global styles
│                                      # - CSS reset
│                                      # - Body and base typography
│                                      # - Global color scheme
│
├── node_modules/                     # Dependencies (auto-generated)
│                                    # - React and ReactDOM
│                                    # - react-scripts
│                                    # - All npm dependencies
│
├── package.json                     # Project configuration
│                                    # - Project metadata
│                                    # - Dependencies list
│                                    # - npm scripts (start, build, test)
│                                    # - ESLint configuration
│                                    # - Browserslist configuration
│
├── package-lock.json                # Dependency lock file
│                                    # - Exact versions of all dependencies
│                                    # - Ensures consistent installs
│
├── .gitignore                        # Git ignore rules
│                                    # - node_modules/
│                                    # - build/
│                                    # - .env files
│                                    # - IDE files
│
└── README.md                         # Project documentation
                                      # - Setup instructions
                                      # - Feature list
                                      # - Pricing logic explanation
                                      # - Validation rules
                                      # - Project structure
```

### File Descriptions

#### **public/index.html**
- Main HTML template
- Contains the root `<div id="root">` where React renders
- Meta tags for viewport and theme
- Title: "Alert24 - Checkout"

#### **src/App.js**
- Main application component (342 lines)
- **State Management:**
  - `travellers`: Array of traveller objects (name, contact, email, thumbprintCaptured)
  - `travelDate`: Selected travel date
  - `couponCode`: Applied coupon code
  - `errors`: Validation error messages
  - `submitted`: Form submission status
- **Key Functions:**
  - `addTraveller()`: Adds new traveller to the list
  - `removeTraveller(id)`: Removes a traveller (min 1 required)
  - `updateTraveller(id, field, value)`: Updates traveller data
  - `handleThumbprintCapture(id)`: Simulates thumbprint capture
  - `validateForm()`: Validates all form fields
  - `calculatePricing()`: Calculates ticket, GST, life jacket, discount, and final amount
  - `handleSubmit(e)`: Handles form submission
- **Constants:**
  - `TICKET_PRICE = 1000`
  - `LIFE_JACKET_PRICE = 100`
  - `GST_RATE = 0.18`
  - `COUPONS`: Object with NEW10 and NEW20 coupon details

#### **src/App.css**
- Component styling (639 lines)
- **Layout Styles:**
  - `.App`: Main container with white background
  - `.container`: Centered form container (max-width: 700px)
  - `.header`: Gradient header with company name
  - `.checkout-form`: Form wrapper with padding
- **Form Styles:**
  - `.form-section`: Section containers with borders
  - `.form-group`: Input field groups
  - `.traveller-card`: Individual traveller card styling
  - `.price-summary`: Price breakdown section
- **Interactive Elements:**
  - Button styles (add, remove, capture, submit)
  - Input focus states
  - Hover effects and transitions
  - Error message styling
- **Responsive Design:**
  - Mobile breakpoints (@media queries)
  - Tablet and desktop optimizations
  - Flexible layouts for all screen sizes

#### **src/index.js**
- React application entry point
- Imports React, ReactDOM, and App component
- Renders App into root div with StrictMode

#### **src/index.css**
- Global CSS reset and base styles
- Body and typography defaults
- White background color
- Font family definitions

#### **package.json**
- Project metadata and configuration
- **Dependencies:**
  - `react: ^18.2.0`
  - `react-dom: ^18.2.0`
  - `react-scripts: ^5.0.1`
- **Scripts:**
  - `npm start`: Start development server
  - `npm run build`: Create production build
  - `npm test`: Run tests
  - `npm run eject`: Eject from Create React App
- **Configuration:**
  - ESLint extends "react-app"
  - Browserslist for production and development targets

## Key Components

### App.js

The main component that handles:
- State management for travellers, date, coupon, and errors
- Form validation logic
- Price calculation logic
- Dynamic traveller addition/removal
- Thumbprint capture simulation

### Pricing Constants

```javascript
const TICKET_PRICE = 1000;
const LIFE_JACKET_PRICE = 100;
const GST_RATE = 0.18;

const COUPONS = {
  NEW10: { minTravellers: 2, discount: 100 },
  NEW20: { minTravellers: 4, discount: 200 }
};
```

## Notes

- **No Backend Required**: This is a frontend-only application
- **Simulated Thumbprint**: The thumbprint capture is simulated using a button. No real biometric data is collected or processed
- **Real-time Calculations**: All pricing calculations update dynamically as you add/remove travellers or apply coupons
- **Responsive Design**: The UI adapts to different screen sizes, with a mobile-first approach

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for Alert24 Safety Systems internship assignment.

## Author

Developed as part of the Alert24 Frontend Internship Assignment.

