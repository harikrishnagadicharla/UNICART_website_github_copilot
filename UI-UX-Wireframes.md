# UI/UX Wireframe Descriptions
## Unicart E-commerce Application

### Document Information
- **Project Name**: Unicart E-commerce Application
- **Version**: 0.1.0
- **Document Type**: UI/UX Wireframe Descriptions
- **Document Date**: Generated from codebase analysis
- **Design System**: Tailwind CSS with responsive grid layouts

---

## 1. Application Architecture Overview

### 1.1 Layout Structure
- **Root Layout**: `min-h-screen flex flex-col` - Full height flexbox container
- **Header**: Fixed navigation bar with shadow
- **Main Content**: `flex-1 container mx-auto px-4 py-8` - Flexible content area with max-width container
- **Container Max Width**: 1100px (defined in globals.css)
- **Background**: Gray-50 (`bg-gray-50`) with gray-900 text (`text-gray-900`)

### 1.2 Navigation System
- **Position**: Fixed header with white background and shadow
- **Layout**: Horizontal flex container with space-between alignment
- **Brand**: "Unicart" logo (text-xl font-bold) on the left
- **Navigation Links**: Horizontal list with gap-4 spacing
- **Responsive**: Maintains horizontal layout across all screen sizes
- **Authentication States**: Dynamic content based on user login status

---

## 2. Page-by-Page Wireframe Descriptions

### 2.1 Homepage (`/`)

#### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR (Fixed)                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              HERO SECTION                       │   │
│  │  • Full-width background image                 │   │
│  │  • Height: h-64 md:h-96 (256px/384px)         │   │
│  │  • Overlay text: "Welcome to Unicart"         │   │
│  │  • Subtitle: "Shop the best products..."      │   │
│  │  • CTA Button: "Shop Now" (blue-600)          │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              CATEGORIES SECTION                 │   │
│  │  • Title: "Categories" (text-2xl font-bold)    │   │
│  │  • Grid: 2 cols md:4 cols                      │   │
│  │  • Cards: Electronics, Books, Fashion,         │   │
│  │    Groceries                                    │   │
│  │  • Each card: bg-white p-6 rounded shadow      │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │            FEATURED PRODUCTS SECTION            │   │
│  │  • Header: "Featured Products" + "View all"    │   │
│  │  • Grid: 1 col sm:2 md:3 lg:4 cols            │   │
│  │  • Product cards with images, titles, prices  │   │
│  │  • Random offer badges (5-30% OFF)           │   │
│  │  • Star ratings (deterministic)                │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │                FOOTER SECTION                   │   │
│  │  • About Unicart description                    │   │
│  │  • Links: About, Contact, Help                 │   │
│  │  • Opens in new tabs                           │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Responsive Behavior
- **Mobile**: Single column layout, smaller hero height
- **Tablet**: 2-column category grid, 2-3 column product grid
- **Desktop**: 4-column category grid, 4-column product grid

#### Interactive Elements
- **Hero CTA**: "Shop Now" button links to `/products`
- **Category Cards**: Link to `/products?category={category}`
- **Product Cards**: Link to individual product pages
- **Footer Links**: Open in new tabs

---

### 2.2 Products Page (`/products`)

#### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR (Fixed)                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              PAGE HEADER                        │   │
│  │  • Title: "Products" (text-2xl font-bold)      │   │
│  │  • Controls: Category filter, Sort dropdown,   │   │
│  │    Add Product (admin only)                     │   │
│  │  • Layout: flex flex-col md:flex-row           │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │            ADMIN ADD PRODUCT FORM                │   │
│  │  • Visible only for admin@example.com           │   │
│  │  • Grid: 1 col md:4 cols                        │   │
│  │  • Fields: Title, Price, Category, Image URL   │   │
│  │  • Submit: "Create Product" (green-600)        │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              PRODUCTS GRID                      │   │
│  │  • Grid: 1 col sm:2 lg:3 cols                  │   │
│  │  • Each product: ProductCard component          │   │
│  │  • Admin overlay: Remove button (red-600)      │   │
│  │  • Position: absolute top-2 right-2             │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Filtering & Sorting
- **Category Filter**: Dropdown with "All" + dynamic categories
- **Sort Options**: Default, Price Low-High, Price High-Low
- **URL Integration**: Category parameter in URL (`?category=Electronics`)

