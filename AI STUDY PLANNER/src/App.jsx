
import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

// Pages
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Tasks from "./pages/Tasks";
import StudyPlanner from "./pages/StudyPlanner";
import Recommendations from "./pages/Recommendations";
import Progress from "./pages/Progress";
import FocusTimer from "./pages/FocusTimer";
import Calendar from "./pages/Calendar";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import Login from "./pages/Login";

// Main CSS
import "./App.css";

function DashboardLayout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="app-container">

      {/* Navbar */}
      <Navbar
        toggleSidebar={() => setIsOpen(!isOpen)}
      />

      <div className="app-body">

        {/* Sidebar */}
        <Sidebar
          isOpen={isOpen}
          closeSidebar={() => setIsOpen(false)}
        />

        {/* Main Content */}
        <main className="main-content">

          <Routes>

            {/* Dashboard */}
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            {/* Subjects */}
            <Route
              path="/subjects"
              element={<Subjects />}
            />

            {/* Default Route */}
            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />

            {/* Other Pages */}
            <Route
              path="*"
              element={<Navigate to="/dashboard" replace />}
            />

            {/* Tasks */}
            <Route path="/tasks" element={<Tasks />} />

            {/* Study Planner */}
            <Route path="/study-planner" element={<StudyPlanner />} />

            {/* Recommendations */}
            <Route
  path="/recommendations"
  element={<Recommendations />}
/>

{/*  Progress */}
<Route path="/progress" element={<Progress />} />

{/* Focus Timer */}
    <Route path="/focus-timer" element={<FocusTimer />} />

    {/* Calendar */}
    <Route path="/calendar" element={<Calendar />} />

    {/* Settings */}
    <Route path="/settings" element={<Settings />} />

    {/* Notifications */}
    <Route path="/notifications" element={<Notifications />} />


{/* Profile */}
    <Route path="/profile" element={<Profile />} />


    {/* Register */}
    <Route path="/register" element={<Register />} />

    {/* Login */}
    <Route path="/login" element={<Login />} />

          </Routes>

        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Landing Page */}
        <Route
          path="/"
          element={<Landing />}
        />

        {/* Dashboard Application */}
        <Route
          path="/*"
          element={<DashboardLayout />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
