import jwt from "jsonwebtoken"

const authMiddleware = (req,res,next)=>
{
    //get the tokens from cookie
    const token=req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"please login first"
        });
    }
    try
    {
        //verify jwt token
        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        )
        req.user=decoded
        next();
    }catch(err)
    {
        res.status(401).json({
            message:"Invalid token"
        })
    }
}
export default authMiddleware