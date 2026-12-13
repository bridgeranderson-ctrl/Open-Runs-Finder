import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { sequelize } from "./db.js";
import { Run, User, Rsvp } from "./run.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDist = path.join(__dirname, "../client/dist");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(clientDist));

User.hasMany(Rsvp, { foreignKey: "userId", onDelete: "CASCADE" });
Rsvp.belongsTo(User, { foreignKey: "userId" });

Run.hasMany(Rsvp, { foreignKey: "runId", onDelete: "CASCADE" });
Rsvp.belongsTo(Run, { foreignKey: "runId" });

app.get("/api/users", async (req, res) => {
    try {
        const users = await User.findAll();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post("/api/users", async (req, res) => {
    try {
        const user = await User.create({
            name: req.body.name,
            email: req.body.email,
            passwordHash: "guest-player",
            age: Number(req.body.age),
            skillLevel: req.body.skillLevel,
            location: req.body.location,
        });
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ error: "Could not register player. Email may already be in use." });
    }
});

app.post("/api/login", async (req, res) => {
    try {
        const user = await User.findOne({ where: { email: req.body.email } });
        if (!user) {
            return res.status(404).json({ error: "No player found with that email. Use New Player first." });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/api/runs", async (req, res) => {
    try {
        const runs = await Run.findAll({
            include: [{ model: Rsvp, include: [User] }],
            order: [["gameDate", "ASC"], ["gameTime", "ASC"]],
        });
        res.json(runs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post("/api/runs", async (req, res) => {
    try {
        const run = await Run.create({
            title: req.body.title,
            courtName: req.body.courtName,
            location: req.body.location,
            gameDate: req.body.gameDate,
            gameTime: req.body.gameTime,
            skillLevel: req.body.skillLevel || "Intermediate",
            minAge: req.body.minAge ? Number(req.body.minAge) : null,
            maxPlayers: Number(req.body.maxPlayers) || 10,
        });
        res.status(201).json(run);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.delete("/api/runs/:id", async (req, res) => {
    try {
        const run = await Run.findByPk(req.params.id);
        if (!run) {
            return res.status(404).json({ error: "Run not found" });
        }
        await run.destroy();
        res.json({ message: "Run deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/api/rsvps", async (req, res) => {
    try {
        const rsvps = await Rsvp.findAll({
            include: [User, Run],
        });
        res.json(rsvps);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post("/api/rsvps", async (req, res) => {
    try {
        const existing = await Rsvp.findOne({
            where: { userId: req.body.userId, runId: req.body.runId },
        });
        if (existing) {
            return res.status(400).json({ error: "You already joined this run." });
        }

        const run = await Run.findByPk(req.body.runId);
        const count = await Rsvp.count({ where: { runId: req.body.runId, status: "going" } });
        if (run && count >= run.maxPlayers) {
            return res.status(400).json({ error: "This run is already full." });
        }

        const rsvp = await Rsvp.create({
            userId: req.body.userId,
            runId: req.body.runId,
            status: "going",
        });
        res.status(201).json(rsvp);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.delete("/api/rsvps/:id", async (req, res) => {
    try {
        const rsvp = await Rsvp.findByPk(req.params.id);
        if (!rsvp) {
            return res.status(404).json({ error: "RSVP not found" });
        }
        await rsvp.destroy();
        res.json({ message: "Left run" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
});

sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Open Runs Finder running at http://localhost:${PORT}`);
    });
});

setInterval(() => {}, 1000 * 60 * 60);
