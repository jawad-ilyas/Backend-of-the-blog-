import mongoose from "mongoose";
import slugify from "slugify"; // to generate slug from title

const { Schema } = mongoose;

// Comment subdocument schema
const commentSchema = new Schema(
    {
        author: { type: Schema.Types.ObjectId, ref: "User", required: true },
        content: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
    },
    { _id: true } // each comment will have its own id
);

// Blog schema
const blogSchema = new Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },
        author: { type: Schema.Types.ObjectId, ref: "User", required: true },
        tags: [{ type: String }],
        categories: [{ type: Schema.Types.ObjectId, ref: "Category" }], // <-- added

        slug: { type: String, unique: true, lowercase: true },
        likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
        comments: [commentSchema],
    },
    { timestamps: true } // automatically adds createdAt and updatedAt
);

// Pre-save middleware to generate slug from title
blogSchema.pre("save", function (next) {
    if (this.isModified("title")) {
        this.slug = slugify(this.title, { lower: true, strict: true });
    }
    next();
});

// Optional: method to get total likes count
blogSchema.methods.likeCount = function () {
    return this.likes.length;
};

// Optional: method to get total comments count
blogSchema.methods.commentCount = function () {
    return this.comments.length;
};

export const Blog = mongoose.model("Blog", blogSchema);
