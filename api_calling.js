// const express=require("express");
// const app=express();
// app.use(express.json());


// app.get("/user",(req,res)=>{
// res.status(200).json({
//     "message":"user get Data",
// })
// })
// app.post("/post",(req,res)=>{
//     const {name,email,password}=req.body;
//     res.status(201).json({
//        "message":"create data",
//        "id":101,
//        "name":name,
//        "email":email,
//        "password":password, 
//     });
// });
// app.patch("/put_dat/:id",(req,res)=>{
// const id=req.params.id;
// const {name}=req.body;
// res.status(200).json({
//     "message":"create data",
//     "id":id,
//     "name":name
// })
// })
// app.listen(2000),()=>{
//     console.log("pankaj kumar");
// }




const express=require("express");
const app=express()
app.use(express.json());

app.get("/get_user",(req,res)=>{
    res.statusCode(200).json({
       "message":"user get data", 
    })
});
app.post("/post data",(res,req=>{
    res.statusCode(201).json({
        "massage":"create data",
        "id":101,
        "name":name,
        "email":email,
        "password":password,    })
}));
app.listen(2000),()=>{
    console.log("pankaj kumar")
}
