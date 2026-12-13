import { useEffect, useState } from "react";
import "./App.css";
import "./user.css";

function App() {
    const [runs, setRuns] = useState([]);
    const [users, setUsers] = useState([]);
    const [rsvps, setRsvps] = useState([]);
    const [openSection, setOpenSection] = useState(null);

    const [runForm, setRunForm] = useState({
        title: "",
        courtName: "",
        gameDate: "",
        gameTime: "",
        skillLevel: "Intermediate",
        maxPlayers: 10,
    });

    const [userForm, setUserForm] = useState({
        name: "",
        email: "",
        skillLevel: "Intermediate",
    });

    const [rsvpForm, setRsvpForm] = useState({
        userId: "",
        runId: "",
        status: "going",
    });

    async function loadData() {
        const [runsRes, usersRes, rsvpsRes] = await Promise.all([
            fetch("/api/runs"),
            fetch("/api/users"),
            fetch("/api/rsvps"),
        ]);
        setRuns(await runsRes.json());
        setUsers(await usersRes.json());
        setRsvps(await rsvpsRes.json());
    }

    useEffect(() => {
        loadData();
    }, []);

    function toggleSection(section) {
        setOpenSection(prev => (prev === section ? null : section));
    }

    async function handleAddRun(e) {
        e.preventDefault();
        await fetch("/api/runs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(runForm),
        });
        setRunForm({
            title: "",
            courtName: "",
            gameDate: "",
            gameTime: "",
            skillLevel: "Intermediate",
            maxPlayers: 10,
        });
        setOpenSection(null);
        loadData();
    }

    async function handleAddUser(e) {
        e.preventDefault();
        await fetch("/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userForm),
        });
        setUserForm({ name: "", email: "", skillLevel: "Intermediate" });
        setOpenSection(null);
        loadData();
    }

    async function handleAddRsvp(e) {
        e.preventDefault();
        await fetch("/api/rsvps", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(rsvpForm),
        });
        setRsvpForm({ userId: "", runId: "", status: "going" });
        setOpenSection(null);
        loadData();
    }

    return (
        <div>
            <header>
                <h1>Open Runs Finder</h1>
                <p>Find a pickup basketball game near you.</p>
            </header>

            <main>
                <h2 onClick={() => toggleSection("runs")} style={{ cursor: "pointer" }}>
                    Available Runs {openSection === "runs" ? "-" : "+"}
                </h2>

                {openSection === "runs" && (
                    <form onSubmit={handleAddRun} className="usersTable0" style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "flex-end" }}>
                        <label>
                            Title<br />
                            <input
                                value={runForm.title}
                                onChange={e => setRunForm({ ...runForm, title: e.target.value })}
                                required
                            />
                        </label>
                        <label>
                            Court<br />
                            <input
                                value={runForm.courtName}
                                onChange={e => setRunForm({ ...runForm, courtName: e.target.value })}
                                required
                            />
                        </label>
                        <label>
                            Date<br />
                            <input
                                type="date"
                                value={runForm.gameDate}
                                onChange={e => setRunForm({ ...runForm, gameDate: e.target.value })}
                                required
                            />
                        </label>
                        <label>
                            Time<br />
                            <input
                                value={runForm.gameTime}
                                onChange={e => setRunForm({ ...runForm, gameTime: e.target.value })}
                                required
                            />
                        </label>
                        <label>
                            Skill<br />
                            <select
                                value={runForm.skillLevel}
                                onChange={e => setRunForm({ ...runForm, skillLevel: e.target.value })}
                            >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </label>
                        <label>
                            Max Players<br />
                            <input
                                type="number"
                                min="2"
                                max="30"
                                value={runForm.maxPlayers}
                                onChange={e => setRunForm({ ...runForm, maxPlayers: e.target.value })}
                                required
                            />
                        </label>
                        <button type="submit">Add Run</button>
                    </form>
                )}

                <div className="usersTable0">
                    <table className="usersTable1">
                        <thead className="usersTable2">
                            <tr>
                                <th className="usersTable3">ID</th>
                                <th className="usersTable3">Title</th>
                                <th className="usersTable3">Court</th>
                                <th className="usersTable3">Date</th>
                                <th className="usersTable3">Time</th>
                                <th className="usersTable3">Skill</th>
                                <th className="usersTable3">Max Players</th>
                            </tr>
                        </thead>
                        <tbody>
                            {runs.map(run => (
                                <tr key={run.id} className="usersTable5">
                                    <td className="usersTable4">{run.id}</td>
                                    <td className="usersTable4">{run.title}</td>
                                    <td className="usersTable4">{run.courtName}</td>
                                    <td className="usersTable4">{run.gameDate}</td>
                                    <td className="usersTable4">{run.gameTime}</td>
                                    <td className="usersTable4">
                                        <span className="userBadge">{run.skillLevel}</span>
                                    </td>
                                    <td className="usersTable4">{run.maxPlayers}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2 onClick={() => toggleSection("users")} style={{ cursor: "pointer" }}>
                    Players {openSection === "users" ? "-" : "+"}
                </h2>

                {openSection === "users" && (
                    <form onSubmit={handleAddUser} className="usersTable0" style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "flex-end" }}>
                        <label>
                            Name<br />
                            <input
                                value={userForm.name}
                                onChange={e => setUserForm({ ...userForm, name: e.target.value })}
                                required
                            />
                        </label>
                        <label>
                            Email<br />
                            <input
                                type="email"
                                value={userForm.email}
                                onChange={e => setUserForm({ ...userForm, email: e.target.value })}
                                required
                            />
                        </label>
                        <label>
                            Skill Level<br />
                            <select
                                value={userForm.skillLevel}
                                onChange={e => setUserForm({ ...userForm, skillLevel: e.target.value })}
                            >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </label>
                        <button type="submit">Add Player</button>
                    </form>
                )}

                <div className="usersTable0">
                    <table className="usersTable1">
                        <thead className="usersTable2">
                            <tr>
                                <th className="usersTable3">ID</th>
                                <th className="usersTable3">Name</th>
                                <th className="usersTable3">Email</th>
                                <th className="usersTable3">Skill Level</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id} className="usersTable5">
                                    <td className="usersTable4">{user.id}</td>
                                    <td className="usersTable4">{user.name}</td>
                                    <td className="usersTable4">{user.email}</td>
                                    <td className="usersTable4">
                                        <span className="userBadge">{user.skillLevel || "Unrated"}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2 onClick={() => toggleSection("rsvps")} style={{ cursor: "pointer" }}>
                    RSVPs {openSection === "rsvps" ? "-" : "+"}
                </h2>

                {openSection === "rsvps" && (
                    <form onSubmit={handleAddRsvp} className="usersTable0" style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "flex-end" }}>
                        <label>
                            Player<br />
                            <select
                                value={rsvpForm.userId}
                                onChange={e => setRsvpForm({ ...rsvpForm, userId: e.target.value })}
                                required
                            >
                                <option value=""></option>
                                {users.map(user => (
                                    <option key={user.id} value={user.id}>
                                        {user.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Run<br />
                            <select
                                value={rsvpForm.runId}
                                onChange={e => setRsvpForm({ ...rsvpForm, runId: e.target.value })}
                                required
                            >
                                <option value=""></option>
                                {runs.map(run => (
                                    <option key={run.id} value={run.id}>
                                        {run.title}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Status<br />
                            <select
                                value={rsvpForm.status}
                                onChange={e => setRsvpForm({ ...rsvpForm, status: e.target.value })}
                            >
                                <option value="going">going</option>
                                <option value="maybe">maybe</option>
                                <option value="out">out</option>
                            </select>
                        </label>
                        <button type="submit">Add RSVP</button>
                    </form>
                )}

                <div className="usersTable0">
                    <table className="usersTable1">
                        <thead className="usersTable2">
                            <tr>
                                <th className="usersTable3">ID</th>
                                <th className="usersTable3">Player</th>
                                <th className="usersTable3">Run</th>
                                <th className="usersTable3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rsvps.map(rsvp => (
                                <tr key={rsvp.id} className="usersTable5">
                                    <td className="usersTable4">{rsvp.id}</td>
                                    <td className="usersTable4">{rsvp.User ? rsvp.User.name : rsvp.userId}</td>
                                    <td className="usersTable4">{rsvp.Run ? rsvp.Run.title : rsvp.runId}</td>
                                    <td className="usersTable4">
                                        <span className="userBadge">{rsvp.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}

export default App;