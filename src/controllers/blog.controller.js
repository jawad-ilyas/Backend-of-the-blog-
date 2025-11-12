import { Blog } from "../models/Blog.js";

// ----------------------------
// 1️⃣ Create Blog
// ----------------------------
export const createBlog = async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    // Validation
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    // Create blog
    const newBlog = await Blog.create({
      title,
      content,
      tags: tags || [],
      author: req.user._id, // from auth middleware
    });

    // Populate author info
    await newBlog.populate("author", "name email");

    res.status(201).json({ message: "Blog created successfully", blog: newBlog });
  } catch (error) {
    res.status(500).json({ message: "Error creating blog", error: error.message });
  }
};

// ----------------------------
// 2️⃣ Get All Blogs
// ----------------------------
export const getBlogs = async (req, res) => {
  try {
    const { tag, author, search, page = 1, limit = 10 } = req.query;
    const query = {};

    if (tag) query.tags = tag;
    if (author) query.author = author;
    if (search) query.title = { $regex: search, $options: "i" };

    const blogs = await Blog.find(query)
      .populate("author", "name profilePicture email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({ blogs });
  } catch (error) {
    res.status(500).json({ message: "Error fetching blogs", error: error.message });
  }
};

// ----------------------------
// 3️⃣ Get Single Blog by ID
// ----------------------------
export const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id)
      .populate("author", "name profilePicture email")
      .populate("comments.author", "name email");

    if (!blog) return res.status(404).json({ message: "Blog not found" });

    // Optional: Increment view count here if implemented

    res.status(200).json({ blog });
  } catch (error) {
    res.status(500).json({ message: "Error fetching blog", error: error.message });
  }
};

// ----------------------------
// 4️⃣ Update Blog
// ----------------------------
export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) return res.status(404).json({ message: "Blog not found" });

    // Authorization: only author or admin
    if (blog.author.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to update this blog" });
    }

    const { title, content, tags } = req.body;

    if (title) blog.title = title;
    if (content) blog.content = content;
    if (tags) blog.tags = tags;

    await blog.save();

    await blog.populate("author", "name email");

    res.status(200).json({ message: "Blog updated successfully", blog });
  } catch (error) {
    res.status(500).json({ message: "Error updating blog", error: error.message });
  }
};

// ----------------------------
// 5️⃣ Delete Blog
// ----------------------------
export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) return res.status(404).json({ message: "Blog not found" });

    // Authorization: only author or admin
    if (blog.author.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this blog" });
    }

    await blog.deleteOne();

    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting blog", error: error.message });
  }
};

// ----------------------------
// 6️⃣ Like / Unlike Blog (Optional Enhancement)
// ----------------------------
export const likeBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) return res.status(404).json({ message: "Blog not found" });

    const userId = req.user._id.toString();
    const index = blog.likes.findIndex((u) => u.toString() === userId);

    if (index === -1) {
      blog.likes.push(userId); // Like
    } else {
      blog.likes.splice(index, 1); // Unlike
    }

    await blog.save();

    res.status(200).json({ message: "Blog like status updated", likesCount: blog.likes.length });
  } catch (error) {
    res.status(500).json({ message: "Error liking blog", error: error.message });
  }
};

// ----------------------------
// 7️⃣ Add Comment (Optional Enhancement)
// ----------------------------
export const addComment = async (req, res) => {
  try {
    const { id } = req.params; // blog id
    const { content } = req.body;

    if (!content) return res.status(400).json({ message: "Comment content is required" });

    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    const comment = {
      author: req.user._id,
      content,
    };

    blog.comments.push(comment);
    await blog.save();

    await blog.populate("comments.author", "name email");

    res.status(201).json({ message: "Comment added successfully", comments: blog.comments });
  } catch (error) {
    res.status(500).json({ message: "Error adding comment", error: error.message });
  }
};



// ----------------------------
// Search Blogs
// GET /blogs/search?q=&tag=&author=&page=&limit=
// ----------------------------
export const searchBlogs = async (req, res) => {
  try {
    const { q, tag, author, page = 1, limit = 10 } = req.query;

    const query = {};

    // Search by title or content
    if (q) {
      query.$or = [
        { title: { $regex: q, $options: "i" } },
        { content: { $regex: q, $options: "i" } },
      ];
    }

    // Filter by tag
    if (tag) {
      query.tags = { $in: [tag] };
    }

    // Filter by author ID
    if (author) {
      query.author = author;
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const blogs = await Blog.find(query)
      .populate("author", "name profilePicture")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Blog.countDocuments(query);

    res.status(200).json({
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      results: blogs,
    });
  } catch (error) {
    res.status(500).json({ message: "Error searching blogs", error: error.message });
  }
};
