import express from "express";
import cors from "cors";
import { sequelize } from "./db.js";
import { User } from "./user.js";
import { Run } from "./run.js";
import { Rsvp } from "./rsvp.js";

User.hasMany(Rsvp, { foreignKey: "userId" });
Rsvp.belongsTo(User, { foreignKey: "userId" });

Run.hasMany(Rsvp, { foreignKey: "runId" });
Rsvp.belongsTo(Run, { foreignKey: "runId" });

const app = express();

app.use(cors());
app.use(express.json());

await sequelize.sync({ alter: true });

app.get("/api/users", async (req, res) => {
    const users = await User.findAll({
        attributes: ["id", "name", "email", "skillLevel"],
    });
    res.json(users);
});

app.post("/api/users", async (req, res) => {
    const user = await User.create({
        name: req.body.name,
        email: req.body.email,
        passwordHash: req.body.password || "temp123",
        skillLevel: req.body.skillLevel,
    });

    res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        skillLevel: user.skillLevel,
    });
});

app.get("/api/runs", async (req, res) => {
    res.json(await Run.findAll());
});

app.post("/api/runs", async (req, res) => {
    const run = await Run.create({
        title: req.body.title,
        courtName: req.body.courtName,
        gameDate: req.body.gameDate,
        gameTime: req.body.gameTime,
        skillLevel: req.body.skillLevel,
        maxPlayers: Number(req.body.maxPlayers),
    });

    res.status(201).json(run);
});

app.get("/api/rsvps", async (req, res) => {
    const rsvps = await Rsvp.findAll({
        include: [
            { model: User, attributes: ["id", "name"] },
            { model: Run, attributes: ["id", "title"] },
        ],
    });
    res.json(rsvps);
});

app.post("/api/rsvps", async (req, res) => {
    const rsvp = await Rsvp.create({
        userId: Number(req.body.userId),
        runId: Number(req.body.runId),
        status: req.body.status || "going",
    });

    res.status(201).json(rsvp);
});

app.listen(3000, () => {
    console.log("Open Runs API running at http://localhost:3000");
});