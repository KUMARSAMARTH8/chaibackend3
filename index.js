//Express is a web framework
require('dotenv').config();
const express = require('express') //requiring express
const app = express()
const port = 4000 //computer has many virtual ports from which many are free,can be used

app.get('/twitter', (req, res) => {
  res.send('hiteshdotcom')
})
//app will listen at /(home route) , if any request comes there we will callback and will send Hello world in response
app.get('/', (req, res) => {
  res.send('Hello World')
})

app.get('/login', (req, res) => {
res.send('<h1>please login at chai aur code</h1>')
})

app.get('/youtube', (req, res) => {
  res.send('<h2>Chai aur code</h2>')
})

//listen method is also variable which is in port
//TO enable dotnet process.env is used
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
})