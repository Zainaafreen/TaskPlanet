# 🌐 SocialFeed – Mini Social Post Application

> A full-stack social media app built with React.js, Node.js/Express, and MongoDB.  
> Inspired by the TaskPlanet Social Feed UI.

---

## 📁 Project Structure

```
social-app/
├── backend/          # Node.js + Express REST API
│   ├── models/       # Mongoose schemas (User, Post)
│   ├── routes/       # API route handlers (auth, posts)
│   ├── middleware/   # JWT auth guard, multer image upload
│   ├── uploads/      # Local image storage (auto-created)
│   └── server.js     # Entry point
│
└── frontend/         # React.js app (MUI components)
    ├── src/
    │   ├── api/          # Axios API helper functions
    │   ├── components/   # Navbar, PostCard, CreatePostModal
    │   ├── context/      # AuthContext (global auth state)
    │   └── pages/        # LoginPage, SignupPage, FeedPage
    └── public/
```

---

## ✨ Features

- 🔐 **Auth** – Signup & Login with JWT tokens (stored in localStorage)
- 📝 **Create Posts** – Text, image, or both (image upload via multipart/form-data)
- 📰 **Public Feed** – All posts visible to logged-in users, newest first
- ❤️ **Like / Unlike** – Toggle likes instantly (no page reload)
- 💬 **Comments** – Add and delete comments in real time
- 🗑️ **Delete** – Post and comment owners can delete their own content
- 📄 **Pagination** – Load 10 posts at a time with "Load More"
- 📱 **Responsive** – Works on mobile and desktop

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React.js, Material UI (MUI), React Router |
| Backend    | Node.js, Express.js               |
| Database   | MongoDB Atlas (2 collections only) |
| Auth       | JWT (jsonwebtoken + bcryptjs)      |
| Images     | Multer (local) / Cloudinary (optional) |
| Deployment | Vercel (frontend) + Render (backend) |

---

## 🚀 Local Setup

### Prerequisites
- Node.js >= 16
- MongoDB Atlas account (free tier works)
- Git

---

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/social-app.git
cd social-app
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

Fill in your values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/social-app
JWT_SECRET=your_random_secret_here
CLIENT_URL=http://localhost:3000
```

Start the backend:

```bash
npm run dev      # development (nodemon)
# or
npm start        # production
```

Backend runs at: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file:

```bash
cp .env.example .env
```

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🌍 Deployment

### MongoDB Atlas
1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Add a database user & whitelist IP `0.0.0.0/0`
4. Copy the connection string → paste in backend `.env` as `MONGODB_URI`

---

### Backend → Render

1. Push code to GitHub (separate `backend/` folder or root)
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo, set **Root Directory** to `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables from `.env`:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `CLIENT_URL` → your Vercel frontend URL
7. Deploy → copy the Render URL (e.g. `https://social-app-api.onrender.com`)

---

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → Import Project
2. Connect your GitHub repo, set **Root Directory** to `frontend`
3. Framework: Create React App
4. Add environment variable:
   - `REACT_APP_API_URL` → `https://social-app-api.onrender.com/api`
5. Deploy!

---

## 📡 API Endpoints

### Auth
| Method | Endpoint           | Description           | Auth Required |
|--------|--------------------|-----------------------|---------------|
| POST   | `/api/auth/signup` | Register a new user   | ❌            |
| POST   | `/api/auth/login`  | Login, returns token  | ❌            |
| GET    | `/api/auth/me`     | Get current user info | ✅            |

### Posts
| Method | Endpoint                            | Description              | Auth Required |
|--------|-------------------------------------|--------------------------|---------------|
| GET    | `/api/posts?page=1&limit=10`        | Get paginated feed       | ❌            |
| POST   | `/api/posts`                        | Create a post            | ✅            |
| DELETE | `/api/posts/:id`                    | Delete a post (owner)    | ✅            |
| PUT    | `/api/posts/:id/like`               | Toggle like on a post    | ✅            |
| POST   | `/api/posts/:id/comment`            | Add a comment            | ✅            |
| DELETE | `/api/posts/:id/comment/:commentId` | Delete a comment (owner) | ✅            |

---

## 🗄️ MongoDB Collections

Only **2 collections** are used as per assignment guidelines:

### `users`
```json
{
  "_id": "ObjectId",
  "username": "string (unique)",
  "email": "string (unique)",
  "password": "string (hashed with bcrypt)",
  "avatar": "string (optional)",
  "bio": "string (optional)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### `posts`
```json
{
  "_id": "ObjectId",
  "user": "ObjectId (ref: User)",
  "username": "string",
  "text": "string (optional)",
  "image": "string (URL, optional)",
  "likes": ["ObjectId (ref: User)"],
  "comments": [
    {
      "_id": "ObjectId",
      "user": "ObjectId",
      "username": "string",
      "text": "string",
      "createdAt": "Date"
    }
  ],
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## 📌 Notes

- Passwords are hashed using **bcryptjs** (salt rounds: 10)
- JWT tokens expire in **30 days**
- Image uploads are saved to `backend/uploads/` locally; for production, use **Cloudinary** (config ready in `.env.example`)
- Post validation: at least **text or image** must be provided
- Like/unlike is a **toggle** — calling the same endpoint again removes the like

---

## 👨‍💻 Built for

**3W Full Stack Internship Assignment – Task 1**

---
