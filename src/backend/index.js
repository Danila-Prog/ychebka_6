import express from 'express'
import cors from 'cors'
import { db } from './db.js'

const app = express()

app.use(cors({
    origin: "*"
})) 

app.use(express.json())

app.get("/auth", (req, res) => {
    const { login, password } = req.query

    db.query("SELECT * FROM user WHERE login = ? AND password = ?", [login, password], (err, result) => {
        if (err) {
            res.status(404).json({ message: "Пользователь не найден" })
            return
        }

        if(!result.length){
            res.status(404).json({ message: "Пользователь не найден" })
            return
        }

        res.status(201).json(result)
    })
})
app.get('/users', (req, res) => {
    db.query("SELECT * FROM user", (err, result) => {
        res.status(201).json(result)
    })
})

app.get('/tovar', (req, res) => {
    db.query("SELECT * FROM tovar", (err, result) => {
        res.status(201).json(result)
    })
})
app.post('/tovar', (req, res) => {
    const {} = req.body
    db.query("SELECT * FROM tovar", (err, result) => {
        res.status(201).json(result)
    })
})

app.put('/tovar', (req, res) => {
    const {} = req.body
    db.query("SELECT * FROM tovar", (err, result) => {
        res.status(201).json(result)
    })
})
app.listen(8080, () => console.log("start server"))