#### Admin Features
- **Add Product Form**: Toggle visibility with "Add Product" button
- **Remove Product**: Red button overlay on each product card
- **Access Control**: Only visible for `admin@example.com`

---

### 2.3 Product Detail Page (`/products/[id]`)

#### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR (Fixed)                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              PRODUCT DETAIL CARD                │   │
│  │  • Container: max-w-3xl mx-auto                 │   │
│  │  • Background: bg-white p-6 rounded shadow      │   │
│  │  • Title: Product name (text-2xl font-bold)    │   │
│  │                                                 │   │
│  │  ┌─────────────────┐ ┌─────────────────────────┐ │   │
│  │  │   PRODUCT IMAGE │ │    PRODUCT INFO         │ │   │
│  │  │   • w-1/2 h-96  │ │    • Price (text-lg)   │ │   │
│  │  │   • object-cover│ │    • Category           │ │   │
│  │  │   • rounded     │ │    • Wishlist button   │ │   │
│  │  └─────────────────┘ └─────────────────────────┘ │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Product Information
- **Image**: Half-width, 384px height, rounded corners
- **Price**: Large font, semibold weight
- **Category**: Displayed as text
- **Wishlist Button**: Toggle state with color change (red when active)

#### Error Handling
- **Not Found**: "Product not found" message
- **Loading**: Component waits for product data

---

### 2.4 Shopping Cart Page (`/cart`)

#### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR (Fixed)                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              CART HEADER                         │   │
│  │  • Title: "Your Cart" (text-2xl font-bold)     │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              EMPTY STATE                         │   │
│  │  • Message: "Your cart is empty."               │   │
│  │  • Visible when items.length === 0              │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              CART ITEMS LIST                    │   │
│  │  • Container: space-y-4                          │   │
│  │  • Each item: flex items-center gap-4           │   │
│  │  • Background: bg-white p-4 rounded shadow     │   │
│  │                                                 │   │
│  │  ┌─────┐ ┌─────────────┐ ┌─────┐ ┌─────┐ ┌───┐ │   │
│  │  │ IMG │ │ PRODUCT INFO │ │ QTY │ │ $   │ │ X │ │   │
│  │  │24x16│ │ Title + $   │ │ +/- │ │     │ │   │ │   │
│  │  └─────┘ └─────────────┘ └─────┘ └─────┘ └───┘ │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              CART SUMMARY                       │   │
│  │  • Layout: flex items-center justify-between   │   │
│  │  • Total: "Total: $X.XX" (text-lg font-semibold)│   │
│  │  • Checkout: "Checkout" button (blue-600)      │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Cart Item Layout
- **Image**: 96x64px (w-24 h-16), object-cover, rounded
- **Product Info**: Title (font-semibold) + price (text-sm text-gray-600)
- **Quantity Controls**: Minus/Plus buttons with disabled state
- **Item Total**: Individual item calculation
- **Remove Button**: Red text, small font

#### Quantity Management
- **Minimum**: Quantity cannot go below 1
- **Disabled State**: Minus button disabled when quantity = 1
- **Real-time Update**: Total recalculated on changes

---

### 2.5 Checkout Page (`/checkout`)

#### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR (Fixed)                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              CHECKOUT HEADER                     │   │
│  │  • Background: bg-gray-900 text-white           │   │
│  │  • Brand: "Unicart" (text-lg font-bold)        │   │
│  │  • Rounded corners: rounded-md                  │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              PAGE TITLE                         │   │
│  │  • "Checkout" (text-2xl font-bold)             │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              TWO-COLUMN LAYOUT                  │   │
│  │  • Container: flex flex-col lg:flex-row gap-8  │   │
│  │                                                 │   │
│  │  ┌─────────────────────┐ ┌─────────────────────┐ │   │
│  │  │   SHIPPING FORM     │ │   ORDER SUMMARY      │ │   │
│  │  │   • w-full lg:w-2/3 │ │   • w-full lg:w-1/3 │ │   │
│  │  │   • bg-white        │ │   • bg-white        │ │   │
│  │  │   • rounded-2xl     │ │   • rounded-2xl     │ │   │
│  │  │   • p-6 shadow-md   │ │   • p-6 shadow-md   │ │   │
│  │  │   • sticky top-6    │ │                     │ │   │
│  │  └─────────────────────┘ └─────────────────────┘ │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Shipping Form (Left Column)
```
┌─────────────────────────────────────────────────────────┐
│  SHIPPING INFORMATION                                   │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Full Name    │  Email                          │   │
│  │  [Required]   │  [Required]                     │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Address [Required]                             │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  City        │  State       │  ZIP              │   │
│  │  [Required]   │  [Required]  │  [Required]      │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Country (Dropdown)                             │   │
│  │  • United States, Canada, UK, Australia, etc.   │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  SSL Notice    │  Continue to Payment Button    │   │
│  │  (text-xs)     │  (orange-500)                  │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Order Summary (Right Column)
```
┌─────────────────────────────────────────────────────────┐
│  ORDER SUMMARY                                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Cart Items (max-h-64 overflow-auto)           │   │
│  │  • Image + Title + Qty + Price                 │   │
│  │  • Scrollable if many items                    │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Pricing Breakdown                              │   │
│  │  • Subtotal: $X.XX                             │   │
│  │  • Shipping: $5.00                             │   │
│  │  • Tax: $X.XX (7%)                             │   │
│  │  • Total: $X.XX (text-lg font-semibold)        │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Continue to Payment Button                     │   │
│  │  (orange-500, full width)                      │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  SSL Encryption Notice                          │   │
│  │  (text-xs text-gray-500, centered)              │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Form Styling
- **Input Fields**: `border border-gray-200 rounded-lg px-3 py-2 shadow-sm`
- **Focus States**: `focus:outline-none focus:ring-2 focus:ring-orange-200`
- **Required Fields**: All fields marked as required
- **Grid Layouts**: Responsive grids for form organization

---

### 2.6 Payment Page (`/payment`)

#### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR (Fixed)                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              PAYMENT HEADER                     │   │
│  │  • Background: bg-gray-900 text-white           │   │
│  │  • Brand: "Unicart" (text-lg font-bold)        │   │
│  │  • Rounded corners: rounded-md                  │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              NAVIGATION BREADCRUMB              │   │
│  │  • "← Back to Checkout" link                   │   │
│  │  • Page title: "Payment"                       │   │
│  │  • Subtitle: "Complete your secure payment"    │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              TWO-COLUMN LAYOUT                  │   │
│  │  • Container: flex flex-col lg:flex-row gap-8  │   │
│  │                                                 │   │
│  │  ┌─────────────────────┐ ┌─────────────────────┐ │   │
│  │  │   PAYMENT FORM      │ │   ORDER SUMMARY      │ │   │
│  │  │   • w-full lg:w-2/3 │ │   • w-full lg:w-1/3 │ │   │
│  │  │   • bg-white        │ │   • bg-white        │ │   │
│  │  │   • rounded-2xl     │ │   • rounded-2xl     │ │   │
│  │  │   • p-6 shadow-md    │ │   • p-6 shadow-md   │ │   │
│  │  │   • sticky top-6     │ │                     │ │   │
│  │  └─────────────────────┘ └─────────────────────┘ │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Payment Form (Left Column)
```
┌─────────────────────────────────────────────────────────┐
│  PAYMENT METHOD                                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │  ○ Credit / Debit Card (defaultChecked)         │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Card Number [Required]                          │   │
│  │  Default: "1234 5678 9012 3456"                 │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Cardholder Name [Required]                      │   │
│  │  Default: "John Doe"                             │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Expiry (MM/YY)  │  CVV                         │   │
│  │  Default: "12/26" │  Default: "123"             │   │
│  │  [Required]       │  [Required]                 │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  SSL Security Icon │  Pay $X.XX Button          │   │
│  │  (green checkmark) │  (orange-500)              │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Order Summary (Right Column)
```
┌─────────────────────────────────────────────────────────┐
│  ORDER SUMMARY                                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │  SHIPPING ADDRESS                                │   │
│  │  • Customer User                                 │   │
│  │  • hyd pragati nagar, hyderabad                  │   │
│  │  • telangana 5350043, US                        │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Cart Items (max-h-48 overflow-auto)            │   │
│  │  • Image + Title + Qty + Price                  │   │
│  │  • Scrollable if many items                     │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Pricing Breakdown                              │   │
│  │  • Subtotal: $X.XX                             │   │
│  │  • Shipping: $5.00                             │   │
│  │  • Tax: $X.XX (7%)                             │   │
│  │  • Total: $X.XX (text-lg font-semibold)        │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  SSL Encryption Notice                          │   │
│  │  (text-xs text-gray-500, centered)              │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Security Features
- **SSL Indicators**: Green checkmark icon with "Secure payment (SSL)" text
- **Mock Payment**: Alert message "Payment flow placeholder — implement payment gateway"
- **Pre-filled Data**: Default card details for testing

