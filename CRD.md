# Customer Requirement Document (CRD)
## Unicart E-commerce Application

### Document Information
- **Project Name**: Unicart E-commerce Application
- **Version**: 0.1.0
- **Technology Stack**: Next.js 14.0.0, React 18.2.0, TypeScript, Tailwind CSS, Zustand
- **Document Date**: Generated from codebase analysis

---

## 1. Executive Summary

Unicart is a modern e-commerce web application built with Next.js and React, designed to provide a seamless online shopping experience. The application features a comprehensive product catalog, user authentication, shopping cart functionality, wishlist management, and a complete checkout process with payment integration.

---

## 2. Business Requirements

### 2.1 Business Objectives
- Provide an intuitive online shopping platform for customers
- Enable product browsing and purchasing across multiple categories
- Implement secure user authentication and account management
- Support wishlist functionality for future purchases
- Facilitate seamless checkout and payment processing

### 2.2 Target Users
- **Regular Customers**: Browse products, manage cart, create wishlists, complete purchases
- **Administrators**: Manage product catalog, add/remove products (admin@example.com)

---

## 3. Functional Requirements

### 3.1 User Authentication & Authorization

#### 3.1.1 User Registration
- **Requirement**: Users must be able to create new accounts
- **Implementation**: 
  - Registration form with fields: Name, Email, Password
  - Email validation and duplicate prevention
  - Password storage in localStorage
  - Admin email (admin@example.com) cannot be registered by regular users

#### 3.1.2 User Login
- **Requirement**: Registered users must be able to log in
- **Implementation**:
  - Login form with Email and Password fields
  - Credential validation against stored user data
  - Session management using localStorage
  - Automatic redirect to home page after successful login

#### 3.1.3 User Logout
- **Requirement**: Users must be able to log out securely
- **Implementation**:
  - Logout button in navigation bar
  - Clear user session data
  - Redirect to home page

#### 3.1.4 Admin Privileges
- **Requirement**: Admin users have special privileges
- **Implementation**:
  - Admin user: admin@example.com with password Admin@123
  - Admin can add/remove products from catalog
  - Admin sees additional UI elements for product management

### 3.2 Product Management

#### 3.2.1 Product Catalog
- **Requirement**: Display products with essential information
- **Implementation**:
  - Product data structure: id, title, price, category, image
  - Pre-loaded products: Vintage Camera, Leather Wallet, Running Shoes, Ceramic Mug, Wireless Headphones, Canvas Backpack
  - Product images sourced from Unsplash
  - Categories: Electronics, Accessories, Footwear, Home

#### 3.2.2 Product Display
- **Requirement**: Show products in organized layouts
- **Implementation**:
  - Homepage: Featured products section (first 6 products)
  - Products page: Grid layout with all products
  - Individual product pages with detailed view
  - Product cards with image, title, price, rating, and action buttons

#### 3.2.3 Product Filtering & Sorting
- **Requirement**: Users must be able to filter and sort products
- **Implementation**:
  - Category filtering: All, Electronics, Books, Fashion, Groceries
  - Price sorting: Low to High, High to Low
  - URL-based category filtering (?category=Electronics)

#### 3.2.4 Product Rating System
- **Requirement**: Display product ratings for user guidance
- **Implementation**:
  - Deterministic rating based on product ID (1-5 stars)
  - Visual star rating display
  - Consistent rating across sessions

#### 3.2.5 Admin Product Management
- **Requirement**: Admins must be able to manage product catalog
- **Implementation**:
  - Add Product form with fields: Title, Price, Category, Image URL
  - Remove product functionality
  - Admin-only UI elements visible when logged in as admin

### 3.3 Shopping Cart Functionality

#### 3.3.1 Add to Cart
- **Requirement**: Users must be able to add products to cart
- **Implementation**:
  - "Add to Cart" button on product cards
  - Cart item structure: id, title, price, image, quantity
  - Automatic quantity increment for existing items

#### 3.3.2 Cart Management
- **Requirement**: Users must be able to manage cart contents
- **Implementation**:
  - View cart page with item list
  - Quantity increment/decrement buttons
  - Remove item functionality
  - Real-time total calculation
  - Cart persistence using Zustand store

#### 3.3.3 Cart Display
- **Requirement**: Show cart contents clearly
- **Implementation**:
  - Item images, titles, prices, and quantities
  - Individual item totals
  - Overall cart total
  - Empty cart state handling

### 3.4 Wishlist Management

#### 3.4.1 Add to Wishlist
- **Requirement**: Users must be able to save products for later
- **Implementation**:
  - Heart icon toggle on product cards
  - Wishlist functionality requires user authentication
  - Visual feedback for wishlist status (filled/unfilled heart)

#### 3.4.2 Wishlist Page
- **Requirement**: Users must be able to view and manage wishlist
- **Implementation**:
  - Dedicated wishlist page
  - Grid layout showing wishlist items
  - "Move to Cart" functionality
  - Clear wishlist option
  - Authentication required (redirects to login if not authenticated)

### 3.5 Checkout Process

#### 3.5.1 Checkout Page
- **Requirement**: Users must be able to complete purchase process
- **Implementation**:
  - Shipping information form with fields:
    - Full name, Email, Address, City, State, ZIP, Country
  - Order summary sidebar
  - Subtotal, shipping ($5.00), tax (7%), and total calculations
  - Continue to Payment button

