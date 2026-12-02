
import {
  FiBookOpen,
  FiClock,
  FiCheckCircle,
  FiTarget,
  FiArrowUpRight,
  FiCalendar,
  FiPlus,
  FiMoreHorizontal,
  FiTrendingUp
} from "react-icons/fi";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import "../styles/Dashboard.css";


function Dashboard() {

  // Weekly study activity

  const weeklyData = [
    { day: "Mon", hours: 3 },
    { day: "Tue", hours: 4 },
    { day: "Wed", hours: 2 },
    { day: "Thu", hours: 5 },
    { day: "Fri", hours: 4 },
    { day: "Sat", hours: 6 },
    { day: "Sun", hours: 3 }
  ];


  // Subject progress

  const subjects = [
    {
      name: "Mathematics",
      progress: 85,
      color: "#38BDF8",
      time: "5.5 hours"
    },
    {
      name: "Computer Science",
      progress: 70,
      color: "#16A085",
      time: "4 hours"
    },
    {
      name: "English",
      progress: 55,
      color: "#F59E0B",
      time: "3 hours"
    },
    {
      name: "Physics",
      progress: 40,
      color: "#8B9CF6",
      time: "2 hours"
    }
  ];


  // Today's schedule

  const todaySchedule = [
    {
      time: "09:00 AM",
      subject: "Mathematics",
      topic: "Algebra and Equations",
      duration: "60 min",
      color: "#38BDF8",
      status: "Completed"
    },
    {
      time: "11:00 AM",
      subject: "Computer Science",
      topic: "React Fundamentals",
      duration: "60 min",
      color: "#16A085",
      status: "In Progress"
    },
    {
      time: "02:00 PM",
      subject: "English",
      topic: "Grammar Revision",
      duration: "45 min",
      color: "#F59E0B",
      status: "Upcoming"
    },
    {
      time: "04:00 PM",
      subject: "Physics",
      topic: "Motion and Force",
      duration: "60 min",
      color: "#8B9CF6",
      status: "Upcoming"
    }
  ];


  // Upcoming deadlines

  const deadlines = [
    {
      title: "Mathematics Assignment",
      subject: "Mathematics",
      date: "18 Nov 2026",
      type: "Assignment",
      priority: "High"
    },
    {
      title: "Computer Science Test",
      subject: "Computer Science",
      date: "20 Nov 2026",
      type: "Exam",
      priority: "Medium"
    },
    {
      title: "English Project",
      subject: "English",
      date: "23 Nov 2026",
      type: "Project",
      priority: "Low"
    }
  ];


  // Statistics

  const stats = [
    {
      title: "Study Hours",
      value: "24.5",
      subtitle: "This week",
      icon: <FiClock />,
      color: "blue"
    },
    {
      title: "Completed Tasks",
      value: "18",
      subtitle: "Out of 25 tasks",
      icon: <FiCheckCircle />,
      color: "green"
    },
    {
      title: "My Subjects",
      value: "06",
      subtitle: "Active subjects",
      icon: <FiBookOpen />,
      color: "orange"
    },
    {
      title: "Overall Progress",
      value: "72%",
      subtitle: "Keep going!",
      icon: <FiTarget />,
      color: "violet"
    }
  ];


  // Current date

  const currentDate = new Date().toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  );


  return (

    <div className="dashboard-page">

      {/* Welcome Section */}

      <div className="dashboard-welcome">

        <div>
          <span className="welcome-tag">
            STUDENT DASHBOARD
          </span>

          <h1>Welcome back, Student! 👋</h1>

          <p>
            Stay focused, keep learning and achieve your goals.
          </p>

          <div className="dashboard-date">
            <FiCalendar />
            {currentDate}
          </div>
        </div>

        <div className="welcome-illustration">
          <div className="welcome-book">
            <FiBookOpen />
          </div>
          <span>✦</span>
        </div>

      </div>


      {/* Statistics Cards */}

      <div className="dashboard-stats">

        {stats.map((stat, index) => (

          <div className="stat-card" key={index}>

            <div className="stat-top">

              <div className={`stat-icon ${stat.color}`}>
                {stat.icon}
              </div>

              <FiMoreHorizontal className="stat-more" />

            </div>

            <h2>{stat.value}</h2>

            <h4>{stat.title}</h4>

            <p>{stat.subtitle}</p>

          </div>

        ))}

      </div>


      {/* Analytics and Subjects */}

      <div className="dashboard-middle">

        {/* Weekly Activity */}

        <div className="dashboard-card weekly-card">

          <div className="card-heading">

            <div>
              <h3>Weekly Study Activity</h3>
              <p>Your study hours this week</p>
            </div>

            <span className="chart-badge">
              <FiTrendingUp />
              This Week
            </span>

          </div>

          <div className="chart-container">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart
                data={weeklyData}
                margin={{
                  top: 15,
                  right: 10,
                  left: -20,
                  bottom: 5
                }}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5EDF4"
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#718096", fontSize: 12 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#718096", fontSize: 12 }}
                  tickFormatter={(value) => `${value}h`}
                />

                <Tooltip
                  formatter={(value) => [`${value} hours`, "Study Time"]}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #DFEAF3"
                  }}
                />

                <Bar
                  dataKey="hours"
                  fill="#38BDF8"
                  radius={[7, 7, 0, 0]}
                  barSize={30}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* Subject Progress */}

        <div className="dashboard-card subject-progress-card">

          <div className="card-heading">

            <div>
              <h3>Subject Progress</h3>
              <p>Your learning progress</p>
            </div>

            <FiMoreHorizontal />

          </div>

          <div className="subject-progress-list">

            {subjects.map((subject, index) => (

              <div className="subject-progress-item" key={index}>

                <div className="subject-progress-heading">

                  <strong>{subject.name}</strong>

                  <span>{subject.progress}%</span>

                </div>

                <div className="subject-progress-track">

                  <div
                    className="subject-progress-fill"
                    style={{
                      width: `${subject.progress}%`,
                      background: subject.color
                    }}
                  ></div>

                </div>

                <small>{subject.time} studied</small>

              </div>

            ))}

          </div>

        </div>

      </div>


      {/* Schedule and Deadlines */}

      <div className="dashboard-bottom">

        {/* Today's Schedule */}

        <div className="dashboard-card schedule-card">

          <div className="card-heading">

            <div>
              <h3>Today's Study Schedule</h3>
              <p>Your planned study sessions</p>
            </div>

            <button className="view-all-btn">
              View All
            </button>

          </div>

          <div className="schedule-list">

            {todaySchedule.map((session, index) => (

              <div className="schedule-item" key={index}>

                <div className="schedule-time">
                  {session.time}
                </div>

                <div
                  className="schedule-indicator"
                  style={{ background: session.color }}
                ></div>

                <div className="schedule-details">

                  <h4>{session.subject}</h4>

                  <p>{session.topic}</p>

                  <small>{session.duration}</small>

                </div>

                <span
                  className={`session-status ${
                    session.status.toLowerCase().replace(" ", "-")
                  }`}
                >
                  {session.status}
                </span>

              </div>

            ))}

          </div>

        </div>


        {/* Deadlines */}

        <div className="dashboard-card deadline-card">

          <div className="card-heading">

            <div>
              <h3>Upcoming Deadlines</h3>
              <p>Don't miss your important dates</p>
            </div>

            <FiCalendar />

          </div>

          <div className="deadline-list">

            {deadlines.map((deadline, index) => (

              <div className="deadline-item" key={index}>

                <div className="deadline-icon">
                  <FiBookOpen />
                </div>

                <div className="deadline-details">

                  <h4>{deadline.title}</h4>

                  <p>{deadline.subject}</p>

                  <small>{deadline.date}</small>

                </div>

                <span
                  className={`priority-badge ${
                    deadline.priority.toLowerCase()
                  }`}
                >
                  {deadline.priority}
                </span>

              </div>

            ))}

          </div>

          <button className="add-task-btn">
            <FiPlus />
            Add New Task
          </button>

        </div>

      </div>


      {/* Quick Action */}

      <div className="dashboard-quick-action">

        <div>
          <h3>Ready for your next study session?</h3>
          <p>Every small step takes you closer to your goals.</p>
        </div>

        <button
          onClick={() => window.location.href = "/planner"}
        >
          Create Study Plan <FiArrowUpRight />
        </button>

      </div>

    </div>

  );

}

export default Dashboard;
