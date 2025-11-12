Got it! Here’s a **simple list of all your backend routes** with full URLs and methods, ready for Postman testing. I’ll assume your backend is running on **`localhost:5000`** (adjust port if different).

---

## **1️⃣ User Routes**

| URL                                              | Method | Access    | Purpose                                 |
| ------------------------------------------------ | ------ | --------- | --------------------------------------- |
| `http://localhost:5000/api/v1/users/register`    | POST   | Public    | Register user                           |
| `http://localhost:5000/api/v1/users/login`       | POST   | Public    | Login user                              |
| `http://localhost:5000/api/v1/users/logout`      | POST   | Logged-in | Logout user                             |
| `http://localhost:5000/api/v1/users/profile`     | GET    | Logged-in | Get logged-in user profile              |
| `http://localhost:5000/api/v1/users/profile`     | PUT    | Logged-in | Update logged-in user profile           |
| `http://localhost:5000/api/v1/users/:id/profile` | GET    | Public    | Get any user profile by ID              |
| `http://localhost:5000/api/v1/users/:id/stats`   | GET    | Public    | Get user stats (blogs, comments, likes) |

---

## **2️⃣ Blog Routes**

| URL                                                                                             | Method | Access       | Purpose               |
| ----------------------------------------------------------------------------------------------- | ------ | ------------ | --------------------- |
| `http://localhost:5000/api/v1/blogs`                                                            | GET    | Public       | Get all blogs         |
| `http://localhost:5000/api/v1/blogs`                                                            | POST   | Logged-in    | Create new blog       |
| `http://localhost:5000/api/v1/blogs/:id`                                                        | GET    | Public       | Get single blog by ID |
| `http://localhost:5000/api/v1/blogs/:id`                                                        | PUT    | Author/Admin | Update blog           |
| `http://localhost:5000/api/v1/blogs/:id`                                                        | DELETE | Author/Admin | Delete blog           |
| `http://localhost:5000/api/v1/blogs/search?q=keyword&tag=tagName&author=userId&page=1&limit=10` | GET    | Public       | Search blogs          |

---

## **3️⃣ Comment Routes (nested under blogs)**

| URL                                                         | Method | Access       | Purpose                   |
| ----------------------------------------------------------- | ------ | ------------ | ------------------------- |
| `http://localhost:5000/api/v1/blogs/:id/comment`            | POST   | Logged-in    | Add comment to blog       |
| `http://localhost:5000/api/v1/blogs/:id/comments`           | GET    | Public       | Get all comments for blog |
| `http://localhost:5000/api/v1/blogs/:id/comment/:commentId` | PUT    | Author/Admin | Update comment            |
| `http://localhost:5000/api/v1/blogs/:id/comment/:commentId` | DELETE | Author/Admin | Delete comment            |

---

## **4️⃣ Category Routes**

| URL                                           | Method | Access | Purpose             |
| --------------------------------------------- | ------ | ------ | ------------------- |
| `http://localhost:5000/api/v1/categories`     | GET    | Public | Get all categories  |
| `http://localhost:5000/api/v1/categories/:id` | GET    | Public | Get single category |
| `http://localhost:5000/api/v1/categories`     | POST   | Admin  | Create category     |
| `http://localhost:5000/api/v1/categories/:id` | PUT    | Admin  | Update category     |
| `http://localhost:5000/api/v1/categories/:id` | DELETE | Admin  | Delete category     |

---

✅ Now you can **copy-paste these URLs into Postman**, set the method, and test your backend.

If you want, I can make a **one-page table with all routes + example request bodies** for **easier testing**, so you don’t have to remember fields. Do you want me to do that?
