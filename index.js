const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");

require("dotenv").config();
const PORT = process.env.config || 5000;

//middleware used
app.use(cookieParser());
app.use(express.json());

const path = require("path");
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));

app.get('/signup',(req,res)=>{
     res.sendFile(path.join(__dirname,"views","signup.html"))
})
app.get('/login',(req,res)=>{
     res.sendFile(path.join(__dirname,"views","login.html"))
})
const user = require("./routes/user")
//mount
app.use((req, res, next) => {
    console.log("Incoming Request:", req.method, req.url);
    next();
});

app.use("/api/v1", user);

const connectWithDb = require("./config/database");
const User = require("./models/User");
connectWithDb();

app.listen(PORT, () => {
    console.log("App is Running Successfully");
})

app.get("/", (req,res) => {
   res.send("<h1> This Is Home Page </h1>");
})

//DATABASE_URL = mongodb://127.0.0.1:27017/AuthAppDataBase