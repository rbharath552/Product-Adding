import express from "express";

import { addProduct } from "../controllers/authController.js";
import { getProduct } from "../controllers/authController.js";

const route = express.Router();

route.post("/addProduct", addProduct);
route.get("/getProduct", getProduct);

export default route;

// http://localhost:5000/api/auth/addProduct
// http://localhost:5000/api/auth/getProduct