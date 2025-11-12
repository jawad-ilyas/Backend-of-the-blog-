import mongoose from "mongoose";
import bcrypt from "bcrypt";
import md5 from "md5"; // For gravatar fallback

const { Schema } = mongoose;

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    profilePicture: {
      type: String,
      default: null, // Optional, will generate fallback if null
    },
    bio: {
      type: String,
      default: "",
    },
    stats: {
      blogCount: { type: Number, default: 0 },
      commentCount: { type: Number, default: 0 },
      likesReceived: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

// ----------------------------
// Password hashing middleware
// ----------------------------
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// ----------------------------
// Compare password method
// ----------------------------
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// ----------------------------
// Virtual for fallback avatar
// ----------------------------
userSchema.virtual("avatarUrl").get(function () {
  if (this.profilePicture) return this.profilePicture;

  // Generate Gravatar fallback
  const hash = md5(this.email.trim().toLowerCase());
  return `https://www.gravatar.com/avatar/${hash}?d=identicon`;
});

export const User = mongoose.model("User", userSchema);
