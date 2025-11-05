
const database = require("../database/db");

const database = require("../database/db");
const registerUser =async(req , res )=>
{
    try{
        const{name,email,password}=req.body;
        if(!name || !email,password){
            return res.status(400).send({
                status:"error",
                message: "All fields(name,email,password)are required!",
            })
        }
        const db =await database();
        const user =
        db.collection("user");
        const existinguser = await user.findOne({email});
        if(existinguser){
            return res.status(400).send({
                satatus:"error",
                message: "email already registered!",
            });
        }
       const result =await 
       user.insertOne({name,email,password});
       res.status(200).send({
        status: "success",
        message: "user registered successfully!",
        data:result,
       

       }) ;

    }
    catch(err){
        console.error("error:",err);
        res.status(500).send({
            status:"error",
            message:"something went wrong!",
            error:err.message,
        })
    }
};

module.exports={registerstudent}