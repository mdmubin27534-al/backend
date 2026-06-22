# 📸 Photography Portfolio — Backend Setup Guide

## Project Structure
```
photography-backend/
├── server.js           ← Express app entry point
├── seed.js             ← Populate MongoDB with your categories
├── .env                ← Your config (MongoDB URI, JWT secret)
├── package.json
├── models/
│   ├── User.js         ← User schema (name, email, hashed password, role)
│   ├── Contact.js      ← Contact messages schema
│   └── Gallery.js      ← Gallery categories schema
├── routes/
│   ├── auth.js         ← /api/auth (register, login, me, logout)
│   ├── contact.js      ← /api/contact (submit, list, delete)
│   └── gallery.js      ← /api/gallery (CRUD for categories)
├── middleware/
│   └── auth.js         ← JWT protect + adminOnly middleware
└── public/             ← Your frontend files go here
    ├── index.html
    ├── login.html
    ├── registration.html
    ├── contact.html
    ├── script.js
    ├── style.css
    └── img/            ← Copy your images here
```

---

## ⚙️ Step-by-Step Setup

### 1. Install Node.js
Download from https://nodejs.org (v18+ recommended)

### 2. Install dependencies
```bash
cd photography-backend
npm install
```

### 3. Configure MongoDB
**Option A — Local MongoDB:**
- Install MongoDB Community: https://www.mongodb.com/try/download/community
- Start it: `mongod`
- Your `.env` is already set to `mongodb://localhost:27017/photography`

**Option B — MongoDB Atlas (Cloud, Free):**
- Sign up at https://cloud.mongodb.com
- Create a free cluster → Connect → Get connection string
- Replace `MONGO_URI` in `.env`:
  ```
  MONGO_URI=mongodb+srv://youruser:yourpass@cluster0.xxxxx.mongodb.net/photography
  ```

### 4. Edit `.env`
```env
MONGO_URI=mongodb://localhost:27017/photography
JWT_SECRET=change_this_to_a_long_random_secret_string
PORT=3000
```

### 5. Copy your images
Put your `img/` folder inside `public/`:
```
public/
└── img/
    ├── cover/
    ├── wild/
    ├── potrait/
    ├── vintage/
    └── nature/
```

### 6. Seed the database
```bash
node seed.js
```
This creates:
- All 4 gallery categories in MongoDB
- An admin user: `admin@gmail.com` / `Admin@123`
- ⚠️ **Change the admin password after first login!**

### 7. Start the server
```bash
npm start
```
Or with auto-reload during development:
```bash
npm run dev
```

### 8. Open in browser
```
http://localhost:3000
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login, get JWT token |
| GET | `/api/auth/me` | 🔐 User | Get own profile |
| POST | `/api/auth/logout` | Public | Logout hint |

### Gallery
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/gallery` | Public | Get all categories |
| GET | `/api/gallery/:id` | Public | Get single category |
| POST | `/api/gallery` | 🔑 Admin | Create category |
| PUT | `/api/gallery/:id` | 🔑 Admin | Update category |
| POST | `/api/gallery/:id/images` | 🔑 Admin | Add images to category |
| DELETE | `/api/gallery/:id` | 🔑 Admin | Delete category |

### Contact
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/contact` | Public | Submit contact message |
| GET | `/api/contact` | 🔑 Admin | View all messages |
| PATCH | `/api/contact/:id/read` | 🔑 Admin | Mark as read |
| DELETE | `/api/contact/:id` | 🔑 Admin | Delete message |

### Using Admin Routes
Add the JWT token to the Authorization header:
```
Authorization: Bearer <your_token>
```

---

## 🔐 Security Notes
- Passwords are hashed with bcrypt (never stored in plain text)
- JWTs expire after 7 days
- Admin routes require both a valid token AND `role: admin`
- Change `JWT_SECRET` in `.env` to a strong random string before deploying
