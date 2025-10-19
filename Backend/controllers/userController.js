import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Create a new user
export function createUser(req, res) {

    if (req.body.role == "admin") {
        if (req.user != null) {
            if (req.user.role !== "admin") {
                return res.status(403).json({ message: "Forbidden: Only admins can create admin users" });
            }

    }else{
        res.status(403).json({ message: "Please login first" });
        return;
    }}


    const hashedPassword = bcrypt.hashSync(req.body.password, 10);
    
    const newUser = new User({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        role: req.body.role,
        password: hashedPassword
    });

    newUser.save()
        .then(() => res.status(201).json({ message: "User created successfully" }))
        .catch(err => res.status(500).json({ error: err.message }));
}

//login user

export function loginUser(req, res) {
    const { email, password } = req.body;

    User.findOne({ email })
        .then(user => {
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            const isPasswordValid = bcrypt.compareSync(password, user.password);
            if (!isPasswordValid) {
                return res.status(401).json({ message: "Invalid password" });
            }

            const token = jwt.sign({
                email: user.email,
                role: user.role,
                firstName: user.firstName,
                lastName: user.lastName
            }, "your_jwt_secret", { expiresIn: "1h" });

            res.status(200).json({ message: "Login successful", user, token });
        })
        .catch(err => res.status(500).json({ error: err.message }));
}

// Get all users
export function getAllUsers(req, res) {
    User.find()
        .then(users => res.json(users))
        .catch(err => res.status(500).json({ error: err.message }));
}   


// Check user role is admin

export function isAdmin(req) {
    if (!req.user) {
        return false; // User not logged in
    }

    if (req.user.role !== "admin") {
        return false; // User exists but not admin
    }

    return true; // User is admin ✅
}
