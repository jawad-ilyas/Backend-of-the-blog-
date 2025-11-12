# MERN Blog API Routes

Base URL: `http://localhost:5000/api/v1`

---

## 1️⃣ User Routes

| Route | Method | Access | Purpose |
|-------|--------|--------|---------|
| `/users/register` | POST | Public | Register a new user. Body: `{ name, email, password }` |
| `/users/login` | POST | Public | Login user. Body: `{ email, password }` |
| `/users/logout` | POST | Logged-in | Logout user (clear token/cookie) |
| `/users/profile` | GET | Logged-in | Get profile of logged-in user |
| `/users/profile` | PUT | Logged-in | Update logged-in user profile. Body: `{ bio, profilePicture }` |
| `/users/:id/profile` | GET | Public | Get profile of any user by ID |
| `/users/:id/stats` | GET | Public | Get stats (blogs, comments, likes) of user |

---

## 2️⃣ Blog Routes

| Route | Method | Access | Purpose |
|-------|--------|--------|---------|
| `/blogs` | GET | Public | Get all blogs. Optional query: `?tag=&author=&page=&limit=` |
| `/blogs` | POST | Logged-in | Create a new blog. Body: `{ title, content, tags }` |
| `/blogs/:id` | GET | Public | Get single blog by ID |
| `/blogs/:id` | PUT | Author/Admin | Update blog by ID. Body: `{ title?, content?, tags? }` |
| `/blogs/:id` | DELETE | Author/Admin | Delete blog by ID |
| `/blogs/search` | GET | Public | Search blogs. Query: `?q=&tag=&author=&page=&limit=` |

---

## 3️⃣ Comment Routes (nested under blogs)

| Route | Method | Access | Purpose |
|-------|--------|--------|---------|
| `/blogs/:id/comment` | POST | Logged-in | Add comment to blog. Body: `{ content }` |
| `/blogs/:id/comments` | GET | Public | Get all comments for a blog |
| `/blogs/:id/comment/:commentId` | PUT | Author/Admin | Update comment by ID. Body: `{ content }` |
| `/blogs/:id/comment/:commentId` | DELETE | Author/Admin | Delete comment by ID |

---

## 4️⃣ Category Routes

| Route | Method | Access | Purpose |
|-------|--------|--------|---------|
| `/categories` | GET | Public | Get all categories |
| `/categories/:id` | GET | Public | Get single category by ID |
| `/categories` | POST | Admin | Create new category. Body: `{ name, description? }` |
| `/categories/:id` | PUT | Admin | Update category by ID. Body: `{ name?, description? }` |
| `/categories/:id` | DELETE | Admin | Delete category by ID |

---

### Notes

- **Authentication**: Use `Authorization: Bearer <token>` header for protected routes.  
- **Query parameters**:
  - Blogs list: `?tag=Tech&author=<userId>&page=1&limit=10`  
  - Search: `?q=keyword&tag=Tech&author=<userId>&page=1&limit=10`  
- **Body format**: `Content-Type: application/json`