---

### 2.7 Authentication Pages

#### Login Page (`/login`)
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR (Fixed)                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              LOGIN CARD                         │   │
│  │  • Container: max-w-md mx-auto                  │   │
│  │  • Background: bg-white p-6 rounded shadow      │   │
│  │                                                 │   │
│  │  ┌─────────────────────────────────────────┐   │   │
│  │  │  LOGIN FORM                             │   │   │
│  │  │  • Title: "Login" (text-xl font-bold)  │   │   │
│  │  │  • Error message (red-600)              │   │   │
│  │  │  • Email field [Required]               │   │   │
│  │  │  • Password field [Required]            │   │   │
│  │  │  • Login button (blue-600)              │   │   │
│  │  │  • Register link (text-sm)              │   │   │
│  │  └─────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Register Page (`/register`)
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR (Fixed)                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              REGISTER CARD                       │   │
│  │  • Container: max-w-md mx-auto                  │   │
│  │  • Background: bg-white p-6 rounded shadow      │   │
│  │                                                 │   │
│  │  ┌─────────────────────────────────────────┐   │   │
│  │  │  REGISTER FORM                          │   │   │
│  │  │  • Title: "Register" (text-xl font-bold)│   │   │
│  │  │  • Error message (red-600)              │   │   │
│  │  │  • Name field                           │   │   │
│  │  │  • Email field [Required]               │   │   │
│  │  │  • Password field [Required]            │   │   │
│  │  │  • Register button (blue-600)          │   │   │
│  │  └─────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Profile Page (`/profile`)
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR (Fixed)                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              PROFILE HEADER                     │   │
│  │  • Title: "Profile" (text-2xl font-bold)       │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              USER INFO CARD                     │   │
│  │  • Container: bg-white p-4 rounded shadow      │   │
│  │  • Max width: max-w-md                         │   │
│  │  • Name: {user.name || '-'}                    │   │
│  │  • Email: {user.email}                         │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Authentication Flow
- **Redirect Logic**: Profile page redirects to login if not authenticated
- **Error Handling**: Display error messages for invalid credentials
- **Success Flow**: Login redirects to homepage, Register redirects to login

---

### 2.8 Wishlist Page (`/wishlist`)

#### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR (Fixed)                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              WISHLIST HEADER                     │   │
│  │  • Title: "Wishlist" (text-2xl font-bold)      │   │
│  │  • Clear button (border rounded text-sm)        │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              EMPTY STATE                         │   │
│  │  • Message: "No items in wishlist."             │   │
│  │  • Visible when items.length === 0              │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              WISHLIST GRID                      │   │
│  │  • Grid: 1 col sm:2 lg:3 cols                  │   │
│  │  • Each item: bg-white p-4 rounded shadow      │   │
│  │                                                 │   │
│  │  ┌─────────────────────────────────────────┐   │   │
│  │  │  PRODUCT CARD                           │   │   │
│  │  │  • Image: h-40 w-full object-cover     │   │   │
│  │  │  • Title: font-semibold                 │   │   │
│  │  │  • Price: text-sm                      │   │   │
│  │  │  • Move to Cart button (blue-600)      │   │   │
│  │  └─────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Wishlist Functionality
- **Authentication Required**: Redirects to login if not authenticated
- **Clear All**: Button to remove all items from wishlist
- **Move to Cart**: Adds item to cart and removes from wishlist
- **Product Links**: Clickable images link to product detail pages

---

### 2.9 Order Modal Component

