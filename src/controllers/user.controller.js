


import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
// Helper: Create JWT
const createToken = (user) => {
    return jwt.sign(
        { id: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET || "your_jwt_secret",
        { expiresIn: "7d" }
    );
};

// ==========================
// Register User
// ==========================
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "user",
        });

        const token = createToken(newUser);

        // Send token in HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        // Also send token in JSON response
        res.status(201).json({
            message: "User registered successfully",
            token, // send token here
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ==========================
// Login User
// ==========================
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = createToken(user);

        // Send token in HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        // Also send token in JSON response
        res.status(200).json({
            message: "Login successful",
            token, // send token here
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
// const getUserProfile = async (req, res) => {
//     try {
//         // user ID is available from middleware (req.user.id)
//         const user = await User.findById(req.user.id).select("-password");
//         if (!user) {
//             return res.status(404).json({ message: "User not found" });
//         }

//         res.status(200).json({
//             message: "User profile fetched successfully",
//             user
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: "Server error", error: error.message });
//     }
// };

// const updateUserProfile = async (req, res) => {
//     try {
//         const userId = req.user.id; // from verified token middleware
//         const { name, bio, profilePicture } = req.body;

//         const updatedUser = await User.findByIdAndUpdate(
//             userId,
//             { name, bio, profilePicture },
//             { new: true, runValidators: true, select: "-password" }
//         );

//         if (!updatedUser) {
//             return res.status(404).json({ message: "User not found" });
//         }

//         res.status(200).json({
//             message: "Profile updated successfully",
//             user: updatedUser
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: "Server error", error: error.message });
//     }
// };

// ==========================
// Logout User
// ==========================
const logoutUser = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
        });

        res.status(200).json({ message: "User logged out successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};




// ----------------------------
// a) Get logged-in user's profile
// GET /users/profile
// ----------------------------
 const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        res.status(200).json({
            name: user.name,
            email: user.email,
            profilePicture: user.profilePicture || user.avatarUrl,
            bio: user.bio,
            stats: user.stats,
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching profile", error: error.message });
    }
};

// ----------------------------
// b) Update logged-in user's profile
// PUT /users/profile
// ----------------------------
 const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        const { profilePicture, bio } = req.body;

        if (profilePicture !== undefined) user.profilePicture = profilePicture;
        if (bio !== undefined) user.bio = bio;

        await user.save();

        res.status(200).json({
            message: "Profile updated",
            profile: {
                name: user.name,
                email: user.email,
                profilePicture: user.profilePicture || user.avatarUrl,
                bio: user.bio,
                stats: user.stats,
            },
        });
    } catch (error) {
        res.status(500).json({ message: "Error updating profile", error: error.message });
    }
};

// ----------------------------
// c) Get any user's profile by ID
// GET /users/:id/profile
// ----------------------------
export const getUserProfileById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) return res.status(404).json({ message: "User not found" });

        res.status(200).json({
            name: user.name,
            profilePicture: user.profilePicture || user.avatarUrl,
            bio: user.bio,
            stats: user.stats,
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching user profile", error: error.message });
    }
};

// ----------------------------
// d) Get user stats by ID (dynamic)
// GET /users/:id/stats
// ----------------------------
export const getUserStatsById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) return res.status(404).json({ message: "User not found" });

        // Calculate stats dynamically
        const blogCount = await Blog.countDocuments({ author: id });

        // Count comments by user across all blogs
        const blogs = await Blog.find({ "comments.author": id }, { "comments.$": 1 });
        let commentCount = 0;
        blogs.forEach((blog) => {
            commentCount += blog.comments.filter((c) => c.author.toString() === id).length;
        });

        // Optional: sum of likes received across user's blogs
        const userBlogs = await Blog.find({ author: id }, { likes: 1 });
        let likesReceived = 0;
        userBlogs.forEach((blog) => {
            likesReceived += blog.likes.length;
        });

        res.status(200).json({
            stats: {
                blogCount,
                commentCount,
                likesReceived,
            },
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching user stats", error: error.message });
    }
};


export { registerUser, loginUser, getUserProfile, updateUserProfile, logoutUser }