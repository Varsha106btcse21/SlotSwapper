# SlotSwapper - Peer-to-Peer Time Slot Scheduling Application

## 🚀 Overview

SlotSwapper is a full-stack web application that enables users to swap busy time slots with each other. The core concept allows users to mark their busy slots as "swappable" and exchange them with other users' available slots.

### ✨ Key Features

- **User Authentication** - Secure signup/login with JWT
- **Calendar Management** - Create and manage events with different statuses
- **Slot Swapping** - Request to swap time slots with other users
- **Real-time Marketplace** - Browse available swappable slots
- **Request Management** - Handle incoming and outgoing swap requests
- **Modern UI** - Responsive design with intuitive user interface

## 🛠️ Tech Stack

### Frontend
- **React** 18.2.0 - UI framework
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Context API** - State management
- **CSS3** - Styling and responsive design

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
SlotSwapper/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Navbar.js
│   │   │   └── EventCard.js
│   │   ├── pages/           # Page components
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Marketplace.js
│   │   │   └── Requests.js
│   │   ├── context/         # React context
│   │   │   └── AuthContext.js
│   │   ├── services/        # API services
│   │   │   ├── api.js
│   │   │   ├── auth.js
│   │   │   ├── events.js
│   │   │   └── swaps.js
│   │   ├── styles/          # CSS styles
│   │   │   └── global.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── backend/                  # Node.js backend application
│   ├── models/              # MongoDB models
│   │   ├── User.js
│   │   ├── Event.js
│   │   └── SwapRequest.js
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   ├── events.js
│   │   └── swaps.js
│   ├── middleware/          # Custom middleware
│   │   └── auth.js
│   ├── server.js            # Entry point
│   ├── package.json
│   └── .env
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd SlotSwapper
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Configuration**

   Create `backend/.env` file:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/slotswapper
   JWT_SECRET=your_super_secret_jwt_key_here
   ```

### Running the Application

1. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Server runs on: `http://localhost:5000`

2. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   Application runs on: `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get current user |

### Events Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events/my-events` | Get user's events |
| POST | `/api/events` | Create new event |
| PATCH | `/api/events/:id` | Update event |
| DELETE | `/api/events/:id` | Delete event |

### Swap Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/swaps/swappable-slots` | Get available slots |
| POST | `/api/swaps/request` | Create swap request |
| POST | `/api/swaps/response/:id` | Respond to swap |
| GET | `/api/swaps/my-requests` | Get user's swap requests |

## 🎯 Core Features Explained

### User Authentication
- JWT-based authentication
- Protected routes
- Secure password hashing

### Event Management
- Create events with titles, descriptions, and time slots
- Mark events as BUSY, SWAPPABLE, or SWAP_PENDING
- Categorize events (work, meeting, personal, urgent)

### Slot Swapping Logic
1. Users mark busy slots as "swappable"
2. Browse other users' swappable slots in Marketplace
3. Request swap by offering one of your swappable slots
4. Other user accepts/rejects the request
5. If accepted, slots are automatically exchanged between users

### Real-time Updates
- Dynamic state management
- Instant UI updates after actions
- No page refresh required for most operations

## 🔧 Development

### Database Models

**User Model**
- name, email, password
- Timestamps

**Event Model**
- title, description, startTime, endTime
- status (BUSY, SWAPPABLE, SWAP_PENDING)
- category, owner reference

**SwapRequest Model**
- requester, requestedUser references
- requesterSlot, requestedSlot references
- status (PENDING, ACCEPTED, REJECTED)

### Key Business Logic

The swap functionality includes:
- Validation to ensure both slots are swappable
- Atomic operations to prevent race conditions
- Automatic calendar updates upon swap acceptance
- Proper status management throughout the swap process

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
cd frontend
npm run build
```

### Backend Deployment (Render/Heroku)
- Set environment variables
- Ensure MongoDB connection string is configured

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- Varsha

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the robust database solution
- Express.js for the lightweight web framework

---

**SlotSwapper** - Making time management collaborative and efficient! 🕐✨
