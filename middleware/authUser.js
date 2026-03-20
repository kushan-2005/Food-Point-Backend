import jwt from 'jsonwebtoken'

const SECRETKEY = 'job_portal;'

 const  authUser = async(req,res,next) =>{
  try {
    // access token from api request
    const token = req.header("auth-token")
    if(!token){
        return res.status(401).json({
            success:false,
            message:"Token required"
        })
    }
     
    // decoding the token & verifing it with secret key
    const decoded = jwt.verify(token,SECRETKEY)
    // attaching the decoded data to the request object
    req.user = decoded 
    next()
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Token is not valid or has expired. Please login again."
    })
  }
 }
 export default authUser