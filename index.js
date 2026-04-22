const mysql=require("mysql2");
const express=require("express");
const app=express();
const port=8080;
const path=require("path");


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,'public')));
app.use(express.urlencoded({extended:true}));

const connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'apps',
    password:'shalini'
});
   




app.listen(port,()=>{
    console.log("server is working");
})

app.get("/",(req,res)=>{
    res.send('server is working');
})

app.get("/users",(req,res)=>{
    let q=`SELECT * FROM apps`;
    connection.query(q,(err,resu)=>{
        console.log(err);
        console.log(resu);
        let result=resu;
          res.render("home.ejs",{result});
    })
  
})