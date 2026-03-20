// function routing in backend 
// component routing in fronntend 
import express from  'express'
// inside {} for controller  {abvc,asfghj,diff function name from controller,}
import { createUser,getUser , singleView , deleteUser , updateUser} from '../controller/adminUserController.js';
import authAdmin from '../middleware/authAdmin.js';

// create router
const router = express.Router()


//routes 
//  router http method  path function name
// route structure -> varible.httpMethod("path",handler)
router.post("/addUser", authAdmin, createUser)
router.get("/getUser", authAdmin, getUser)
router.get("/singleView/:diplomo", authAdmin, singleView)
router.delete("/delete/:id", authAdmin, deleteUser)
router.put("/update/:id", authAdmin, updateUser)



// export 
export default router;