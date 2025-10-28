const express=require("express");
const app=express();
const port=8088;
const path=require("path");
const {v4:uuidv4}=require("uuid");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));

let person=[
    {
        id:uuidv4(),
        user:"Sonali",
        content:"I love coding!",
    },
    {
        id:uuidv4(),
        user:"Nawal",
        content:"Hard work is important to achieve sucess",
    },
    {
        id:uuidv4(),
        user:"Anju",
        content:"I got selected for my 1st internship",
    }
];
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{person});
});
app.get("/posts/form",(req,res)=>{
   res.render("form.ejs"); 
});
app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let search=person.find((s)=> id=== s.id);
    res.render("seeInDetails.ejs",{search});
});
app.post("/posts",(req,res)=>{
    let {user,content}=req.body;
    let id=uuidv4();
    person.push({id,user,content});
    res.redirect("/posts");
});
app.listen(port,()=>{
    console.log("listening to port : 8088");
})
app.get("/",(req,res)=>{
    res.send("woring services");
});