import express from 'express'

const router =express.Router()
import Addmission from "../models/addmission_model.js"


//  Routes
// router. get('/',async(req,res)=>{
//     const registers= await Register.find()
//     res.render('home',{registers})
//     // res.json(contacts)
// })
router.get('/',async(req,res)=>{
    const addmissions=await Addmission.find()
    res.render('home',{addmissions})
    //  res.json()
})
router. get('/show-addmission/:id',async(req,res)=>{
     const addmission= await Addmission.findById(req.params.id)
    //  const contacts= await Contact.findOne({_id:req.params.id}) 
    //  res.json(contacts)
      res.render('show-addmission',{addmission})
    });
//  router . get('/add-register',(req,res)=>{res.render('add-register')});
    //  router . get('/add-addmission',(req,res)=>{res.render('add-addmission')});
    router.get ('/add_addmission',(req,res)=>{res.render('add_addmission')});

     router. post('/add-addmission',async(req,res)=>{
         await Addmission.create(req.body)
        //  const addmission=await Addmission.insertOne({
        //      first_name:req.body.first_name,
        //     last_name:req.body.last_name,
        //      Age:req.body.Age,
        //      student_class:req.body.student_class,
        //      Address:req.body.Address,
        //       Mobile:req.body.Mobile
        //  })
        res.redirect("/")
        // res.send(req.body)
    });
 router. get('/update-addmission/:id',async(req,res)=>{
    const addmission=await Addmission.findById(req.params.id)

    res.render('update-addmission',{addmission})
})

router. post('/update-addmission/:id',async(req,res)=>{
    // const {first_name,last_name,email,phone,address}=req.body
    const {first_name,last_name,Age,student_class,Address,Mobile}=req.body
    await Addmission.findByIdAndUpdate(req.params.id,{first_name,last_name,Age,student_class,Address,Mobile})
    // await contact.findByIdAndUpdate(req.params.id,req.body)

    res.redirect("/")
    // res.send(req.body)
});
router. get('/delete-addmission/:id',async(req,res)=>{
    await Addmission.findByIdAndDelete(req.params.id)
    res.redirect("/")
});

export default router