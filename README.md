# 🎬 YouTube Backend API Clone

A scalable RESTful Backend API inspired by YouTube, built using **Node.js**, **Express.js**, and **MongoDB**. This project includes authentication, video management, playlists, likes, comments, subscriptions, tweets, and Cloudinary integration.

---

## 🚀 Features

### Authentication
- User Registration
- User Login & Logout
- JWT Authentication
- Access Token & Refresh Token
- Change Password
- Update Profile
- Update Avatar
- Update Cover Image

### Video Module
- Upload Video
- Get All Videos
- Get Video by ID
- Update Video
- Delete Video
- Publish / Unpublish Video
- Search Videos
- Sorting
- Pagination

### Playlist Module
- Create Playlist
- Update Playlist
- Delete Playlist
- Add Video to Playlist
- Remove Video from Playlist
- Get User Playlists

### Comment Module
- Add Comment
- Update Comment
- Delete Comment
- Get Video Comments

### Like Module
- Like / Unlike Video
- Like / Unlike Comment
- Like / Unlike Tweet
- Get Liked Videos

### Subscription Module
- Subscribe / Unsubscribe Channel
- Get Subscribers
- Get Subscribed Channels

### Tweet Module
- Create Tweet
- Update Tweet
- Delete Tweet
- Get User Tweets

### Media Upload
- Upload Videos
- Upload Thumbnails
- Cloudinary Integration
- Multer File Upload

---

# 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt
- Multer
- Cloudinary
- Cookie Parser
- CORS
- Dotenv
- Postman

---

# 📂 Folder Structure

```
src
│
├── controllers
├── db
├── middlewares
├── models
├── routes
├── utils
│
├── app.js
├── constants.js
└── index.js
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/hacknoobcoder/youtube-backend.git
```

Go inside project

```bash
cd youtube-backend
```

Install dependencies

```bash
npm install
```

Create `.env`

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Run project

```bash
npm run dev
```

---

# 📮 API Endpoints

## User

| Method | Endpoint |
|---------|----------|
| POST | /users/register |
| POST | /users/login |
| POST | /users/logout |
| PATCH | /users/change-password |
| PATCH | /users/avatar |
| PATCH | /users/cover-image |
| PATCH | /users/update-account |
| GET | /users/current-user |

---

## Videos

| Method | Endpoint |
|---------|----------|
| GET | /videos |
| POST | /videos/publish-video |
| GET | /videos/:videoId |
| PATCH | /videos/:videoId |
| DELETE | /videos/:videoId |
| PATCH | /videos/toggle/publish/:videoId |

---

## Playlist

| Method | Endpoint |
|---------|----------|
| POST | /playlists |
| GET | /playlists/user/:userId |
| PATCH | /playlists/:playlistId |
| DELETE | /playlists/:playlistId |
| PATCH | /playlists/add/:playlistId/:videoId |
| PATCH | /playlists/remove/:playlistId/:videoId |

---

## Comments

| Method | Endpoint |
|---------|----------|
| POST | /comments/:videoId |
| GET | /comments/:videoId |
| PATCH | /comments/c/:commentId |
| DELETE | /comments/c/:commentId |

---

## Likes

| Method | Endpoint |
|---------|----------|
| PATCH | /likes/toggle/v/:videoId |
| PATCH | /likes/toggle/c/:commentId |
| PATCH | /likes/toggle/t/:tweetId |
| GET | /likes/videos |

---

## Subscriptions

| Method | Endpoint |
|---------|----------|
| PATCH | /subscriptions/:channelId |
| GET | /subscriptions/channel/:channelId |
| GET | /subscriptions/user/:subscriberId |

---

## Tweets

| Method | Endpoint |
|---------|----------|
| POST | /tweets |
| GET | /tweets/user/:userId |
| PATCH | /tweets/:tweetId |
| DELETE | /tweets/:tweetId |

---

# 🔐 Authentication

Protected routes require a JWT Access Token.

```
Authorization: Bearer <your_access_token>
```

---

# 📸 Media Upload

This project uses

- Multer
- Cloudinary

for uploading videos, thumbnails, avatars, and cover images.

---

# 🧪 Testing

API testing was performed using **Postman**.

---

# 🚀 Future Improvements

- Video Streaming
- Watch History
- Notifications
- Live Streaming
- Video Recommendations
- Admin Dashboard
- Docker Support
- Unit Testing

---

# 👨‍💻 Author

**Naveen Kumar**

📍 Faridabad, Haryana

📧 naveenrajputt20@gmail.com

GitHub

https://github.com/hacknoobcoder

LinkedIn

https://www.linkedin.com/in/naveen-kumar-749312251/

---

# ⭐ If you like this project

Please consider giving it a ⭐ on GitHub.
