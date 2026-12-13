import { useEffect, useState } from "react";
import "./App.css";
import "./user.css";

function App() {
    const [runs, setRuns] = useState([]);
    const [users, setUsers] = useState([]);
    const [rsvps, setRsvps] = useState([]);

    useEffect(() => {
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
        loadData();
    }, []);

    return (
        <div>
            <header>
                <h1>Open Runs Finder</h1>
                <p>Find a pickup basketball game near you.</p>
            </header>

            <main>
                <h2>Available Runs</h2>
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

                <h2>Players</h2>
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

                <h2>RSVPs</h2>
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