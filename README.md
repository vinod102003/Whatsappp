# WhatsApp Clone

A modern, real-time messaging application built with React and Node.js that replicates WhatsApp's core functionality.

## Features

### ✅ Core Messaging
- Real-time message sending and receiving
- Conversation list with last message preview
- Message status indicators (sent, delivered, read)
- Timestamp formatting (today shows time, older shows date)

### ✅ User Interface
- WhatsApp-like dark theme design
- Responsive layout for desktop and mobile
- Contact avatars with initials
- Smooth animations and transitions
- Professional loading states and error handling

### ✅ Technical Features
- RESTful API with Express.js
- MongoDB database with Mongoose ODM
- Optimistic UI updates for better UX
- CORS enabled for cross-origin requests
- Environment variable configuration

## Tech Stack

**Frontend:**
- React 19 with Hooks
- Vite for fast development
- Axios for HTTP requests
- Modern CSS with custom properties

**Backend:**
- Node.js with Express.js
- MongoDB with Mongoose
- Body-parser for request parsing
- CORS for cross-origin support

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd whatsapp-clone
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system or update the connection string in `backend/server.js`

5. **Start the application**

   **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   ```

   **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## API Endpoints

### Conversations
- `GET /api/conversations` - Retrieve all conversations with last message

### Messages
- `GET /api/messages/:wa_id` - Get messages for a specific conversation
- `POST /api/messages` - Send a new message

## Project Structure

```
├── backend/
│   ├── controllers/     # Request handlers
│   ├── models/         # Database models
│   ├── routes/         # API route definitions
│   ├── utils/          # Database utilities
│   ├── payloads/       # Sample webhook data
│   └── server.js       # Main server file
├── frontend/
│   ├── src/
│   │   ├── assets/     # Static assets
│   │   ├── App.jsx     # Main application component
│   │   └── App.css     # Application styles
│   └── package.json
└── README.md
```

## Configuration

### Environment Variables
Create a `.env` file in the backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/whatsapp-clone
PORT=5000
```

### Database Setup
The application automatically creates the necessary indexes and loads sample data on startup.

## Development

### Available Scripts

**Backend:**
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Quality
- ESLint configuration for code linting
- Consistent code formatting
- Professional naming conventions
- Clean component structure

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in server.js
   - Verify network connectivity

2. **Port Already in Use**
   - Change PORT in backend/server.js
   - Kill existing processes on the port

3. **CORS Issues**
   - Backend is configured with CORS
   - Check browser console for errors

4. **Build Errors**
   - Clear node_modules and reinstall
   - Check for missing dependencies

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
