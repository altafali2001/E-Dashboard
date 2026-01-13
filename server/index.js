const express = require('express')
const app = express()

app.use(express.json());

app.get('/', (req, res)=>{
    res.send('welcome to E-Dashboard')
})

app.listen(3000, ()=>{
    console.log("server is running port on 3000")
})