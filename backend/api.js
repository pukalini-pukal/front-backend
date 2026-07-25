const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();
const EmployeeModel = require('./employee');

// Connecting to database
const query = 'mongodb://localhost:27017/University'


mongoose.connect(query)
 .then(()=>{
    console.log("Database connected successfully!");
 })
 .catch((error)=>{
    console.log("Error connected to the database:" +error);
 });


router.post('/save',async(req,res) =>{
try{
   const newEmployee =new EmployeeModel({

      firstName:"Sam",
      lastName:"Jeya",
      email:"sam@gmail.com",
     phoneNumber:"755079834"
     
   });

   const data =await newEmployee.save();
   res.status(201).json({data:data,message:"Employee Data inserted sucessfully"});

}catch(error){
   console.error("Error saving employee:",error);
   res.status(500).send("Internal Server Error");
}

});

router.post('/save1',async(req,res)=>{
   try{
      const newEmployee = new EmployeeModel();
      newEmployee.firstName= req.body.firstName;
      newEmployee.lastName=req.body.lastName;
      newEmployee.email =req.body.email;
      newEmployee.phoneNumber=req.body.phoneNumber

      const data =await newEmployee.save();
      res.status(201).send("Employee Data inserted sucessfulluy");


   }catch(error){
      console.error("Error saving employee:",error);
      res.status(500).send("Internal Server Error");

   }
});

router.get('/findall',async(req,res)=>{
   try{
      const allEmployees = await EmployeeModel.find({});
      res.status(200).json(allEmployees);
   }catch(error){
      console.error("Error retring all employees:",error);
      res.status(500).send("Internal Server Error");
   }
});

router.get('/findfirst',async(req,res)=>{
   try{
      const firstEmployee = await EmployeeModel.findOne({});

      if (!firstEmployee){
         return res.status(404).json({message:"No employees found"});
      }
      res.status(200).json(firstEmployee);
   }catch(error){
      console.error("Error retrieving first employee:",error);
      res.status(500).send("Internal Server Error");
   }
});


router.delete('/delete/:firstName',async(req,res)=>{
   try{
      const targetId = req.params.firstName;
      
      const result = await EmployeeModel.deleteOne({firstName: targetId});

      if(result.deletedCount ===0){
         return res.status(404).json({message:"Employee not found to delete"})
      }
      res.status(200).json({message:"Employee sucessfully deleted"});

   }catch(error){
      console.error("Error deleting employee:",error);
      res.status(500).send("Internal Server Error");
   }
});

router.delete('/delete',async (req,res)=>{
   try{
      const empId = req.body._id;
      if(!empId){
         return res.status(400).json({message:"Missing required field:_id"});

      }
      const deletedEmployee =await EmployeeModel.findByIdAndDeleted(empId);
      if(!deletedEmployee){
         return res.status(404).json({message:"Employee not found with that _id"});

      }
      res.status(200).json({
         message:"Employee successfully deleted",
         deletedData: deletedEmployee});
      
      }catch(error){
         console.error("Error deleting employee:",error);
         res.status(500).send("Internal Server Error");
      }
});


module.exports = router;

