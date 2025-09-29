import express from "express"
import {conectarDB }from "./db.js"
import rectangulosRouter from "./routes/rectangulos.js"
import { body, param, validationResult } from "express-validator"

const app = express()
const port = 3000

conectarDB()
app.use(express.json())


app.get("/", (req, res) => {
    res.send("Hola mundo!")
})

app.use("/rectangulos", rectangulosRouter)

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto http://localhost:${port}`)
})