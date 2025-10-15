const express = require('express');
const jwt = require('jsonwebtoken');
const mysql = require('mysql');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'nodemysql'
})
db.connect(err => {
    if (err) {
        throw err;
    }
    console.log("MySQL connection done!!")
})

//create database
app.get('/createdb', (req, res) => {
    let sql = "CREATE DATABASE nodemysql";
    db.query(sql, err => {
        if (err) {
            throw err;
        } else {
            res.send("Database created!");
        }
    })
})
//create table
app.get('/createtable', (req, res) => {
    let sql = "Create table employee (id int AUTO_INCREMENT, name VARCHAR(255), designation VARCHAR(255), PRIMARY KEY(id))";
    db.query(sql, err => {
        if (err) {
            throw err;
        } else {
            res.send("Table created!");
        }
    })
})
//insert data
app.get('/insertEmployee', (req, res) => {
    let dataArr = [{ name: 'Amrita', designation: 'Senior Technical Lead' }, { name: 'Raj', designation: 'Quatity Assurance Specialist' }];
    let sql = 'Insert into employee set ?';
    db.query(sql, dataArr, err => {
        if (err) {
            throw err;
        } else {
            res.send('Employee added!')
        }

    })
})
//get data
app.get('/getData', (req, res) => {
    let sql = 'Select * from employee';
    db.query(sql, (err, results) => {
        if (err) {
            throw err;
        } else {
            console.log(results);
            res.send('employee details fetched!')
        }
    })
})
//update employee
app.get('/updateEmployee/:id', (req, res) => {
    let newName = 'Updated name';
    let sql = `Update employee set name='${newName}' WHERE id= ${req.params.id}`;
    db.query(sql, (err, result) => {
        if (err) {
            throw err;
        } else {
            res.send('Emplyee name updated!')
        }
    })
})
//delete employee
app.get('/deleteemployee/:id', (req, res) => {
    let sql = `DELETE FROM EMPLOYEE WHERE id=${req.params.id}`;
    db.query(sql, (err, result) => {
        if (err) {
            throw err;
        } else {
            res.send('Emplyee deleted!')
        }
    })
})
app.get('/api', (req, res) => {
    res.json({ msg: 'Hey there! Welcome to the API service!' })
})
//____________________________________________________________________________
//JWT token based authentication
// app.post('/api/posts', verifyToken, (req, res) => {
//     jwt.verify(req.token, 'secretkey', (err, authData) => {
//         if (err) {
//             res.sendStatus(403)//forbidden
//         } else {
//             res.json({ mgs: 'Posts created...', authData })
//         }

//     })

// })
// app.post('/api/login', (req, res) => {
//     const user = {
//         id: 1,
//         name: 'Amrita',
//         email: 'amrita@gmail.com'
//     }
//     jwt.sign({ user: user }, 'secretkey', (err, token) => {
//         res.json({ token: token });
//     })

// })

function verifyToken(req, res, next) {
    const bearerHeader = req.headers["authorization"];
    if (typeof bearerHeader !== "undefined") {
        console.log(bearerHeader);
        const bearerToken = bearerHeader.split(" ")[1];
        req.token = bearerToken;
        next();
    } else {
        res.sendStatus(403); //forbidden
    }

}
app.listen(port, () => { console.log(`Server listening at port ${port}`) });