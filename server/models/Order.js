import mongoose from "mongoose"



const orderSchema = new mongoose.Schema({
    user : { type : mongoose.Schema.Types.ObjectId , ref : "User" },
    totalPrice : {type : Number , required : true},
    status : {type : String , enum : ["pending" , "accepted" , "cancelled" , "shipped"] , default : "pending"},
    orderItems : [
       {
        car : { type : mongoose.Schema.Types.ObjectId , ref : "Car" },
        quantity : { type : Number , default : 1 }
       }
    ]
    
}, {timestamps : true})



export default mongoose.model("Order" , orderSchema)