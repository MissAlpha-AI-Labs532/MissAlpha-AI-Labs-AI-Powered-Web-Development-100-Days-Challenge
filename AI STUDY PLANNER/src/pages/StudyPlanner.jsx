
import { useState } from "react";
import "../styles/StudyPlanner.css";

function StudyPlanner() {
  const [sessions, setSessions] = useState([
    {
      id: 1,
      subject: "React JS",
      topic: "React Hooks",
      date: "2026-11-15",
      startTime: "09:00",
      endTime: "10:30",
      goal: "Understand useState and useEffect",
      completed: false,
    },
    {
      id: 2,
      subject: "JavaScript",
      topic: "Array Methods",
      date: "2026-11-15",
      startTime: "11:00",
      endTime: "12:00",
      goal: "Practice map, filter and reduce",
      completed: false,
    },
  ]);

  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [goal, setGoal] = useState("");

  const addSession = (e) => {
    e.preventDefault();

    if (!subject || !topic || !date || !startTime || !endTime || !goal) {
      alert("Please fill all fields!");
      return;
    }

    if (endTime <= startTime) {
      alert("End time must be after start time!");
      return;
    }

    const newSession = {
      id: Date.now(),
      subject,
      topic,
      date,
      startTime,
      endTime,
      goal,
      completed: false,
    };

    setSessions([...sessions, newSession]);

    setSubject("");
    setTopic("");
    setDate("");
    setStartTime("");
    setEndTime("");
    setGoal("");
  };

  const toggleComplete = (id) => {
    setSessions(
      sessions.map((session) =>
        session.id === id
          ? { ...session, completed: !session.completed }
          : session
      )
    );
  };

  const deleteSession = (id) => {
    setSessions(sessions.filter((session) => session.id !== id));
  };

  const completedSessions = sessions.filter(
    (session) => session.completed
  ).length;

  const pendingSessions = sessions.length - completedSessions;

  const totalMinutes = sessions.reduce((total, session) => {
    const [startHour, startMinute] = session.startTime.split(":").map(Number);
    const [endHour, endMinute] = session.endTime.split(":").map(Number);

    return total + (
      (endHour * 60 + endMinute) -
      (startHour * 60 + startMinute)
    );
  }, 0);

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
  };

  return (
    <div className="study-planner">

      {/* Header */}
      <div className="planner-header">
        <div>
          <h1>Smart Study Planner</h1>
          <p>Plan your study sessions and achieve your daily goals.</p>
        </div>

        <div className="planner-date">
          <span>Today's Planning</span>
          <h3>{new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}</h3>
        </div>
      </div>

      {/* Statistics */}
      <div className="planner-stats">

        <div className="planner-stat-card">
          <div className="stat-icon blue">📚</div>
          <h2>{sessions.length}</h2>
          <p>Total Sessions</p>
        </div>

        <div className="planner-stat-card">
          <div className="stat-icon green">✓</div>
          <h2>{completedSessions}</h2>
          <p>Completed Sessions</p>
        </div>

        <div className="planner-stat-card">
          <div className="stat-icon orange">⏳</div>
          <h2>{pendingSessions}</h2>
          <p>Pending Sessions</p>
        </div>

        <div className="planner-stat-card">
          <div className="stat-icon purple">⏰</div>
          <h2>{formatDuration(totalMinutes)}</h2>
          <p>Planned Study Time</p>
        </div>

      </div>

      {/* Main Content */}
      <div className="planner-content">

        {/* Add Session Form */}
        <div className="session-form-card">

          <h2>+ Create Study Session</h2>
          <p className="form-description">
            Add a new session to your study schedule.
          </p>

          <form onSubmit={addSession}>

            <label>Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="">Select Subject</option>
              <option value="React JS">React JS</option>
              <option value="JavaScript">JavaScript</option>
              <option value="HTML & CSS">HTML & CSS</option>
              <option value="Database">Database</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
              <option value="Data Structures">Data Structures</option>
              <option value="Other">Other</option>
            </select>

            <label>Study Topic</label>
            <input
              type="text"
              placeholder="e.g. React Hooks"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />

            <label>Study Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <div className="time-inputs">
              <div>
                <label>Start Time</label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </div>

              <div>
                <label>End Time</label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </div>
            </div>

            <label>Learning Goal</label>
            <textarea
              placeholder="What do you want to learn?"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              rows="3"
            />

            <button type="submit" className="create-session-btn">
              Create Study Session
            </button>

          </form>
        </div>

        {/* Session List */}
        <div className="sessions-list-card">

          <div className="sessions-heading">
            <div>
              <h2>My Study Schedule</h2>
              <p>Manage your planned learning sessions.</p>
            </div>
          </div>

          {sessions.length === 0 ? (
            <div className="empty-sessions">
              <h3>No Study Sessions Yet</h3>
              <p>Create your first study session to get started.</p>
            </div>
          ) : (

            [...sessions]
              .sort((a, b) =>
                `${a.date}T${a.startTime}`.localeCompare(
                  `${b.date}T${b.startTime}`
                )
              )
              .map((session) => (

                <div
                  className={`session-item ${
                    session.completed ? "session-completed" : ""
                  }`}
                  key={session.id}
                >

                  <div className="session-top">
                    <span className="session-subject">
                      {session.subject}
                    </span>

                    <span className={`session-status ${
                      session.completed ? "done" : "upcoming"
                    }`}>
                      {session.completed ? "Completed" : "Planned"}
                    </span>
                  </div>

                  <h3>{session.topic}</h3>

                  <p className="session-goal">
                    🎯 {session.goal}
                  </p>

                  <div className="session-details">
                    <span>📅 {session.date}</span>
                    <span>🕒 {session.startTime} - {session.endTime}</span>
                  </div>

                  <div className="session-actions">

                    <button
                      className="session-complete-btn"
                      onClick={() => toggleComplete(session.id)}
                    >
                      {session.completed ? "Undo" : "Mark Completed"}
                    </button>

                    <button
                      className="session-delete-btn"
                      onClick={() => deleteSession(session.id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))
          )}

        </div>

      </div>

    </div>
  );
}

export default StudyPlanner;
