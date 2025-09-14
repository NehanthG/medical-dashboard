import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
    dodctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"Hospitals",
        required: true
    },
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
    dodctorId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Doctors",
        required: true
    },
    reason:{
        type:String
    },
    date: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: true
    }
},
{
    timestamps: true
})

const Appointment = mongoose.model("Appointment", appointmentSchema)
export default Appointment