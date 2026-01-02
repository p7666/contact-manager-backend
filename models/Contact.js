import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    name : {
        type: String ,
        required : [true , "Name is required"],
        trim :true
    },
    email : {
        type : String ,
        lowercase : true,
        trim:true,
        match : [/^\S+@\S+\.\S+$/,"Please enter a valid email address"]
    },
    phone : {
        type : String ,
        required : [true, "Phone number is required"],
        trim : true
    },
    message : {
        type :String ,
        trim :true
    }
},
{
    timestamps : true
}

);

export default mongoose.model("Contact",contactSchema);