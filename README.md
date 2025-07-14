# 🏋️‍♂️ FitNexus - Your Complete Fitness Companion

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-brightgreen)](https://fitnexus-99c50.web.app/)
[![React](https://img.shields.io/badge/React-18.x-blue)](https://reactjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Hosting-orange)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-38B2AC)](https://tailwindcss.com/)

## 🌟 Overview

FitNexus is a comprehensive fitness platform that connects fitness enthusiasts with certified trainers, offers diverse workout classes, and builds a supportive community. Whether you're a beginner starting your fitness journey or an experienced athlete looking to reach new heights, FitNexus provides the tools, guidance, and motivation you need.

**🔗 Live Application:** [https://fitnexus-99c50.web.app/](https://fitnexus-99c50.web.app/)

## ✨ Key Features

### 🔐 Authentication & User Management

- **Secure Authentication** with Firebase Auth
- **Google OAuth Integration** for quick login
- **Role-based Access Control** (Member, Trainer, Admin)
- **Profile Management** with customizable user profiles
- **Activity Logging** for tracking user actions

### 👨‍🏫 Trainer Features

- **Trainer Application System** - Members can apply to become trainers
- **Slot Management** - Trainers can create and manage training slots
- **Schedule Management** - Flexible availability setting
- **Review System** - View and manage client reviews
- **Class Creation** - Create custom fitness classes
- **Social Media Integration** - Connect with clients through social platforms

### 🏃‍♀️ Member Features

- **Trainer Booking** - Book sessions with certified trainers
- **Class Enrollment** - Join various fitness classes
- **Package Selection** - Choose from Basic, Standard, or Premium memberships
- **Activity Tracking** - Monitor your fitness journey
- **Community Participation** - Engage with the fitness community
- **Review & Rating** - Rate trainers and classes

### 👑 Admin Features

- **Trainer Management** - Approve/reject trainer applications
- **Financial Dashboard** - Track revenue and payments
- **Newsletter Management** - Manage subscriber communications
- **Balance Tracking** - Monitor approved, pending, and cancelled payments
- **User Management** - Oversee platform users

### 💰 Payment System

- **Stripe Integration** - Secure payment processing
- **Multiple Package Options** - Basic ($10), Standard ($50), Premium ($100)
- **Transaction Management** - Track all payment transactions
- **Refund Support** - 7-day money-back guarantee

### 🏫 Class & Training Management

- **Featured Classes** - Showcase popular fitness classes
- **Class Details** - Comprehensive class information
- **Like/Dislike System** - Community feedback on classes
- **Trainer Profiles** - Detailed trainer information and specializations
- **Availability Calendar** - Real-time slot availability

### 💬 Community Features

- **Forum System** - Create and manage community posts
- **Category-based Discussion** - Organize posts by topics (Workout, Nutrition, Motivation, etc.)
- **Voting System** - Upvote/downvote community content
- **User Roles** - Display user roles (Member, Trainer, Admin) in community

### 📱 Modern UI/UX

- **Responsive Design** - Mobile-first approach
- **Dark/Light Theme** - User preference-based theming
- **Animation Effects** - Smooth transitions with Framer Motion
- **Interactive Components** - Enhanced user experience
- **Toast Notifications** - Real-time feedback with React Toastify

## 🛠️ Technologies Used

### Frontend

- **React 18** - Modern React with Hooks
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Tailwind CSS component library
- **Framer Motion** - Animation library
- **React Hook Form** - Form management
- **React Select** - Enhanced select components

### Backend & Services

- **Firebase Authentication** - User management
- **Firebase Hosting** - Application deployment
- **Stripe** - Payment processing
- **Axios** - HTTP client for API requests
- **TanStack Query** - Server state management

### Development Tools

- **Vite** - Build tool and development server
- **ESLint** - Code linting
- **SweetAlert2** - Beautiful alert modals
- **React Icons** - Icon library

## 🚀 Getting Started

### Prerequisites

```bash
Node.js (v16 or higher)
npm or yarn
Firebase account
Stripe account (for payments)
```

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/Programming-Hero-Web-Course4/b11a12-client-side-MottuqeBrid.git
cd b11a12-client-side-MottuqeBrid
```

2. **Install dependencies**

```bash
npm install
```

3. **Environment Setup**
   Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_key
```

4. **Start development server**

```bash
npm run dev
```

5. **Build for production**

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── ThemeToggle.jsx
│   └── ...
├── pages/              # Page components
│   ├── Auth/           # Authentication pages
│   ├── Dashboard/      # Dashboard pages
│   ├── Home/           # Home page sections
│   ├── Classes/        # Class-related pages
│   ├── Trainers/       # Trainer pages
│   └── Community/      # Community features
├── hooks/              # Custom React hooks
├── context/            # React Context providers
├── firebase/           # Firebase configuration
├── routes/             # Route protection components
└── utils/              # Utility functions
```

## 🎯 User Roles & Permissions

### 👤 Member

- Browse trainers and classes
- Book training sessions
- Apply to become a trainer
- Participate in community discussions
- Manage personal profile

### 👨‍🏫 Trainer

- All member permissions
- Create and manage training slots
- View client bookings
- Access trainer dashboard
- Manage class schedules

### 👑 Admin

- All trainer permissions
- Approve/reject trainer applications
- Access financial dashboard
- Manage platform users
- Monitor system activity

## 🔧 Key Components

### Authentication System

- [`useAuth`](src/hooks/useAuth.js) - Authentication hook
- [`AuthProvider`](src/context/AuthProvider.jsx) - Auth context provider
- [`PrivateRoute`](src/routes/PrivateRoute.jsx) - Route protection

### Dashboard Features

- [`SideNavigation`](src/pages/Dashboard/SideNavigation/SideNavigation.jsx) - Dynamic navigation
- [`Profile`](src/pages/Dashboard/Profile/Profile.jsx) - User profile management
- [`ManageSlots`](src/pages/Dashboard/Trainer/ManageSlots/ManageSlots.jsx) - Trainer slot management

### Payment Integration

- [`Payment`](src/pages/Payment/Payment.jsx) - Stripe payment processing
- [`CheckoutForm`](src/components/CheckoutForm/CheckoutForm.jsx) - Payment form component

## 🌐 API Integration

The application integrates with a custom backend API for:

- User management and authentication
- Trainer applications and approvals
- Class and slot management
- Payment processing
- Community features

## 📱 Responsive Design

FitNexus is built with a mobile-first approach:

- **Mobile** (320px+) - Optimized for smartphones
- **Tablet** (768px+) - Enhanced tablet experience
- **Desktop** (1024px+) - Full desktop functionality
- **Large Desktop** (1440px+) - Enhanced wide-screen experience

## 🔒 Security Features

- **Firebase Security Rules** - Database protection
- **Route Protection** - Role-based access control
- **Input Validation** - Form validation and sanitization
- **Secure Payments** - PCI-compliant Stripe integration
- **Environment Variables** - Secure configuration management

## 🎨 Theme Support

- **Light Theme** - Clean and professional
- **Dark Theme** - Eye-friendly dark mode
- **System Preference** - Automatic theme detection
- **Persistent Storage** - Remember user preference

## 🚀 Deployment

The application is deployed on Firebase Hosting:

```bash
# Build the project
npm run build

# Deploy to Firebase
firebase deploy
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Developer** - [Your Name]
- **UI/UX Design** - Modern, responsive design
- **Backend Integration** - RESTful API integration

## 📞 Support

For support and questions:

- **Email**: mottuqebrid@gmail.com
- **Phone**: +8801308133343
- **Live Demo**: [https://fitnexus-99c50.web.app/](https://fitnexus-99c50.web.app/)

## 🙏 Acknowledgments

- React team for the amazing framework
- Firebase for reliable backend services
- Tailwind CSS for the utility-first approach
- The fitness community for inspiration

---

**Built with ❤️ for the fitness community**
