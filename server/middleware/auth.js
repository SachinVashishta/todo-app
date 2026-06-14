const jwt = require('jsonwebtoken')


const auth = async (req,res,next)=>{
    try{
        const token = req.headers['authorization']?.replace('Bearer ','')

        if(!token){
            return res.status(401).json({message:'unauthorized'})
        }

        const decoded = jwt.verify(token , 'simple key')
        console.log(decoded,'decoded')
        req.userId = decoded.userId
        console.log('req.userId:userId',req.userId)
        next()
    }catch(error){
        res.status(401).json({message:'token not vaild'})
}
}

module.exports = auth