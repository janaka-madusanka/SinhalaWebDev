import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        match: /.+\@.+\..+/,
        unique: true,
    }, 
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    role:{
        type: String,
        required: true,
        default: 'user'
    }

});

const User = mongoose.model("User", userSchema);
export default User;
