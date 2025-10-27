const express=require("express");
const app=express();
const port=8088;
const path=require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
let person=[
    {
        user:"Sonali",
        content:"I love coding!",
    },
    {
        user:"Nawal",
        content:"Hard work is important to achieve sucess",
    },
    {
        user:"Anju",
        content:"I got selected for my 1st internship",
    }
];
app.listen(port,()=>{
    console.log("listening to port : 8088");
})
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{person});
});
app.get("/",(req,res)=>{
    res.send("woring services");
});