import mongoose, { trusted } from "mongoose";


const CarSchema = new mongoose.Schema({
    name : {type: String , required: true},
    model : {type: String , required: true},
    years : {type: Number , required: true},
    engineType: {type : String , enum : ["petrol" , "diesel" , "hybrid" , "electric"] , required : true},
    kilo : {type : Number , required: true },
    color : {type : String , required: true },
    horsePower : {type : Number , required : true},
    price : {type : Number , required : true},
    photos : {type : [String] , required: true}
    
}, {timestamps : true})




export default mongoose.model("Car",CarSchema)