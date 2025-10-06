import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true
    },
    grade : {
        type : String,
        required : true
    }
})

export const studentModel = mongoose.model('Students',StudentSchema)