#### 3.5.2 Payment Processing
- **Requirement**: Users must be able to complete payment
- **Implementation**:
  - Payment form with card details: Card number, Cardholder name, Expiry, CVV
  - Mock payment processing (placeholder implementation)
  - Order summary display
  - SSL security indicators

### 3.6 Navigation & User Interface

#### 3.6.1 Navigation Bar
- **Requirement**: Consistent navigation across all pages
- **Implementation**:
  - Brand logo (Unicart)
  - Navigation links: Home, Products, Cart
  - Conditional links based on authentication status
  - Wishlist link (authenticated users only)
  - Login/Logout functionality

#### 3.6.2 Responsive Design
- **Requirement**: Application must work on different screen sizes
- **Implementation**:
  - Tailwind CSS responsive classes
  - Mobile-first design approach
  - Grid layouts that adapt to screen size
  - Flexible navigation and form layouts

### 3.7 Additional Features

#### 3.7.1 Product Sharing
- **Requirement**: Users must be able to share products
- **Implementation**:
  - Share button on product cards
  - Native Web Share API support
  - Clipboard fallback for unsupported browsers
  - Share content includes product title, price, and URL

#### 3.7.2 Offer Display
- **Requirement**: Show promotional offers on products
- **Implementation**:
  - Random offer percentages (5-30% OFF)
  - Green text styling for offer display
  - Displayed on homepage featured products

---

## 4. Technical Requirements

### 4.1 Technology Stack
- **Frontend Framework**: Next.js 14.0.0 with App Router
- **UI Library**: React 18.2.0
- **Styling**: Tailwind CSS 3.4.13
- **State Management**: Zustand 4.4.0
- **Language**: TypeScript 5.3.3
- **Build Tools**: PostCSS, Autoprefixer

### 4.2 Data Storage
- **Client-side Storage**: localStorage for user data, cart, wishlist, and products
- **Data Persistence**: All user data persists across browser sessions
- **Default Data**: Pre-loaded product catalog and admin user

### 4.3 Performance Requirements
- **Image Optimization**: Next.js Image component for optimized loading
- **Code Splitting**: Automatic with Next.js
- **Responsive Images**: Object-fit cover for consistent display

### 4.4 Security Requirements
- **Authentication**: Client-side session management
- **Data Validation**: Form validation for user inputs
- **Secure Checkout**: SSL encryption indicators
- **Admin Protection**: Admin email cannot be registered by regular users

---

## 5. User Interface Requirements

### 5.1 Design System
- **Color Scheme**: Blue primary (#3B82F6), Orange accent (#F97316), Gray neutrals
- **Typography**: System fonts with Tailwind's font classes
- **Spacing**: Consistent spacing using Tailwind's spacing scale
- **Shadows**: Subtle shadows for cards and modals

### 5.2 Page Layouts
- **Homepage**: Hero section, categories grid, featured products
- **Products Page**: Filter/sort controls, product grid, admin controls
- **Cart Page**: Item list, quantity controls, checkout button
- **Checkout Page**: Two-column layout (form + summary)
- **Payment Page**: Payment form with order summary

### 5.3 Interactive Elements
- **Buttons**: Hover states, disabled states, loading states
- **Forms**: Focus states, validation feedback, required field indicators
- **Modals**: Backdrop overlay, close functionality
- **Navigation**: Active states, conditional visibility

---

## 6. Data Models

### 6.1 Product Model
```typescript
type Product = {
  id: string
  title: string
  price: number
  category: string
  image: string
}
```

### 6.2 User Model
```typescript
type User = {
  email: string
  password: string
  name?: string
}
```

### 6.3 Cart Item Model
```typescript
type CartItem = {
  id: string
  title: string
  price: number
  image: string
  quantity: number
}
```

### 6.4 Wishlist Item Model
```typescript
type WishItem = {
  id: string
  title: string
  price: number
  image: string
}
```

---

## 7. Business Rules

### 7.1 User Management
- Admin email (admin@example.com) is reserved and cannot be registered
- User sessions persist across browser sessions
- Authentication is required for wishlist functionality

### 7.2 Product Management
- Products are stored in localStorage
- Admin users can add/remove products dynamically
- Product ratings are deterministic based on product ID

### 7.3 Shopping Cart
- Cart items persist across browser sessions
- Quantity cannot go below 1
- Cart total is calculated in real-time

### 7.4 Checkout Process
- Shipping cost is $5.00 for non-empty carts
- Tax rate is 7% of subtotal
- Payment processing is currently mocked

---

## 8. Non-Functional Requirements

### 8.1 Usability
- Intuitive navigation and user flow
- Clear visual feedback for user actions
- Responsive design for all device sizes
- Fast loading times with optimized images

### 8.2 Reliability
- Client-side data persistence
- Graceful error handling
- Fallback mechanisms for unsupported features

### 8.3 Maintainability
- TypeScript for type safety
- Component-based architecture
- Centralized state management
- Clean separation of concerns

---

## 9. Future Enhancements

### 9.1 Potential Improvements
- Server-side authentication and database integration
- Real payment gateway integration
- Product search functionality
- Order history and tracking
- Email notifications
- Product reviews and ratings system
- Inventory management
- Multi-language support

---

## 10. Conclusion

The Unicart e-commerce application provides a comprehensive online shopping experience with modern web technologies. The application successfully implements core e-commerce functionality including product browsing, user authentication, cart management, wishlist features, and checkout processing. The modular architecture and use of modern frameworks ensure maintainability and scalability for future enhancements.

---

*This CRD is generated based on comprehensive analysis of the actual codebase and reflects the implemented functionality as of the current version.*
