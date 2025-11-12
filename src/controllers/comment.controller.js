import { Blog } from "../models/Blog.js";

// ----------------------------
// 1️⃣ Add Comment
// POST /blogs/:id/comment
// ----------------------------
export const addComment = async (req, res) => {
  try {
    const { content } = req.body;
    const { id: blogId } = req.params;

    if (!content || content.trim() === "") {
      return res.status(400).json({ message: "Comment content is required" });
    }

    const blog = await Blog.findById(blogId);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    const comment = {
      author: req.user._id,
      content,
      createdAt: Date.now(),
    };

    blog.comments.push(comment);
    await blog.save();

    // Populate author info for response
    await blog.populate("comments.author", "name email");

    res.status(201).json({ message: "Comment added", comments: blog.comments });
  } catch (error) {
    res.status(500).json({ message: "Error adding comment", error: error.message });
  }
};

// ----------------------------
// 2️⃣ Get Comments
// GET /blogs/:id/comments
// ----------------------------
export const getComments = async (req, res) => {
  try {
    const { id: blogId } = req.params;
    const blog = await Blog.findById(blogId).populate("comments.author", "name email");

    if (!blog) return res.status(404).json({ message: "Blog not found" });

    res.status(200).json({ comments: blog.comments });
  } catch (error) {
    res.status(500).json({ message: "Error fetching comments", error: error.message });
  }
};

// ----------------------------
// 3️⃣ Update Comment
// PUT /blogs/:blogId/comments/:commentId
// ----------------------------
export const updateComment = async (req, res) => {
  try {
    const { blogId, commentId } = req.params;
    const { content } = req.body;

    if (!content || content.trim() === "") {
      return res.status(400).json({ message: "Comment content is required" });
    }

    const blog = await Blog.findById(blogId);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    const comment = blog.comments.id(commentId);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    // Authorization: author or admin
    if (comment.author.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to update this comment" });
    }

    comment.content = content;
    await blog.save();

    await blog.populate("comments.author", "name email");

    res.status(200).json({ message: "Comment updated", comment });
  } catch (error) {
    res.status(500).json({ message: "Error updating comment", error: error.message });
  }
};

// ----------------------------
// 4️⃣ Delete Comment
// DELETE /blogs/:blogId/comments/:commentId
// ----------------------------
export const deleteComment = async (req, res) => {
  try {
    const { blogId, commentId } = req.params;

    const blog = await Blog.findById(blogId);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    const comment = blog.comments.id(commentId);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    // Authorization: author or admin
    if (comment.author.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this comment" });
    }

    comment.remove();
    await blog.save();

    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting comment", error: error.message });
  }
};
