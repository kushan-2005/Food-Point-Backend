import express from  'express'

import { createUser,getUser , singleView , deleteUser , updateUser} from '../controller/userController.js';

const router = express.Router()

router.get("/users", async (req, res) => {
  const users = await User.find();

  res.json({
    success: true,
    users: users
  });
});

router.post("/addUser",createUser)
router.get("/getUser",getUser)
router.get("/singleView/:diplomo",singleView)
router.delete("/delete/:id", deleteUser)
router.put("/update/:id", updateUser)

export default router;