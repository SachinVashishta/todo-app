const User = require('../Models/User');
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

exports.signup = async (req,res) =>{
    try{
      const { name , email , password} = req.body;
      if(!name || !email || !password) return res.status(400).json({message:'fill the all fields'})

      const user = await User.findOne({email})
      if(user) return res.status(400).json({message:'email is already taken'})

        const hash = await bcrypt.hash(password, 10)
            await User.create({name , email , password:hash})
            res.status(201).json({message:'form submitted'})

    }catch(err){
        console.log(err,'serrver on signup side')
    }
}

exports.Login = async(req,res) =>{
    try{
        const {email , password} = req.body;
        if(!email || !password) return res.status(400).json({message:'fill all fields'})

            const user = await User.findOne({email})
            if(!user) return res.status(400).json({message:'email not found'})

                const isMatch = await bcrypt.compare(password, user.password)
                if(!isMatch) return res.status(400).json({message:'invalid credentials'})

                    const token = jwt.sign({userId:user._id},'simple key', {expiresIn: '1h'})
                    res.status(200).json({token}) 

    }catch(err){
        console.log(err,'server on login side')
    }
}