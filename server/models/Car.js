import mongoose from "mongoose";


const CarSchema = new mongoose.Schema({
    name : {type: String , required: true},
    carModel : {type: String , required: true},
    year : {type: Number , required: true},
    engineType: {type : String , enum : ["petrol" , "diesel" , "hybrid" , "electric"] , required : true},
    kilo : {type : Number , required: true },
    color : {type : String , required: true },
    horsePower : {type : Number , required : true},
    price : {type : Number , required : true},
    photos : {type : [String] , required: true},
    gearbox : {type : String, enum : ["Manuel" , "Automatic"]  , required: true , default : "Manuel"},
    category : {type : mongoose.Schema.Types.ObjectId , ref : "Category"}
}, {timestamps : true})




export default mongoose.model("Car",CarSchema)