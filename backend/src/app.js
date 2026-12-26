const express=require("express"),cors=require("cors"),helmet=require("helmet"),rateLimit=require("express-rate-limit");
const app=express();
app.use(helmet());app.use(cors({origin:process.env.CLIENT_URL||"http://localhost:5173"}));app.use(express.json({limit:"1mb"}));app.use("/api",rateLimit({windowMs:15*60*1000,limit:300}));
app.get("/api/health",(req,res)=>res.json({success:true,message:"ShopSphere API is healthy"}));
app.use("/api/auth",require("./routes/auth"));app.use("/api/products",require("./routes/products"));app.use("/api/cart",require("./routes/cart"));app.use("/api/payments",require("./routes/payments"));app.use("/api/orders",require("./routes/orders"));
app.use((req,res)=>res.status(404).json({success:false,message:"Route not found"}));
app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({success:false,message:err.message||"Server error"});});
module.exports=app;
