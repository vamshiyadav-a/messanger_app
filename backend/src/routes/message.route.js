import express from "express";
const router =express.Router()



router.get("/send",(req,res)=>{
    res.send("sending message from end point")
})





export default router;