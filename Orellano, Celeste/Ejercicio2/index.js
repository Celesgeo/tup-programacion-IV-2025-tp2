import express from "express";
import { conectarDB } from "./db.js";
import tareasRouter from "./routes/tareas.js";

const app = express();
const port = 3000;

conectarDB();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API de Tareas funcionando!");
});

app.use("/tareas", tareasRouter);   

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
