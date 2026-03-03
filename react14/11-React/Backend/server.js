// const express = require('express')
import express from 'express';
const app = express()
const port = 3000

import cors from 'cors';
import bodyParser from 'body-parser';

app.use(cors())
app.use(bodyParser.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post('/', (req, res) => {
    // console.log(req.form)
    console.log(req.body)
    res.send("hello form data ")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})