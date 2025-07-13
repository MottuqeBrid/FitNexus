# SideNavigation Component Documentation

## Overview

A fully responsive, role-based side navigation component for the fitness tracker dashboard with smooth animations and modern UI.

## Features

### 🎯 **Role-Based Navigation**

- **Admin**: Newsletter subscribers, all trainers, applied trainers, balance, add class, add forum
- **Trainer**: Manage slots, add slot, add forum, my classes
- **Member**: Activity log, profile, booked trainers, be a trainer

### 📱 **Fully Responsive Design**

- **Desktop**: Fixed sidebar with full navigation
- **Mobile**: Collapsible sidebar with overlay
- **Tablet**: Optimized layout for medium screens

### ✨ **Modern UI Features**

- **Active Link Indicators**: Visual feedback for current page
- **Hover Animations**: Smooth scale and color transitions
- **Role Badges**: Color-coded user role indicators
- **Profile Section**: User avatar and role display
- **Smooth Animations**: CSS transitions and transforms

### 🔧 **Technical Implementation**

#### **State Management**

```jsx
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
```

#### **Role Detection**

```jsx
const { role: userRole, loading: isLoading } = useUserRole();
```

#### **Active Link Detection**

```jsx
const isActiveLink = (path) => {
  if (path === "/dashboard") {
    return location.pathname === "/dashboard";
  }
  return location.pathname.startsWith(path);
};
```

### 🎨 **Styling Features**

- **Color-coded Icons**: Each navigation item has unique colors
- **Active States**: Primary color highlighting for current page
- **Responsive Classes**: Tailwind CSS responsive utilities
- **Custom Animations**: CSS keyframes for badges and hover effects

### 📋 **Navigation Structure**

#### **Admin Navigation**

- Dashboard Home
- Newsletter Subscribers
- All Trainers
- Applied Trainers
- Balance
- Add New Class
- Add New Forum

#### **Trainer Navigation**

- Dashboard Home
- Manage Slots
- Add New Slot
- Add New Forum
- My Classes

#### **Member Navigation**

- Dashboard Home
- Activity Log
- Profile
- Booked Trainers
- Be A Trainer

### 🔒 **Security Features**

- Role verification before rendering navigation items
- Protected route integration
- Logout functionality with confirmation

### 📱 **Mobile Features**

- Hamburger menu toggle
- Overlay backdrop
- Touch-friendly navigation
- Auto-close on link click

## Usage

```jsx
import SideNavigation from "./SideNavigation/SideNavigation";

// In Dashboard Layout
<div className="flex">
  <SideNavigation />
  <main className="flex-1">{/* Dashboard content */}</main>
</div>;
```

## Dependencies

- React Router DOM (navigation)
- React Icons (icon library)
- Tailwind CSS (styling)
- Custom hooks (useAuth, useUserRole)

## Browser Support

- Modern browsers with CSS Grid and Flexbox support
- Mobile Safari iOS 12+
- Chrome 70+
- Firefox 65+
- Edge 79+