#### Modal Structure
```
┌─────────────────────────────────────────────────────────┐
│              MODAL OVERLAY                              │
│  • Background: fixed inset-0 bg-black/40               │
│  • Position: flex items-center justify-center z-50     │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              MODAL CARD                         │   │
│  │  • Container: bg-white rounded-lg               │   │
│  │  • Size: w-[90%] max-w-2xl p-6                 │   │
│  │                                                 │   │
│  │  ┌─────────────────────────────────────────┐   │   │
│  │  │  ORDER SUMMARY                          │   │   │
│  │  │  • Title: "Order Summary"               │   │   │
│  │  │  • Items list (max-h-64 overflow-auto) │   │   │
│  │  │  • Total calculation                    │   │   │
│  │  │  • Cancel / Place Order buttons         │   │   │
│  │  └─────────────────────────────────────────┘   │   │
│  │                                                 │   │
│  │  ┌─────────────────────────────────────────┐   │   │
│  │  │  PAYMENT CONFIRMATION                   │   │   │
│  │  │  • Card: **** **** **** 4242            │   │   │
│  │  │  • Amount: $X.XX                        │   │   │
│  │  │  • Back / Confirm Payment buttons       │   │   │
│  │  └─────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Modal States
- **Order Summary**: Initial state showing cart items and total
- **Payment Confirmation**: Second state showing payment details
- **Actions**: Cancel, Place Order, Back, Confirm Payment

---

## 3. Component Wireframe Descriptions

### 3.1 ProductCard Component

#### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│              PRODUCT CARD                               │
│  • Container: bg-white rounded-lg shadow               │
│  • Layout: overflow-hidden flex flex-col               │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  PRODUCT IMAGE                                  │   │
│  │  • Link to product detail page                  │   │
│  │  • Size: relative w-full block h-64             │   │
│  │  • Image: fill style objectFit cover            │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  PRODUCT INFO (p-4 flex-1 flex flex-col)       │   │
│  │                                                 │   │
│  │  ┌─────────────────────────────────────────┐   │   │
│  │  │  HEADER (flex items-start justify-between)│   │   │
│  │  │  • Title: font-semibold text-lg          │   │   │
│  │  │  • Action buttons: Share + Wishlist     │   │   │
│  │  └─────────────────────────────────────────┘   │   │
│  │                                                 │   │
│  │  ┌─────────────────────────────────────────┐   │   │
│  │  │  PRICE                                 │   │   │
│  │  │  • text-gray-700 font-medium           │   │   │
│  │  └─────────────────────────────────────────┘   │   │
│  │                                                 │   │
│  │  ┌─────────────────────────────────────────┐   │   │
│  │  │  RATING                                │   │   │
│  │  │  • 5 stars (yellow-400)               │   │   │
│  │  │  • Deterministic based on product ID   │   │   │
│  │  └─────────────────────────────────────────┘   │   │
│  │                                                 │   │
│  │  ┌─────────────────────────────────────────┐   │   │
│  │  │  ADD TO CART BUTTON                    │   │   │
│  │  │  • w-full bg-blue-600 text-white       │   │   │
│  │  │  • py-2 rounded hover:bg-blue-700     │   │   │
│  │  └─────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Interactive Elements
- **Share Button**: Native Web Share API with clipboard fallback
- **Wishlist Button**: Heart icon with toggle state (red when active)
- **Add to Cart**: Adds item to cart with quantity management

---

### 3.2 Navigation Bar Component

#### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                    NAVBAR                               │
│  • Container: bg-white shadow                           │
│  • Layout: container mx-auto px-4 py-4                 │
│  • Flex: flex items-center justify-between             │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  BRAND LOGO                                     │   │
│  │  • "Unicart" (text-xl font-bold)               │   │
│  │  • Link to homepage                             │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  NAVIGATION LINKS                               │   │
│  │  • Container: flex gap-4 items-center           │   │
│  │  • Home, Products, Cart                        │   │
│  │  • Wishlist (authenticated only)               │   │
│  │  • Login / Profile + Logout (conditional)      │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### Authentication States
- **Unauthenticated**: Shows Login link
- **Authenticated**: Shows Profile link and Logout button
- **Wishlist**: Only visible for authenticated users

---

## 4. Responsive Design Patterns

### 4.1 Breakpoint System
- **Mobile**: Default (no prefix)
- **Small**: `sm:` (640px+)
- **Medium**: `md:` (768px+)
- **Large**: `lg:` (1024px+)

### 4.2 Grid Layouts
- **Homepage Categories**: `grid-cols-2 md:grid-cols-4`
- **Featured Products**: `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`
- **Products Page**: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
- **Wishlist**: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`

