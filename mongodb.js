const express = require('express');
const mongoose = require('mongoose');
const app = express();

// middleware to parse JSON
app.use(express.json());

// ✅ corrected variable declaration and syntax
const connectDb = 'mongodb+srv://bhavya:bhavya@cluster0.nxaudfj.mongodb.net/';

mongoose.connect(connectDb)
.then(() => {   // ✅ fixed arrow function syntax
    console.log('Connected to MongoDB 😎😎😎😎😎😎😎😎😎');
})
.catch((err) => {
    console.log(err);
});

app.get('/', (req, res) => {
    res.send("get route");
    console.log("get route");
});

// ✅ create student data
// mongoose : schema & model

// ✅ need to get Schema from mongoose
const { Schema } = mongoose;

// ✅ Schema data types must start with capital letters
const studentSchema = new Schema({
    stuName: String,
    USN: String,
    email: String,
    isRegistered: Boolean,
    contact: Number
});

// ✅ fixed declaration syntax
const studentModel = mongoose.model('student', studentSchema);

// CRUD GET, POST, DELETE
// POST METHOD:
app.post('/student', async function (req, res) {
    try {
        let data = req.body;
        let { stuName, USN, email, isRegistered, contact } = data;

        // ✅ field names must match schema
        let mydata = await studentModel.create({
            stuName, USN, email, isRegistered, contact
        });

        return res.status(201).json({ mydata, msg: "student" });
    } catch (error) {
        return res.status(500).json({ msg: "Error creating student", error });
    }
});

app.listen(4000, () => {
    console.log('Server is running on port 4000');
});
