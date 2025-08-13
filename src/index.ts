import express from 'express'
import type { Request,Response } from 'express';
const app=express();
import { mainRouter } from './routes/mainRouter.js';
process.on("uncaughtException", err => {
  console.error("Uncaught Exception:", err);
});
process.on("unhandledRejection", err => {
  console.error("Unhandled Rejection:", err);
});
app.use(express.json());

app.use("/",mainRouter);
app.get('/',(req:Request,res:Response)=>{
    res.json({"msg":"app is working fine"});
})
app.listen(3000,()=>{
    console.log("app is listening on 3000");
})