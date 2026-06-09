# 📸 CampusLens
### AI-Powered Event & Media Management Platform

CampusLens is a modern web application designed to simplify event media management in colleges and organizations.

The platform enables students, photographers, club coordinators, and administrators to upload, organize, discover, and share event memories through an intelligent media management system enhanced with AI-powered image tagging and smart search.

---

## 🚀 Live Demo

🌐 Live Application:
https://campus-lens-m3cewrzzs-ra-j-at-aroras-projects.vercel.app

📂 GitHub Repository:
https://github.com/Ra-j-at-arora/CampusLens

---

# 🎯 Problem Statement

College events generate thousands of photos and videos.

Finding specific media after an event becomes difficult because:

- Media is scattered across multiple platforms.
- No centralized storage exists.
- Users cannot easily search for their photos.
- Event organizers struggle to manage media efficiently.
- Important event memories become difficult to access.

CampusLens solves these challenges by providing a centralized AI-powered media management platform.

---

# ✨ Features

## 🔐 Authentication & Role Management

Google Authentication using Firebase

Supported roles:

- Admin
- Photographer
- Club Member
- Viewer

Role-based access control ensures secure access to features.

---

## 📸 Media Upload System

Users can:

- Upload Images
- Upload Videos
- Drag & Drop Files
- Assign Media to Events
- Mark Media as Stories
- Control Privacy

---

## 🤖 AI-Powered Image Tagging

When an image is uploaded:

1. Image is sent to Gemini AI
2. AI analyzes image content
3. Relevant tags are generated automatically
4. Tags are stored in Firestore

Example:

Image:
- Cultural Fest Stage Performance

Generated Tags:
- stage
- performance
- crowd
- event

These tags improve search accuracy.

---

## 🔍 Smart Search

Users can search media using:

- Event Name
- AI Tags
- Upload Date
- Uploader Name

---

## 📖 Event Stories

Instagram-like story experience:

- Auto-playing stories
- Event Highlights
- Full-screen viewer
- Image & Video support

---

## ❤️ Social Interaction

Users can:

- Like Photos
- Comment on Photos
- Tag Friends
- Share Media
- Save Favorites

---

## ⬇️ Secure Media Download

CampusLens allows users to download event media directly from the platform.

Features include:

- One-click image download
- Cloudinary-powered media delivery
- Dynamic watermark generation
- Event ownership protection

The downloaded image automatically includes a watermark containing:

- CampusLens
- Event Name
- User Role

Example:

CampusLens | Tech Fest 2025 | Club Member

This helps preserve ownership and prevents unauthorized redistribution of event media.

---

## 🔔 Real-Time Notifications

Firebase Firestore listeners provide:

- Like Notifications
- Comment Notifications
- Tag Notifications

Notifications update instantly.

---

## 📅 Event Management

Admins and Photographers can:

- Create Events
- Delete Events
- Categorize Events
- Add Event Details

Categories include:

- Academic
- Technical
- Cultural
- Sports

---

## 🔒 Privacy Controls

Media can be:

- Public
- Private

Private content remains restricted according to user role.

---

## 👤 Face Match Mode (Prototype)

CampusLens includes a simulated AI Face Match feature.

Workflow:

1. User uploads reference selfie
2. System identifies matching photos
3. Relevant media is displayed

(Currently implemented as a prototype for demonstration purposes.)

---

# 🏗️ System Architecture

```
User
 │
 ▼
React Frontend (Vite + Tailwind)
 │
 ├──────── Firebase Authentication
 │
 ├──────── Firestore Database
 │
 ├──────── Cloudinary Storage
 │
 └──────── Gemini AI
             │
             ▼
      Auto Image Tagging
```

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Lucide React

## Backend Services

- Firebase Authentication
- Firebase Firestore

## Cloud Storage

- Cloudinary

## Artificial Intelligence

- Google Gemini API

## Deployment

- Vercel

---

# 🗄️ Database Design

## Users Collection

```json
{
  "uid": "user_id",
  "name": "John Doe",
  "email": "john@gmail.com",
  "role": "Photographer",
  "createdAt": "timestamp"
}
```

## Events Collection

```json
{
  "name": "Tech Fest 2025",
  "date": "2025-08-20",
  "category": "Technical",
  "description": "Annual Technical Event"
}
```

## Media Collection

```json
{
  "eventId": "event_id",
  "url": "cloudinary_url",
  "mediaType": "image",
  "uploader": "John",
  "uploaderId": "uid",
  "isPrivate": false,
  "isStory": true,
  "aiTags": ["stage","crowd","event"],
  "likes": 10,
  "comments": []
}
```

## Notifications Collection

```json
{
  "targetUserId": "uid",
  "message": "Someone liked your photo",
  "isRead": false,
  "createdAt": "timestamp"
}
```

---

# 🔄 Application Workflow

1. User signs in using Google
2. User role is assigned
3. Events are created
4. Media is uploaded
5. Cloudinary stores files
6. Gemini generates AI tags
7. Firestore stores metadata
8. Users browse and search media
9. Users interact through likes, comments and tagging
10. Users can securely download media with watermark protection
11. Notifications update in real time

---

# 📈 Future Enhancements

- Real Face Recognition
- OCR-based Search
- Event Analytics Dashboard
- Image Recommendation System
- QR-based Event Sharing
- Mobile Application
- Admin Reporting Dashboard

---

## 📸 Application Screenshots

### Login Page

![Login](screenshots/login1.png)

### Google Authentication

![Authentication](screenshots/login2.png)

### Gallery View

![Gallery](screenshots/Gallery.png)

### Upload Media

![Upload](screenshots/upload_image.png)

### Event Management

![Events](screenshots/Events1.png)

### Event Creation

![Event Creation](screenshots/Events2.png)

### Story Highlights

![Stories](screenshots/story_highlights.png)

### Notifications

![Notifications](screenshots/notifications.png)

### Photo Details & Interaction

![Post Page](screenshots/Post-Page.png)


# 👨‍💻 Author

### Rajat Arora

BS-MS Chemical Sciences

Skills:
- C++
- Data Structures & Algorithms
- React
- Firebase
- Web Development

---

# 📜 License

This project was developed for educational and academic purposes.
