
import { useState } from "react";
import "../styles/Recommendations.css";

function Recommendations() {
  const [weakSubject, setWeakSubject] = useState("");
  const [studyHours, setStudyHours] = useState("3");
  const [level, setLevel] = useState("Beginner");
  const [goal, setGoal] = useState("Improve my skills");

  const [recommendations, setRecommendations] = useState(null);

  const generateRecommendations = (e) => {
    e.preventDefault();

    if (!weakSubject) {
      alert("Please select your weak subject!");
      return;
    }

    const hours = Number(studyHours);

    const subjectTips = {
      "JavaScript": [
        "Practice variables, functions and array methods.",
        "Build small projects using JavaScript.",
        "Practice DOM manipulation and events."
      ],
      "React JS": [
        "Understand components, props and state.",
        "Practice useState and useEffect hooks.",
        "Build a small React application."
      ],
      "HTML & CSS": [
        "Practice semantic HTML elements.",
        "Learn Flexbox and CSS Grid.",
        "Build responsive website layouts."
      ],
      "Database": [
        "Understand database fundamentals.",
        "Practice CRUD operations.",
        "Learn database relationships and queries."
      ],
      "Python": [
        "Practice Python variables and data types.",
        "Understand loops and functions.",
        "Build a small Python project."
      ],
      "Java": [
        "Practice Java syntax and data types.",
        "Learn object-oriented programming.",
        "Practice classes and inheritance."
      ],
      "Data Structures": [
        "Understand arrays and linked lists.",
        "Practice stacks and queues.",
        "Solve basic sorting and searching problems."
      ]
    };

    const tips = subjectTips[weakSubject] || [
      "Review the fundamentals of your subject.",
      "Practice important concepts every day.",
      "Build a small project to test your knowledge."
    ];

    const dailyMinutes = hours * 60;
    const firstSession = Math.round(dailyMinutes * 0.5);
    const secondSession = Math.round(dailyMinutes * 0.3);
    const revisionSession = dailyMinutes - firstSession - secondSession;

    const newRecommendations = {
      subject: weakSubject,
      hours,
      level,
      goal,
      tips,
      firstSession,
      secondSession,
      revisionSession,
      studyPlan: [
        {
          title: "Concept Learning",
          duration: firstSession,
          description: "Learn important concepts and understand the basics."
        },
        {
          title: "Practical Practice",
          duration: secondSession,
          description: "Solve exercises and practice what you learned."
        },
        {
          title: "Revision",
          duration: revisionSession,
          description: "Review your notes and test your understanding."
        }
      ]
    };

    setRecommendations(newRecommendations);
  };

  return (
    <div className="recommendations-page">

      {/* Header */}
      <div className="recommendations-header">
        <div>
          <span className="ai-label">✦ SMART LEARNING ASSISTANT</span>
          <h1>AI Study Recommendations</h1>
          <p>
            Get personalized study suggestions and improve your learning.
          </p>
        </div>

        <div className="ai-header-icon">
          <span>✦</span>
        </div>
      </div>

      {/* Input Form */}
      <div className="recommendation-form-card">

        <div className="form-title">
          <h2>Tell Us About Your Learning</h2>
          <p>Enter your study preferences to generate a study plan.</p>
        </div>

        <form onSubmit={generateRecommendations}>

          <div className="recommendation-form-grid">

            <div className="recommendation-field">
              <label>Which subject is difficult for you?</label>

              <select
                value={weakSubject}
                onChange={(e) => setWeakSubject(e.target.value)}
              >
                <option value="">Select Subject</option>
                <option value="JavaScript">JavaScript</option>
                <option value="React JS">React JS</option>
                <option value="HTML & CSS">HTML & CSS</option>
                <option value="Database">Database</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="Data Structures">Data Structures</option>
              </select>
            </div>

            <div className="recommendation-field">
              <label>Daily Study Hours</label>

              <select
                value={studyHours}
                onChange={(e) => setStudyHours(e.target.value)}
              >
                <option value="1">1 Hour</option>
                <option value="2">2 Hours</option>
                <option value="3">3 Hours</option>
                <option value="4">4 Hours</option>
                <option value="5">5 Hours</option>
                <option value="6">6 Hours</option>
              </select>
            </div>

            <div className="recommendation-field">
              <label>Your Learning Level</label>

              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="recommendation-field">
              <label>Your Learning Goal</label>

              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              >
                <option>Improve my skills</option>
                <option>Prepare for exams</option>
                <option>Complete my syllabus</option>
                <option>Prepare for interviews</option>
                <option>Build practical projects</option>
              </select>
            </div>

          </div>

          <button type="submit" className="generate-btn">
            ✦ Generate My Study Plan
          </button>

        </form>
      </div>

      {/* Recommendations Result */}
      {recommendations && (

        <div className="recommendation-results">

          <div className="result-heading">
            <div>
              <span className="ai-label">✦ YOUR PERSONALIZED PLAN</span>
              <h2>Your Study Recommendations</h2>
              <p>Here is your suggested learning strategy.</p>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="recommendation-stats">

            <div className="recommendation-stat">
              <span>📚</span>
              <h3>{recommendations.subject}</h3>
              <p>Focus Subject</p>
            </div>

            <div className="recommendation-stat">
              <span>⏰</span>
              <h3>{recommendations.hours} Hours</h3>
              <p>Daily Study Time</p>
            </div>

            <div className="recommendation-stat">
              <span>🎯</span>
              <h3>{recommendations.level}</h3>
              <p>Learning Level</p>
            </div>

          </div>

          {/* Study Plan */}
          <div className="generated-plan-card">

            <h2>Recommended Daily Schedule</h2>

            {recommendations.studyPlan.map((item, index) => (

              <div className="generated-session" key={index}>

                <div className="session-number">
                  {index + 1}
                </div>

                <div className="generated-session-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="session-duration">
                  {item.duration} min
                </span>

              </div>

            ))}

          </div>

          {/* Learning Tips */}
          <div className="learning-tips-card">

            <h2>💡 Recommended Learning Activities</h2>

            {recommendations.tips.map((tip, index) => (

              <div className="learning-tip" key={index}>
                <span>✓</span>
                <p>{tip}</p>
              </div>

            ))}

          </div>

          {/* Goal */}
          <div className="goal-card">
            <h2>🎯 Your Learning Goal</h2>
            <p>{recommendations.goal}</p>
            <span>
              Stay consistent, practice daily and track your progress!
            </span>
          </div>

        </div>

      )}

    </div>
  );
}

export default Recommendations;
