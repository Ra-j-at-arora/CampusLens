# 📸 CampusLens

### AI-Powered Event & Media Management Platform

CampusLens is a modern web application designed to simplify event media management in colleges, clubs, and organizations.

The platform enables students, photographers, club coordinators, and administrators to upload, organize, discover, and share event memories through an intelligent media management system enhanced with AI-powered image tagging and smart search.

---

# 🌐 Live Demo

### Primary Deployment

https://campus-lens-one.vercel.app

### Backup Deployment

https://campus-lens-m3cewrzzs-ra-j-at-aroras-projects.vercel.app

---

# 💻 GitHub Repository

https://github.com/Ra-j-at-arora/CampusLens

---

# 🎯 Problem Statement

College clubs and societies regularly organize events such as workshops, cultural festivals, technical competitions, trips, photoshoots, and social gatherings. These events generate a large volume of photos and videos.

However, event media is often scattered across multiple Google Drive folders, personal devices, cloud storage links, and messaging platforms. As a result:

* Media becomes difficult to organize and manage.
* Users struggle to find their photos after events.
* Event organizers face challenges in maintaining centralized records.
* Sharing and accessing media becomes inefficient.
* Event memories are often lost or duplicated across platforms.

CampusLens addresses these challenges by providing a centralized AI-powered Event & Media Management Platform that enables clubs, photographers, and members to upload, organize, discover, and interact with event media efficiently.

The platform combines cloud-based storage, role-based access control, AI-powered image tagging, personalized photo discovery, real-time notifications, and social-media-like engagement features to create a modern and scalable media management solution.

---

# 🚀 Why CampusLens?

CampusLens brings all event memories into a single intelligent platform.

Key Benefits:

* Centralized Event Media Repository
* AI-Assisted Media Organization
* Smart Search & Discovery
* Role-Based Security
* Cloud-Based Scalability
* Social Engagement Features
* Secure Watermarked Downloads

---

# ✨ Features

## 🔐 Authentication & Role Management

Google Authentication using Firebase.

Supported Roles:

* Admin
* Photographer
* Club Member
* Viewer

Role-based access control ensures secure access to features.

---

## 📸 Media Upload System

Users can:

* Upload Images
* Upload Videos
* Drag & Drop Files
* Assign Media to Events
* Mark Media as Stories
* Control Privacy

---

## 🤖 AI-Powered Image Tagging

Workflow:

1. Image uploaded by user
2. Image analyzed by Gemini AI
3. Automatic tag generation
4. Tags stored in Firestore
5. Search becomes smarter and faster

Example Tags:

* stage
* crowd
* event
* performance

---

## 🔍 Smart Search

Search media using:

* Event Name
* AI Tags
* Upload Date
* Uploader Name

---

## 📖 Event Stories

Instagram-style story experience:

* Auto-playing stories
* Event highlights
* Full-screen viewer
* Image & Video support

---

## ❤️ Social Interaction

Users can:

* Like Photos
* Comment on Photos
* Tag Friends
* Share Media
* Save Favorites

---

## ⬇️ Secure Watermarked Downloads

CampusLens allows users to download event media securely.

Features:

* One-click download
* Cloudinary-powered delivery
* Dynamic watermark generation
* Event ownership protection

Watermark contains:

* CampusLens
* Event Name
* User Role

Example:

CampusLens | Tech Fest 2025 | Club Member

This helps prevent unauthorized redistribution while preserving ownership.

---

## 🔔 Real-Time Notifications

Users receive notifications for:

* Likes
* Comments
* User Tags

Powered by Firestore real-time listeners.

---

## 📅 Event Management

Admins and Photographers can:

* Create Events
* Delete Events
* Categorize Events
* Manage Event Details

Categories:

* Academic
* Technical
* Cultural
* Sports

---

## 🔒 Privacy Controls

Media Visibility:

* Public
* Private

Access is controlled according to user roles.

---

## 👤 Face Match Mode (Prototype)

CampusLens includes a prototype AI face matching workflow.

Process:

1. Upload reference selfie
2. System identifies matching photos
3. Matching media displayed

(Currently implemented as a demonstration prototype.)

---

# 🏗️ System Architecture

![Architecture Diagram](diagrams/Architecture_Diagram.png)

---

# 🛠️ Technology Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* Lucide React

## Backend Services

* Firebase Authentication
* Firebase Firestore

## Cloud Storage

* Cloudinary

## Artificial Intelligence

* Google Gemini API

## Deployment

* Vercel

---

# 🗄️ Database Schema

![Database Schema](diagrams/Database_Schema.png)

---

# 🔄 Application Workflow

1. User signs in using Google Authentication
2. User role is assigned
3. Events are created and managed
4. Media is uploaded
5. Cloudinary stores files
6. Gemini AI generates descriptive tags
7. Firestore stores metadata
8. Users browse and search media
9. Users interact through likes, comments, and tagging
10. Watermarked downloads are generated
11. Real-time notifications are delivered

---

# ⚙️ Installation & Setup

Clone Repository

```bash
git clone https://github.com/Ra-j-at-arora/CampusLens.git
cd CampusLens
```

Install Dependencies

```bash
npm install
```

Create Environment File

```env
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset

VITE_GEMINI_API_KEY=your_gemini_key
```

Run Development Server

```bash
npm run dev
```

Build Production Version

```bash
npm run build
```

---

# 📸 Application Screenshots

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

---

# 🔮 Future Scope

* Real Face Recognition
* OCR-Based Search
* Mobile Application
* Event Analytics Dashboard
* QR-Based Event Sharing
* Recommendation System
* Attendance Tracking
* Video Analytics

---

# 👨‍💻 Author

### Rajat Arora

BS-MS Chemical Sciences

Skills:

* C++
* Data Structures & Algorithms
* React.js
* Firebase
* Web Development

---

# 📜 License

This project was developed for educational and academic purposes.
