import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt"

const UserSchema = new mongoose.Schema({
    username : {type: String , required: true},
    password : {type: String , required: true , select : false},
    email : {type: String , required: true , unique: true , validate: validator.isEmail},
    phoneNumber : {type: Number},
    role : {type: String , enum : ["user" , "admin"] , default : "user"},
    city : {type : String},
    photoProfile : {type : String},
    isBlocked : {type : Boolean , default : false}
},
{timestamps : true}
)

// Hash Password 

UserSchema.pre("save" , async function () {
    if (!this.isModified("password")) return ;
   
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password , salt);
})


// Compare passwords

UserSchema.methods.matchPassword = async function (enteredPassword)  {
    return await bcrypt.compare(enteredPassword , this.password)
}


export default mongoose.model("User",UserSchema)