import mongoose, { SchemaType } from "mongoose";

const { Schema } = mongoose


const UserSchema = new Schema({
    "login":{
        "type": String,
        "required": [true,"Login is required"],
        "unique":true
    },
    "password":{
        "type": String,
        "required": [true,"Password is required"]
    }
});


const User= mongoose.model("User",UserSchema);

export default User;