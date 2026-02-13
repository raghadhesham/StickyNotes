import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: { type: String, required: true, minLength:[3,"minimum length is 3 and you have entered JUST {VALUE}"],maxLength:15 },
    email: { type: String, required: [true,"email is a must"], unique: true },
    password: { type: String, required: true },
    cpassword: { type: String, required: true },
    phone: { type: String, required: true },
    age: { type: Number,min:18,max:60}
}, {
    collection: "NotesUsers",
    strict: true,
    autoIndex:true //default
})
export const UserModel= mongoose.model("User",userSchema)