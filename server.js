import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv"
import cors from "cors"
import goodrickeRouter from "./routes/goodricke.route.js";

dotenv.config({
    path: "./.env"
})
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: "https://kem-goodricke-client.vercel.app",
}))

app.use("/api/v1/goodricke",goodrickeRouter)

const dbConnect = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL,{
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("Connected to MongoDB");
    }catch(error){
        console.log(error);
        process.exit(1);
    }
}

await dbConnect().then(() => {
    app.listen(3000, () => {
        console.log("Server started on port 3000");
    });

    app.get("/", (req, res) => {
        res.send("Hello, World!");
    });
    
    setInterval(async() => {
        await fetch(`https://kem-goodricke-server.onrender.com/api/v1/goodricke/health`,{method:"GET"});
    }, 14 * 60 * 1000);
    
    
});