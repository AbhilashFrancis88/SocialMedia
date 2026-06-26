# Pulse — Social Media App

A fully interactive social media app built with React.js featuring:
- 🌙 Dark / ☀️ Light theme toggle
- 📝 Full CRUD for posts (Create, Read, Edit, Delete)
- 💬 Full CRUD for comments
- ❤️ Like / unlike posts
- 🔍 Search / Explore
- 🔔 Notifications
- 👤 Profile page with stats
- 📱 Responsive (mobile bottom nav)

## Quick Start

### Prerequisites
- Node.js 16+ installed
- npm (comes with Node.js)

### Run the app

```bash
# 1. Navigate into the project folder
cd social-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

### Build for production

```bash
npm run build
```

## Features

| Feature | Description |
|---|---|
| Create Post | Type in the composer and click Publish (or Ctrl+Enter) |
| Edit Post | Click ⋯ on your post → Edit |
| Delete Post | Click ⋯ on your post → Delete |
| Like | Click the 🤍 button on any post |
| Comment | Click 💬, type, and press Enter |
| Edit Comment | Click "Edit" below your comment |
| Delete Comment | Click "Delete" below your comment |
| Search | Go to Explore tab and search posts/people |
| Theme | Click Light/Dark mode in the sidebar |
| Notifications | Unread badge shown in nav |

## Project Structure

```
src/
├── context/
│   └── AppContext.js      # Global state (theme, posts, CRUD actions)
├── components/
│   ├── Feed.js            # Home feed
│   ├── Explore.js         # Search / explore
│   ├── Notifications.js   # Notification list
│   ├── Profile.js         # User profile
│   ├── PostCard.js        # Individual post with actions
│   ├── Composer.js        # Post creation box
│   ├── Comments.js        # Comment thread with CRUD
│   ├── Sidebar.js         # Left nav
│   ├── RightPanel.js      # Trending / suggestions
│   ├── MobileNav.js       # Bottom nav (mobile)
│   ├── Avatar.js          # User avatar chip
│   └── Toast.js           # Toast notifications
├── App.js
├── index.js
└── index.css              # All styles (dark + light theme CSS vars)
```
