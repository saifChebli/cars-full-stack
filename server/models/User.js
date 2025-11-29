import mongoose from "mongoose";
import validator from "validator";

const UserSchema = new mongoose.Schema({
    userName : {type: String , required: true},
    passWord : {type: String , required: true},
    email : {type: String , required: true , unique: true , validate: validator.isEmail},
    phoneNumber : {type: Number , required: true},
    role : {type: String , enum : ["user" , "admin"] , default : "user"},
    city : {type : String},
    photoProfile : {type : String}
},
{timestamps : true}
)




export default mongoose.model("User",UserSchema)