### 4.3 Form Layouts
- **Checkout Form**: `grid-cols-1 sm:grid-cols-2` and `grid-cols-1 sm:grid-cols-3`
- **Admin Add Product**: `grid-cols-1 md:grid-cols-4`
- **Payment Form**: `grid-cols-3` for expiry/CVV

### 4.4 Two-Column Layouts
- **Checkout/Payment**: `flex flex-col lg:flex-row` with `w-full lg:w-2/3` and `w-full lg:w-1/3`
- **Product Detail**: `flex gap-6` with `w-1/2` and `flex-1`

---

## 5. Color Scheme & Styling

### 5.1 Color Palette
- **Primary Blue**: `blue-600` (#3B82F6) - Main CTA buttons
- **Orange Accent**: `orange-500` (#F97316) - Checkout/Payment buttons
- **Green Success**: `green-600` (#059669) - Admin actions, offers
- **Red Actions**: `red-600` (#DC2626) - Remove buttons, active wishlist
- **Gray Backgrounds**: `gray-50` (#F9FAFB) - Page background
- **Gray Text**: `gray-600` (#4B5563) - Secondary text
- **White Cards**: `bg-white` - Content containers

### 5.2 Typography Scale
- **Page Titles**: `text-2xl font-bold`
- **Section Headers**: `text-lg font-semibold`
- **Product Titles**: `font-semibold text-lg`
- **Body Text**: Default (text-gray-900)
- **Small Text**: `text-sm`
- **Extra Small**: `text-xs`

### 5.3 Spacing System
- **Container Padding**: `px-4 py-8`
- **Card Padding**: `p-4`, `p-6`
- **Form Spacing**: `space-y-4`
- **Grid Gaps**: `gap-4`, `gap-6`, `gap-8`

---

## 6. Interactive States & Animations

### 6.1 Hover States
- **Buttons**: `hover:bg-blue-700`, `hover:bg-orange-600`
- **Cards**: `hover:shadow-md`
- **Links**: `hover:underline`

### 6.2 Focus States
- **Form Inputs**: `focus:outline-none focus:ring-2 focus:ring-orange-200`
- **Accessibility**: Proper focus indicators for keyboard navigation

### 6.3 Disabled States
- **Buttons**: `disabled:opacity-50`
- **Cart Quantity**: Minus button disabled when quantity = 1

### 6.4 Loading States
- **Hydration**: `mounted` state prevents hydration mismatches
- **Product Loading**: Conditional rendering based on data availability

---

## 7. Accessibility Features

### 7.1 Semantic HTML
- **Navigation**: `<nav>` with `<ul>` and `<li>` structure
- **Forms**: Proper `<label>` associations
- **Headings**: Hierarchical heading structure
- **Buttons**: Semantic button elements

### 7.2 ARIA Attributes
- **Form Labels**: Proper label-input associations
- **Button States**: Clear button purposes and states
- **Modal**: Proper modal structure and focus management

### 7.3 Keyboard Navigation
- **Tab Order**: Logical tab sequence through forms
- **Focus Management**: Visible focus indicators
- **Skip Links**: Navigation accessibility

---

## 8. Performance Considerations

### 8.1 Image Optimization
- **Next.js Image**: Optimized loading with `fill` and `objectFit`
- **Responsive Images**: Different sizes for different breakpoints
- **Lazy Loading**: Automatic lazy loading for images

### 8.2 Code Splitting
- **Next.js App Router**: Automatic code splitting
- **Component Loading**: Dynamic imports where appropriate
- **Bundle Optimization**: Minimal JavaScript footprint

### 8.3 State Management
- **Zustand**: Lightweight state management
- **Local Storage**: Client-side persistence
- **Hydration**: Proper SSR/CSR hydration handling

---

*This wireframe document is generated based on comprehensive analysis of the actual codebase and reflects the implemented UI/UX design as of the current version.*
