const express = require('express')
const cors = require('cors')
const api = require('./api')


const app = express()

app.use(cors())

app.use(express.json())
app.use('/employee-api',api)
// app.get('/employee-api',(req,res)=>{
//     res.json({message:'Backend for employee-portal working!'})
// })

const PORT = process.env.PORT || 5000
app.listen(PORT,() =>{
    console.log(`Server running on port ${PORT}`)
})