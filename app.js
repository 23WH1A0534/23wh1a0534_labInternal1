const mongoose = require('mongoose');
const express = require('express');

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/coursedb1");
console.log("Mongodb connected!!");

const courseSchema = new mongoose.Schema({
    courseId: {type : String, unique: true},
    title: String,
    credits: Number,
    faculty: String
});

const Course = mongoose.model("Course", courseSchema);

app.post("/courses", async(req, res) =>{
    const {courseId, title, credits, faculty} = req.body;

    if(!courseId || !title || !credits || !faculty)
        return res.send("All fields are requied!!");

    const exist = await Course.findOne({courseId});
    if(exist)
        return res.send("Course already exists!!");

    await Course.create({courseId, title, credits, faculty});
    res.send("Course added successfully!!");
});

app.get("/courses", async(req, res) =>{
    const courses = await Course.find();
    res.json(courses);
})


app.listen(3000, () => {
    console.log("Server running on port 3000");
});
