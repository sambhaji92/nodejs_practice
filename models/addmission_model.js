import mongoose from "mongoose";

const addmissionSchema=mongoose.Schema({

    first_name:{
    type:String,
    require:true,

},
last_name:{
    type:String,
    require:true,
},
Age:{
    type:String,
    require:true,
},
student_class:{
    type:String,
    require:true,
},
Address:{
    type:String,
    require:true,
},
Mobile:{
    type:String,
    require:true,
}

})
const addmission=mongoose.model("Addmission",addmissionSchema)
export default addmission

