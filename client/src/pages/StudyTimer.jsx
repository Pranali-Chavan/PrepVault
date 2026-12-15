
import { useEffect, useState } from "react";
import {
    Play,
    Pause,
    RotateCcw,
    Timer,
    CheckCircle2,
    Clock,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";

const modes = {
    Focus: 25 * 60,
    "Short Break": 5 * 60,
    "Long Break": 15 * 60,
};

function StudyTimer() {
    const [mode, setMode] = useState("Focus");
    const [seconds, setSeconds] = useState(modes.Focus);
    const [isRunning, setIsRunning] = useState(false);
    const { user } = useAuth();

    const [completedSessions, setCompletedSessions] = useState(() => {
        return Number(localStorage.getItem(`sessions_${user?.id}`)) || 0;
    });

    const [totalStudyMinutes, setTotalStudyMinutes] = useState(() => {
        return Number(localStorage.getItem(`studyMinutes_${user?.id}`)) || 0;
    });

    const [sessionHistory, setSessionHistory] = useState(() => {
        return JSON.parse(
            localStorage.getItem(`sessionHistory_${user?.id}`) || "[]"
        );
    });

    useEffect(() => {
        localStorage.setItem(
            `sessions_${user?.id}`,
            completedSessions
        );

        localStorage.setItem(
            `studyMinutes_${user?.id}`,
            totalStudyMinutes
        );

        localStorage.setItem(
            `sessionHistory_${user?.id}`,
            JSON.stringify(sessionHistory)
        );
    }, [completedSessions, totalStudyMinutes, sessionHistory, user?.id]);

    useEffect(() => {
        if (!isRunning || seconds === 0) return;

        const timer = setTimeout(() => {
            if (seconds === 1) {
                setSeconds(0);
                setIsRunning(false);

                if (mode === "Focus") {
                    setCompletedSessions((count) => count + 1);
                    setTotalStudyMinutes((minutes) => minutes + 25);

                    setSessionHistory((history) => [
                        ...history,
                        {
                            date: new Date().toISOString(),
                            minutes: 25,
                        },
                    ]);
                }
            } else {
                setSeconds(seconds - 1);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [isRunning, seconds, mode]);


    const changeMode = (newMode) => {
        setMode(newMode);
        setSeconds(modes[newMode]);
        setIsRunning(false);
    };

    const resetTimer = () => {
        setIsRunning(false);
        setSeconds(modes[mode]);
    };

    const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
    const remainingSeconds = String(seconds % 60).padStart(2, "0");

    return (
        <div className="app-layout">
            <Sidebar />

            <main className="main-content">
                <Header />

                <section className="tasks-section">
                    <div className="section-heading">
                        <div>
                            <h2>Study Timer</h2>
                            <p>Stay focused and make every study session count.</p>
                        </div>
                    </div>

                    <div className="timer-card">
                        <Timer size={30} />
                        <h3>{mode}</h3>

                        <div className="timer-display">
                            {minutes}:{remainingSeconds}
                        </div>

                        <div className="timer-modes">
                            {Object.keys(modes).map((item) => (
                                <button
                                    key={item}
                                    className={mode === item ? "active" : ""}
                                    onClick={() => changeMode(item)}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        <div className="timer-actions">
                            <button
                                className="primary-btn"
                                onClick={() => setIsRunning(!isRunning)}
                                disabled={seconds === 0}
                            >
                                {isRunning ? <Pause size={18} /> : <Play size={18} />}
                                {isRunning ? "Pause" : "Start"}
                            </button>

                            <button className="clear-filter-btn" onClick={resetTimer}>
                                <RotateCcw size={17} /> Reset
                            </button>
                        </div>
                    </div>

                    <div className="task-overview">
                        <div className="task-overview-card">
                            <CheckCircle2 size={20} />
                            <div>
                                <span>Completed Focus Sessions</span>
                                <strong>{completedSessions}</strong>
                            </div>
                        </div>

                        <div className="task-overview-card">
                            <Clock size={20} />
                            <div>
                                <span>Total Study Time</span>
                                <strong>{totalStudyMinutes} min</strong>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default StudyTimer;
