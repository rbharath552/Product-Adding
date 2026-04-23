
import addingModle from "../models/addingModel.js";

export const addProduct = async(req, res) => {
  try {
   

     const { productname,productcat,productprice } = req.body;
    const add = await addingModle.create({ productname, productcat, productprice });
    res.status(201).json({ message: "Created Successfully", add });
  } 
  
  catch (err) {
    console.log("Error", err);
  }
}

  export const getProduct = async (req, res) => {
  try {
    const getting = await addingModle.find();
    res.status(200).json({ message: "successfully fetched", getting });
  } 
  catch (err) {
    console.log("Error", err);
    res.status(500).json({ message: "Error", err });
  }

  
}