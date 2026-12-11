
import express from "express";
import cors from "cors";
import { sequelize, Run } from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

await sequelize.sync();

app.get("/api/runs", async (req, res) => {
    res.json(await Run.findAll());
});

app.get("/api/runs/:id", async (req, res) => {
    const run = await Run.findByPk(req.params.id);

    if (!run) {
        return res.status(404).json({ error: "Run not found" });
    }

    res.json(run);
});

app.post("/api/runs", async (req, res) => {
    const run = await Run.create({
        title: req.body.title,
        location: req.body.location,
        date: req.body.date,
        time: req.body.time,
    });

    res.status(201).json(run);
});

app.listen(3000, () => {
    console.log("Open Runs API running at http://localhost:3000");
});
