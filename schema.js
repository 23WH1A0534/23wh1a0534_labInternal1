const mongoose = require('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/coursedb");
console.log("Mongodb connected!!");

const courseSchema = new mongoose.Schema({
    courseId: {type : String, unique: true},
    title: String,
    credits: Number,
    facult: String
});

const Course = mongoose.model("Course", courseSchema);
