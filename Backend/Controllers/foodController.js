import foodModels from "../models/foodModels.js";
import fs from "fs";

// add food
const addFood = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image uploaded" });
    }

    const food = new foodModels({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price, // FIX: You were using req.body.category here
      category: req.body.category,
      image: req.file.filename
    });

    await food.save();
    res.json({ success: true, message: "Food Added" });

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error" });
  }
};


// all food list 
const listFood = async(req,res)=>{
try {
    const foods = await foodModels.find({});
    res.json({success:true,data:foods})
} catch (error) {
    console.log(error);
    res.json({success:false,message:"Error"})
}
}

// remove food items 
const removeFood = async (req,res)=>{
try {
    const food=await foodModels.findById(req.body.id)
    fs.unlink(`uploads/${food.image}`,()=>{})


    await foodModels.findByIdAndDelete(req.body.id)
    res.json({success:true,message:"Food Removed"})
} catch (error) {
    console.log(error)
    res.json({success:false,message:"Error"})
}
}

export { addFood,listFood,removeFood };
