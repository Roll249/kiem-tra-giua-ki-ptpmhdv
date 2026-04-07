const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
    { id: 1, name: "Nguyen Van A", email: "nva@gmail.com", age: 20 },
    { id: 2, name: "Tran Thi B", email: "ttb@gmail.com", age: 21 },
    { id: 3, name: "Le Van C", email: "lvc@gmail.com", age: 22 }
];

let nextId = 4;

app.get('/students', (req, res) => {
    res.json(students);
});

app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    
    if (!student) {
        return res.status(404).json({ message: "Sinh viên không tồn tại" });
    }
    
    res.json(student);
});

app.post('/students', (req, res) => {
    const { name, email, age } = req.body;
    
    if (!name || !email || !age) {
        return res.status(400).json({ message: "Vui lòng cung cấp đầy đủ: name, email, age" });
    }
    
    const newStudent = {
        id: nextId++,
        name,
        email,
        age: parseInt(age)
    };
    
    students.push(newStudent);
    res.status(201).json(newStudent);
});

app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === id);
    
    if (studentIndex === -1) {
        return res.status(404).json({ message: "Sinh viên không tồn tại" });
    }
    
    const { name, email, age } = req.body;
    
    if (name) students[studentIndex].name = name;
    if (email) students[studentIndex].email = email;
    if (age) students[studentIndex].age = parseInt(age);
    
    res.json(students[studentIndex]);
});

app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === id);
    
    if (studentIndex === -1) {
        return res.status(404).json({ message: "Sinh viên không tồn tại" });
    }
    
    const deletedStudent = students.splice(studentIndex, 1)[0];
    res.json({ message: "Xóa thành công", student: deletedStudent });
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
