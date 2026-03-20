import mongoose from "mongoose";


const mongo_url = 'mongodb+srv://kushan_2005:9449570121@cluster0.8qmhshx.mongodb.net/Food-Server'
// 'mongodb://localhost:27017/Main-Job-Server'

const mongoConnection = async () => {
  try {
    await mongoose.connect(mongo_url)
    console.log("database connected successfully")
  } catch (error) {
    console.log("error in connecting database")
  }
}
export default mongoConnection;