

import { useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import "../styles/Progress.css";

function Progress() {
  const [tasks] = useLocalStorage("studyTasks", []);
  const [sessions] = useLocalStorage("studySessions", []);

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const completedSessions = sessions.filter(
    (session) => session.completed
  ).length;

  const taskProgress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const sessionProgress = sessions.length
    ? Math.round((completedSessions / sessions.length) * 100)
    : 0;

  const overallProgress = tasks.length + sessions.length
    ? Math.round(
        ((completedTasks + completedSessions) /
          (tasks.length + sessions.length)) * 100
      )
    : 0;

  const stats = useMemo(() => [
    { title: "Total Tasks", value: tasks.length, icon: "📋" },
    { title: "Completed Tasks", value: completedTasks, icon: "✅" },
    { title: "Study Sessions", value: sessions.length, icon: "📚" },
    { title: "Completed Sessions", value: completedSessions, icon: "🎯" },
  ], [tasks, sessions, completedTasks, completedSessions]);

  return (
    <div className="progress-page">

      <div className="progress-header">
        <div>
          <h1>My Learning Progress</h1>
          <p>Track your study performance and achievements.</p>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="overall-progress-card">
        <div>
          <h2>Overall Progress</h2>
          <p>Keep learning, keep growing!</p>
        </div>

        <div className="progress-circle"
          style={{ "--progress": `${overallProgress}%` }}
        >
          <div className="progress-circle-inner">
            <h2>{overallProgress}%</h2>
            <span>Completed</span>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="progress-stats">
        {stats.map((item, index) => (
          <div className="progress-stat-card" key={index}>
            <span>{item.icon}</span>
            <h2>{item.value}</h2>
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      {/* Progress Bars */}
      <div className="progress-details-card">
        <h2>Progress Details</h2>

        <div className="progress-item">
          <div className="progress-item-header">
            <h3>Task Completion</h3>
            <span>{taskProgress}%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-bar-fill task-fill"
              style={{ width: `${taskProgress}%` }}
            />
          </div>
        </div>

        <div className="progress-item">
          <div className="progress-item-header">
            <h3>Study Session Completion</h3>
            <span>{sessionProgress}%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-bar-fill session-fill"
              style={{ width: `${sessionProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Motivation */}
      <div className="motivation-card">
        <h2>🌟 Keep Going!</h2>
        <p>
          Every completed task brings you one step closer
          to your learning goals. Stay consistent!
        </p>
      </div>

    </div>
  );
}

export default Progress;
