# Blog Management System - Frontend

React frontend for the Blog Management System built with Vite and Tailwind CSS.

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- React Router v6
- Context API for state management
- Axios for API calls
- Custom hooks

## Setup

```bash
npm install
cp .env.example .env    # then update with your values
npm run dev             # development server on port 3000
npm run build           # production build to dist/
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

## Pages

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Home page with published posts, search, pagination |
| `/login` | Public | Login page |
| `/register` | Public | Registration page |
| `/post/:id` | Public | Single post view with comments |
| `/dashboard` | Auth | Post management (admin sees all, author sees own) |
| `/post/new` | Auth | Create new post |
| `/post/edit/:id` | Auth | Edit existing post |
| `/admin/users` | Admin | User management |

## Project Structure

```
frontend/
└── src/
    ├── components/
    │   ├── Navbar.jsx         # Navigation bar
    │   ├── PostCard.jsx       # Post list item
    │   ├── Pagination.jsx     # Page navigation
    │   └── ProtectedRoute.jsx # Auth/role guard
    ├── context/
    │   ├── AuthContext.jsx     # Auth state (login, register, logout)
    │   └── PostContext.jsx     # Posts state (CRUD, search, pagination)
    ├── hooks/
    │   ├── useAuth.js          # Auth context hook
    │   ├── usePosts.js         # Posts context hook
    │   └── useDebounce.js      # Debounce hook for search
    ├── pages/
    │   ├── Home.jsx
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   ├── Dashboard.jsx
    │   ├── PostEditor.jsx
    │   ├── PostView.jsx
    │   └── AdminUsers.jsx
    ├── utils/
    │   └── api.js              # Axios instance with interceptors
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

## Deploy to Vercel

1. Push to GitHub
2. Import repo on Vercel, set root directory to `frontend`
3. Framework preset: Vite
4. Add `VITE_API_URL` environment variable pointing to your backend
5. Deploy
