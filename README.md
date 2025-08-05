# Pawnics - Pet Adoption Platform

A full-stack pet adoption platform built with React (frontend) and Node.js/Express (backend), converted from the original Flask application while preserving all existing HTML/CSS styling and functionality.

## 🚀 Features

- **Pet Management**: Browse, search, and filter pets by type, breed, age, and gender
- **User Authentication**: Register and login for both individual users and shelters
- **Pet Profiles**: Detailed pet information with photo galleries
- **API Integration**: Random cat and dog images from TheCatAPI and TheDogAPI
- **Responsive Design**: Mobile-friendly interface using Bootstrap
- **Real-time Features**: Message system for communication between users
- **Admin Features**: Add, edit, and delete pets (for registered users)

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **React Router** for navigation
- **Bootstrap 5** for responsive design
- **Axios** for API communication
- **Context API** for state management

### Backend
- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **SQLite** database
- **JWT** authentication
- **bcryptjs** for password hashing
- **Multer** for file uploads
- **Helmet** and **CORS** for security

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Clone and Setup Backend

```bash
cd backend
npm install
npm run build
npm run dev
```

The backend server will start on `http://localhost:5000`

### 2. Setup Frontend

```bash
cd frontend
npm install
npm start
```

The frontend will start on `http://localhost:3000`

## 🗂️ Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── middleware/      # Authentication & validation
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── types/           # TypeScript interfaces
│   │   └── index.ts         # Server entry point
│   ├── static/              # Static assets from original app
│   ├── uploads/             # Pet photo uploads
│   ├── app.db              # SQLite database
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── context/         # React context providers
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service functions
│   │   ├── types/           # TypeScript interfaces
│   │   └── App.tsx          # Main app component
│   ├── public/              # Static assets & CSS files
│   └── package.json
│
└── README.md
```

## 🔧 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DATABASE_PATH=./app.db
JWT_SECRET=your-secret-key-change-in-production
SESSION_SECRET=your-session-secret-change-in-production
CAT_API_KEY=7737b5f1-f53b-4225-b781-d0b80604ebab
DOG_API_KEY=3a2b00e5-a4b0-4618-8181-43a3192048fd
UPLOAD_PATH=./uploads
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STATIC_URL=http://localhost:5000/static
GENERATE_SOURCEMAP=false
```

## 📊 Database Schema

The application uses the existing SQLite database with the following tables:

- **users**: User accounts and shelter information
- **pets**: Pet listings with details
- **photos**: Pet photo associations
- **threads**: Message thread management
- **messages**: User communications

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Pets
- `GET /api/pets` - Get all pets with filters
- `GET /api/pets/:id` - Get pet details
- `POST /api/pets` - Create new pet (auth required)
- `PUT /api/pets/:id` - Update pet (auth required)
- `DELETE /api/pets/:id` - Delete pet (auth required)

### Animal APIs
- `GET /api/cats/random` - Get random cat image
- `GET /api/dogs/random` - Get random dog image
- `GET /api/cats/breeds` - Get cat breeds
- `GET /api/dogs/breeds` - Get dog breeds

## 🎨 Styling

The application preserves all original CSS styling from the Flask version:
- Custom fonts: Cinzel and Poppins
- Color scheme with #01533b as primary color
- Bootstrap 5 for responsive layout
- Original animations and visual effects

## 🚀 Development Scripts

### Backend
```bash
npm run dev        # Start development server with hot reload
npm run build      # Build TypeScript to JavaScript
npm start          # Start production server
```

### Frontend
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
```

## 🔐 Authentication

The application uses JWT-based authentication:
- Tokens are stored in localStorage
- Automatic token refresh on API calls
- Protected routes require authentication
- Role-based access for shelters vs individuals

## 📝 Features Converted from Original Flask App

✅ **Completed**
- User registration and authentication
- Pet browsing and filtering
- Pet detail pages
- Random cat/dog API integration
- Basic navigation and layout
- Database integration
- Static file serving

🚧 **In Progress**
- Pet management (add/edit/delete)
- User profile management
- Message system
- Photo upload functionality
- All remaining pages from original app

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Note**: This application is converted from the original Flask version while maintaining all existing functionality and visual design. The backend API maintains compatibility with the original database structure.