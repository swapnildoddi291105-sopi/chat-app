# Chat App

A real-time chat application built with **React Native (Expo)** for the frontend and **Node.js + Express + Socket.io** for the backend.

## Tech Stack

| Layer      | Technology                        |
| ---------- | --------------------------------- |
| Frontend   | React Native (Expo), Socket.io    |
| Backend    | Node.js, Express.js, Socket.io    |
| Real-time  | WebSockets (Socket.io)            |
| Storage    | In-memory (server-side)           |
| Persistence| AsyncStorage (username)           |

## Features

- Real-time messaging via Socket.io
- Username-based login with LocalStorage persistence
- Join/leave notifications
- Online user count
- Typing indicator
- Dark mode toggle
- Readable timestamps
- Auto-scroll to latest message
- Own vs. others message differentiation
- Connection status indicator
- Graceful reconnection handling
- Mobile-responsive WhatsApp-style UI
- REST endpoints for messages and auth

## Project Structure

```
chat-app/
├── backend/
│   ├── config/              # Environment configuration
│   ├── controllers/         # Route handlers (auth, messages)
│   ├── middleware/          # Error handling middleware
│   ├── models/              # In-memory data stores
│   ├── routes/              # Express route definitions
│   ├── sockets/             # Socket.io event handlers
│   ├── utils/               # Logger utility
│   ├── server.js            # Entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # React Context (global state)
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Login & Chat screens
│   │   ├── services/        # API & Socket clients
│   │   └── styles/          # Theme definitions
│   ├── App.js               # Root component
│   ├── app.json             # Expo configuration
│   └── package.json
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** >= 18
- **npm** >= 9
- **Expo CLI** (`npm install -g expo-cli`) or use `npx expo`
- **Expo Go** app on your phone (for physical device testing)

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd chat-app
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` if needed (defaults work for local development).

### 3. Frontend Setup

```bash
cd frontend
npm install
```

## Running the Application

### Start the Backend

```bash
cd backend
npm start
```

Server starts at `http://localhost:5000`.

### Start the Frontend

```bash
cd frontend
npm run dev
```

Scan the QR code with **Expo Go** (Android/iOS) or press `w` to open in web browser.

## Environment Variables

| Variable     | Default                  | Description              |
| ------------ | ------------------------ | ------------------------ |
| `PORT`       | `5000`                   | Backend server port      |
| `CLIENT_URL` | `http://localhost:8081`  | Frontend origin for CORS |
| `NODE_ENV`   | `development`            | Environment mode         |

## API Endpoints

| Method | Endpoint           | Description              |
| ------ | ------------------ | ------------------------ |
| POST   | `/api/auth/login`  | Login with username      |
| GET    | `/api/messages`    | Retrieve message history |
| GET    | `/health`          | Health check             |

### POST /api/auth/login

```json
// Request
{ "username": "john" }

// Response
{ "success": true, "user": { "id": "uuid", "username": "john" } }
```

### GET /api/messages

```json
// Response
{ "messages": [{ "id": "uuid", "userId": "uuid", "username": "john", "text": "Hello", "timestamp": "2025-01-01T00:00:00.000Z" }] }
```

## Socket Events

### Client → Server

| Event          | Payload              | Description         |
| -------------- | -------------------- | ------------------- |
| `send_message` | `{ text }`           | Send a message      |
| `typing`       | —                    | User is typing      |
| `stop_typing`  | —                    | User stopped typing |

### Server → Client

| Event               | Payload                          | Description              |
| ------------------- | -------------------------------- | ------------------------ |
| `new_message`       | `{ id, userId, username, text, timestamp }` | New message received     |
| `previous_messages` | `[messages]`                     | Chat history on connect  |
| `online_users`      | `[{ id, username }]`             | Currently online users   |
| `user_joined`       | `{ userId, username, timestamp }`| User joined notification |
| `user_left`         | `{ userId, username, timestamp }`| User left notification   |
| `user_typing`       | `{ userId, username }`           | User is typing           |
| `user_stop_typing`  | `{ userId }`                     | User stopped typing      |

## Future Improvements

- Persistent database (PostgreSQL / MongoDB)
- User authentication with JWT
- Message reactions
- Image & file sharing
- Message read receipts
- Group chats
- End-to-end encryption
- Push notifications
- Message search
- User profiles with avatars

## License

MIT
