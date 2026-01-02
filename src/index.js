import  dotenv  from "dotenv";
import { app } from "./app.js";
import { connectDB } from "./config/index.js";

dotenv.config({
    path:'.env'
})

connectDB()

.then(()=>{

    app.on("err",(err)=>{
        console.log("application is not able to talk with database",err);
        throw err
            
    })

    const port=process.env.PORT || 8000;
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`server is running on port:${port}`);
        
    })
})
.catch((error)=>{
    console.log("mongo db coonection failed:",error);
    
})