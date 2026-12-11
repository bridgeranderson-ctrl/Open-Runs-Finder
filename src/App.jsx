
import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [runs, setRuns] = useState([]);

    async function loadRuns() {
        const response = await fetch("/api/runs");
        setRuns(await response.json());
    }

    useEffect(() => {
        loadRuns();
    }, []);

    return (
        <div>
            <header>
                <h1>Open Runs Finder</h1>
                <p>Find a pickup basketball game near you.</p>
            </header>

            <main>
                <h2>Available Runs</h2>

                {runs.map(run => (
                    <div key={run.id}>
                        <h3>{run.title}</h3>
                        <p>{run.location}</p>
                        <p>{run.date}</p>
                        <p>{run.time}</p>
                    </div>
                ))}
            </main>
        </div>
    );
}

export default App;
