import { useEffect, useState } from "react";
import "./user.css";

const API = "";

function App() {
    const [currentUser, setCurrentUser] = useState(null);
    const [authMode, setAuthMode] = useState("signup");
    const [loginEmail, setLoginEmail] = useState("");
    const [runs, setRuns] = useState([]);
    const [rsvps, setRsvps] = useState([]);
    const [filterMode, setFilterMode] = useState("matched");
    const [error, setError] = useState("");

    const [signupForm, setSignupForm] = useState({
        name: "",
        email: "",
        age: "",
        skillLevel: "Intermediate",
        location: "",
    });

    const [runForm, setRunForm] = useState({
        title: "",
        courtName: "",
        location: "",
        gameDate: "",
        gameTime: "",
        skillLevel: "Intermediate",
        minAge: "",
        maxPlayers: 10,
    });

    async function loadRunsAndRsvps() {
        try {
            const [runsRes, rsvpsRes] = await Promise.all([
                fetch(`${API}/api/runs`),
                fetch(`${API}/api/rsvps`),
            ]);
            const [runsData, rsvpsData] = await Promise.all([
                runsRes.json(),
                rsvpsRes.json(),
            ]);
            setRuns(runsData);
            setRsvps(rsvpsData);
        } catch (err) {
            setError("Cannot reach server at localhost:3000. Make sure node server.js is running.");
        }
    }

    useEffect(() => {
        if (currentUser) {
            loadRunsAndRsvps();
        }
    }, [currentUser]);

    async function handleSignup(e) {
        e.preventDefault();
        setError("");
        try {
            const res = await fetch(`${API}/api/users`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(signupForm),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || "Could not create account.");
                return;
            }
            setCurrentUser(data);
            setRunForm(prev => ({
                ...prev,
                location: data.location || "",
                skillLevel: data.skillLevel || "Intermediate",
            }));
        } catch (err) {
            setError("Request failed: " + (err?.message || "Unknown error"));
        }
    }

    async function handleLogin(e) {
        e.preventDefault();
        setError("");
        try {
            const res = await fetch(`${API}/api/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: loginEmail }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || "Login failed.");
                return;
            }
            setCurrentUser(data);
            setRunForm(prev => ({
                ...prev,
                location: data.location || "",
                skillLevel: data.skillLevel || "Intermediate",
            }));
        } catch (err) {
            setError("Request failed: " + (err?.message || "Unknown error"));
        }
    }

    async function handleAddRun(e) {
        e.preventDefault();
        setError("");
        try {
            const res = await fetch(`${API}/api/runs`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(runForm),
            });
            if (!res.ok) {
                const data = await res.json();
                setError(data.error || "Could not create run.");
                return;
            }
            setRunForm({
                title: "",
                courtName: "",
                location: currentUser.location || "",
                gameDate: "",
                gameTime: "",
                skillLevel: currentUser.skillLevel || "Intermediate",
                minAge: "",
                maxPlayers: 10,
            });
            loadRunsAndRsvps();
        } catch (err) {
            setError("Cannot connect to backend.");
        }
    }

    async function handleDeleteRun(runId) {
        setError("");
        await fetch(`${API}/api/runs/${runId}`, { method: "DELETE" });
        loadRunsAndRsvps();
    }

    async function handleJoinRun(runId) {
        setError("");
        const res = await fetch(`${API}/api/rsvps`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId: currentUser.id,
                runId,
                status: "going",
            }),
        });
        if (!res.ok) {
            const data = await res.json();
            setError(data.error || "Could not join run.");
            return;
        }
        loadRunsAndRsvps();
    }

    async function handleLeaveRun(rsvpId) {
        setError("");
        await fetch(`${API}/api/rsvps/${rsvpId}`, { method: "DELETE" });
        loadRunsAndRsvps();
    }

    function handleLogout() {
        setCurrentUser(null);
        setLoginEmail("");
        setError("");
    }

    if (!currentUser) {
        return (
            <div>
                <header>
                    <h1>Open Runs Finder</h1>
                    <p>Find a pickup basketball game near you.</p>
                </header>

                <main className="authWrapper">
                    <div className="authTabs">
                        <button
                            type="button"
                            className={authMode === "signup" ? "" : "secondaryBtn"}
                            onClick={() => { setAuthMode("signup"); setError(""); }}
                        >
                            New Player
                        </button>
                        <button
                            type="button"
                            className={authMode === "login" ? "" : "secondaryBtn"}
                            onClick={() => { setAuthMode("login"); setError(""); }}
                        >
                            Returning Player
                        </button>
                    </div>

                    {error && <div className="errorBox">{error}</div>}

                    {authMode === "signup" ? (
                        <form onSubmit={handleSignup} className="usersTable0 authForm">
                            <label>
                                Name
                                <input
                                    value={signupForm.name}
                                    onChange={e => setSignupForm({ ...signupForm, name: e.target.value })}
                                    required
                                />
                            </label>
                            <label>
                                Email
                                <input
                                    type="email"
                                    value={signupForm.email}
                                    onChange={e => setSignupForm({ ...signupForm, email: e.target.value })}
                                    required
                                />
                            </label>
                            <label>
                                Age
                                <input
                                    type="number"
                                    min="10"
                                    max="99"
                                    value={signupForm.age}
                                    onChange={e => setSignupForm({ ...signupForm, age: e.target.value })}
                                    required
                                />
                            </label>
                            <label>
                                Skill Level
                                <select
                                    value={signupForm.skillLevel}
                                    onChange={e => setSignupForm({ ...signupForm, skillLevel: e.target.value })}
                                >
                                    <option value="Beginner">Beginner</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Advanced">Advanced</option>
                                </select>
                            </label>
                            <label>
                                Location
                                <input
                                    value={signupForm.location}
                                    onChange={e => setSignupForm({ ...signupForm, location: e.target.value })}
                                    required
                                />
                            </label>
                            <button type="submit">Find Runs</button>
                        </form>
                    ) : (
                        <form onSubmit={handleLogin} className="usersTable0 authForm">
                            <label>
                                Email
                                <input
                                    type="email"
                                    value={loginEmail}
                                    onChange={e => setLoginEmail(e.target.value)}
                                    required
                                />
                            </label>
                            <button type="submit">Log In</button>
                        </form>
                    )}
                </main>
            </div>
        );
    }

    const visibleRuns = runs.filter(run => {
        if (filterMode === "all") return true;
        const skillMatch = !run.skillLevel || run.skillLevel === currentUser.skillLevel;
        const locationMatch =
            !currentUser.location ||
            !run.location ||
            run.location.toLowerCase().includes(currentUser.location.trim().toLowerCase()) ||
            currentUser.location.trim().toLowerCase().includes(run.location.toLowerCase());
        const ageMatch = !run.minAge || !currentUser.age || Number(currentUser.age) >= Number(run.minAge);
        return skillMatch && locationMatch && ageMatch;
    });

    return (
        <div>
            <header>
                <h1>Open Runs Finder</h1>
                <p>Find a pickup basketball game near you.</p>
            </header>

            <main>
                <div className="playerBar">
                    <div className="playerDetails">
                        <span>{currentUser.name}</span>
                        <span className="userBadge">{currentUser.skillLevel}</span>
                        <span>Age {currentUser.age}</span>
                        <span>{currentUser.location}</span>
                    </div>
                    <button type="button" className="secondaryBtn" onClick={handleLogout}>
                        Log Out
                    </button>
                </div>

                {error && <div className="errorBox">{error}</div>}

                <div className="sectionHeader">
                    <h2>Create a Pickup Run</h2>
                </div>

                <form onSubmit={handleAddRun} className="usersTable0 formRow">
                    <label>
                        Title
                        <input
                            value={runForm.title}
                            onChange={e => setRunForm({ ...runForm, title: e.target.value })}
                            required
                        />
                    </label>
                    <label>
                        Court
                        <input
                            value={runForm.courtName}
                            onChange={e => setRunForm({ ...runForm, courtName: e.target.value })}
                            required
                        />
                    </label>
                    <label>
                        Location
                        <input
                            value={runForm.location}
                            onChange={e => setRunForm({ ...runForm, location: e.target.value })}
                            required
                        />
                    </label>
                    <label>
                        Date
                        <input
                            type="date"
                            value={runForm.gameDate}
                            onChange={e => setRunForm({ ...runForm, gameDate: e.target.value })}
                            required
                        />
                    </label>
                    <label>
                        Time
                        <input
                            value={runForm.gameTime}
                            onChange={e => setRunForm({ ...runForm, gameTime: e.target.value })}
                            required
                        />
                    </label>
                    <label>
                        Skill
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
                        Min Age
                        <input
                            type="number"
                            min="10"
                            max="99"
                            value={runForm.minAge}
                            onChange={e => setRunForm({ ...runForm, minAge: e.target.value })}
                        />
                    </label>
                    <label>
                        Max Players
                        <input
                            type="number"
                            min="2"
                            max="30"
                            value={runForm.maxPlayers}
                            onChange={e => setRunForm({ ...runForm, maxPlayers: e.target.value })}
                            required
                        />
                    </label>
                    <button type="submit"><strong>Post Run</strong></button>
                </form>

                <div className="sectionHeader">
                    <h2>{filterMode === "matched" ? "Runs Matched For You" : "All Available Runs"}</h2>
                    <div className="headerActions">
                        <button
                            type="button"
                            className={filterMode === "matched" ? "" : "secondaryBtn"}
                            onClick={() => setFilterMode("matched")}
                        >
                            <strong>Matched For Me</strong>
                        </button>
                       <button
    type="button"
    className={filterMode === "all" ? "" : "secondaryBtn"}
    onClick={() => setFilterMode("all")}
>
    <strong>All Runs</strong>
</button>
                    </div>
                </div>

                <div className="usersTable0">
                    {visibleRuns.length === 0 ? (
                        <div className="emptyState">
                            {filterMode === "matched"
                                ? "No runs match your profile right now. Use Create a Pickup Run above to post one or switch to All Runs."
                                : "No runs posted yet. Use Create a Pickup Run above to start one."}
                        </div>
                    ) : (
                        <table className="usersTable1">
                            <thead className="usersTable2">
                                <tr>
                                    <th className="usersTable3">Run</th>
                                    <th className="usersTable3">Court</th>
                                    <th className="usersTable3">Location</th>
                                    <th className="usersTable3">When</th>
                                    <th className="usersTable3">Skill</th>
                                    <th className="usersTable3">Spots</th>
                                    <th className="usersTable3">Players</th>
                                    <th className="usersTable3">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {visibleRuns.map(run => {
                                    const runRsvps = rsvps.filter(r => r.runId === run.id && r.status === "going");
                                    const myRsvp = runRsvps.find(r => r.userId === currentUser.id);
                                    const isFull = runRsvps.length >= run.maxPlayers;

                                    return (
                                        <tr key={run.id} className="usersTable5">
                                            <td className="usersTable4"><span>{run.title}</span></td>
                                            <td className="usersTable4">{run.courtName}</td>
                                            <td className="usersTable4">{run.location}</td>
                                            <td className="usersTable4">{run.gameDate} at {run.gameTime}</td>
                                            <td className="usersTable4">
                                                <span className="userBadge">{run.skillLevel}</span>
                                            </td>
                                            <td className="usersTable4">{runRsvps.length} / {run.maxPlayers}</td>
                                            <td className="usersTable4">
                                                {runRsvps.length > 0
                                                    ? runRsvps.map(r => (r.User ? r.User.name : "")).filter(Boolean).join(", ")
                                                    : "None yet"}
                                            </td>
                                            <td className="usersTable4" style={{ display: "flex", gap: "6px" }}>
                                                {myRsvp ? (
                                                    <button
                                                        type="button"
                                                        className="secondaryBtn"
                                                        onClick={() => handleLeaveRun(myRsvp.id)}
                                                    >
                                                        Leave
                                                    </button>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        disabled={isFull}
                                                        onClick={() => handleJoinRun(run.id)}
                                                    >
                                                        {isFull ? "Full" : "Join"}
                                                    </button>
                                                )}
                                                <button
                                                    type="button"
                                                    className="dangerBtn"
                                                    onClick={() => handleDeleteRun(run.id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;