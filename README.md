# Authentication Web Application

A simple full-stack authentication application built with Node.js, Express, MongoDB, and vanilla JavaScript.

## 📁 Project Structure

```
LOGIN_SIGNUP_PAGE/
├── package.json          # Project dependencies and scripts
├── server.js             # Main server file with Express and MongoDB
├── public/               # Frontend static files
│   ├── signup.html       # Signup page
│   ├── login.html        # Login page
│   ├── styles.css        # CSS styles
│   ├── signup.js        # Signup form JavaScript
│   └── login.js         # Login form JavaScript
└── README.md            # This file
```

## 🛠️ Prerequisites

Before running the application, make sure you have the following installed:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/

2. **MongoDB** (running locally)
   - Download from: https://www.mongodb.com/try/download/community
   - Or use MongoDB Atlas (cloud)

3. **MongoDB Compass** (optional but recommended)
   - Download from: https://www.mongodb.com/products/compass

## 🚀 Installation & Setup

### Step 1: Install Node.js Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install:
- `express` - Web framework for Node.js
- `mongoose` - MongoDB object modeling
- `bcrypt` - Password hashing library
- `cors` - Cross-origin resource sharing

### Step 2: Start MongoDB

Make sure MongoDB is running on your system:

**Windows (if installed as service):**
```bash
# MongoDB should start automatically
# Or manually start it:
net start MongoDB
```

**macOS (using Homebrew):**
```bash
brew services start mongodb-community
```

**Linux (using systemd):**
```bash
sudo systemctl start mongod
```

### Step 3: Run the Server

```bash
npm start
```

You should see:
```
🚀 Server running at http://localhost:3000
📝 Signup page: http://localhost:3000/signup
🔐 Login page: http://localhost:3000/login

✅ Connected to MongoDB successfully!
📁 Database: authDB
```

### Step 4: Access the Application

- **Login Page:** http://localhost:3000/login
- **Signup Page:** http://localhost:3000/signup

## 🔐 Security Features

1. **Password Hashing:** All passwords are hashed using bcrypt with 10 salt rounds
2. **No Plain Text:** Passwords are never stored in plain text
3. **Input Validation:** Both client-side and server-side validation
4. **Error Handling:** Proper error messages without exposing sensitive info

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/signup` | Register a new user |
| POST | `/api/login` | Authenticate user |
| GET | `/signup` | Serve signup page |
| GET | `/login` | Serve login page |

### API Request/Response Formats

**POST /api/signup**
```json
// Request
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

// Response (Success)
{
  "success": true,
  "message": "User registered successfully!",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}

// Response (Error)
{
  "success": false,
  "message": "User with this email already exists"
}
```

**POST /api/login**
```json
// Request
{
  "email": "john@example.com",
  "password": "password123"
}

// Response (Success)
{
  "success": true,
  "message": "Login successful!",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}

// Response (Error)
{
  "success": false,
  "message": "Invalid email or password"
}
```

## 🗄️ Database Structure

### Database: `authDB`

### Collection: `users`

| Field | Type | Description |
|-------|------|-------------|
| `_id` | ObjectId | Unique identifier |
| `name` | String | User's full name |
| `email` | String | User's email (unique) |
| `password` | String | Hashed password |
| `createdAt` | Date | Account creation timestamp |

## 🔍 Verifying Stored Data with MongoDB Compass

### Step 1: Open MongoDB Compass

Launch MongoDB Compass on your computer.

### Step 2: Connect to MongoDB

In the connection dialog, enter:
```
mongodb://127.0.0.1:27017
```
Or simply click "Connect" if using default local settings.

### Step 3: Navigate to Database

1. After connecting, you'll see the list of databases in the left sidebar
2. Click on `authDB` to expand it

### Step 4: View Users Collection

1. Click on the `users` collection
2. You'll see all registered users displayed in a table

### Step 5: Verify Password Hashing

1. Click on any user document
2. Notice the `password` field contains a hashed value like:
   ```
   $2b$10$XYZ... (bcrypt hash)
   ```
3. **Important:** The original password is NOT stored - only the hash!

### Example Document Structure

```json
{
  "_id": {
    "$oid": "65abc123def4567890123456"
  },
  "name": "John Doe",
  "email": "john@example.com",
  "password": "$2b$10$N9qo8uLOickgx2ZMRZoMye4G7c1U0H.1K3L5PG5R5B5K5K5K5K5K5",
  "createdAt": {
    "$date": "2024-01-15T10:30:00.000Z"
  }
}
```

## 🎯 Testing the Application

### Test Signup:
1. Go to http://localhost:3000/signup
2. Fill in the form:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
3. Click "Sign Up"
4. You should see success message
5. Check MongoDB Compass - user should appear with hashed password

### Test Login:
1. Go to http://localhost:3000/login
2. Enter the credentials you just created
3. Click "Login"
4. You should see a welcome message

### Test Invalid Login:
1. Try with wrong password
2. Should see "Invalid email or password" message

## ⚙️ Configuration

### Change MongoDB Connection

Edit `server.js` to change the connection string:

```javascript
const MONGO_URI = 'mongodb://127.0.0.1:27017/authDB';
```

### Change Server Port

Edit `server.js`:

```javascript
const PORT = 3000; // Change to your desired port
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod`
- Check if port 27017 is available
- Verify firewall settings

### Port Already in Use
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F
```

### npm install Error
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and try again

## 📝 License

ISC License
