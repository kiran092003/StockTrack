const express=require('express');
const cors=require('cors');
const body_parser=require("body-parser");
const LoginRouter=require('./router/login');
const ProductRouter=require('./router/products');
const ConnectDB=require('./db/connect');
require("dotenv").config();

const app=express();

app.use(express.json());
app.use(body_parser.json());
app.use(cors());
app.use("/api/v1",LoginRouter);
app.use("/api/v1",ProductRouter);

const start = async()=>{
    try {
        await ConnectDB(process.env.MONGO_URI);
        console.log("db-connected");
        app.listen(8000,(req,res)=>{
            console.log('server is listening at port 8000.');
        });
    } catch (error) {
        console.log(error);
    }
}

start();