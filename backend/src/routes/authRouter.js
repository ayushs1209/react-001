import { Router } from "express";
import User from "../model/user.model.js";
import bcrypt from 'bcrypt'

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "Reached /",
  });
});
router.post("/register", async(req, res) => {

    try {
        const {username, password} = req.body
    
        if(!username || !password){
            return res.status(411).json(
                {message : "please fill all details"}
            )
        }

        

        const existingUser = await User.findOne({username})

        if(existingUser) {return res.status(403).send("User already exists")}

        console.log(existingUser);
        

        const hashedPassword = await bcrypt.hash(password, 12)
        console.log(hashedPassword);
        

        const user = await User.create(
          {
            username,
            password : hashedPassword
            
          }
        )
        console.log(user);
        
        return res.status(201).json(
          {
            status : 201,
            message : "success,",
            user : user
          }
        )

    } catch (error) {

        return res.status(500).send("Sever error register" , error.message)
        
    }

});
router.post("/login", (req, res) => {
  res.status(200).json({
    message: "Reached /",
  });
});
router.get("/profile", (req, res) => {
  res.status(200).json({
    message: "Reached /",
  });
});


export default router