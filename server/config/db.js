import mongoose from "mongoose";


const connect_DB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("DataBase connected")
        
    } catch (error) {
        console.log("ERROR when trying to connect",error)
    }

}





export default connect_DB