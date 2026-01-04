import express from "express";
import { test,updateUser,deleteUser,getUser,getUserListings} from "../controllers/user_controller.js";
import { verifyToken } from "../helpers/verifyUser.js";

const router = express.Router();


router.get("/test", test  );

router.get("/:id", verifyToken, getUser);

router.post("/update/:id", verifyToken, updateUser);
router.delete("/delete/:id", verifyToken, deleteUser);
router.get("/listings/:id", verifyToken, getUserListings);



export default router;