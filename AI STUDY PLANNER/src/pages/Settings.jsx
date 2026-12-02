
import { useState } from "react";
import "../styles/Settings.css";

const defaultSettings = {
  name: "Student",
  email: "",
  dailyGoal: 4,
  focusDuration: 25,
  shortBreak: 5,
  longBreak: 15,
  studyTime: "Morning",
  theme: "Light",
  taskReminders: true,
  deadlineAlerts: true,
  sessionNotifications: true,
};

function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("studySettings");
      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [message, setMessage] = useState("");

  // Update input values
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
  };

  // Save settings
  const saveSettings = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "studySettings",
      JSON.stringify(settings)
    );

    setMessage("Settings saved successfully!");
  };

  // Reset settings
  const resetSettings = () => {
    setSettings({ ...defaultSettings });
    localStorage.removeItem("studySettings");
    setMessage("Settings restored to default!");
  };

  return (
    <div
      className={`settings-page ${
        settings.theme === "Dark" ? "dark-theme" : ""
      }`}
    >
      {/* Header */}
      <div className="settings-header">
        <div>
          <span className="settings-tag">PERSONALIZATION</span>
          <h1>Settings</h1>
          <p>Manage your account and customize your study experience.</p>
        </div>
      </div>

      <form onSubmit={saveSettings}>

        {/* Profile Settings */}
        <div className="settings-card">
          <div className="settings-card-heading">
            <span className="settings-icon">👤</span>
            <div>
              <h2>Profile Settings</h2>
              <p>Manage your personal information.</p>
            </div>
          </div>

          <div className="settings-fields">
            <div className="settings-field">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={settings.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </div>

            <div className="settings-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </div>
          </div>
        </div>

        {/* Study Preferences */}
        <div className="settings-card">
          <div className="settings-card-heading">
            <span className="settings-icon">📚</span>
            <div>
              <h2>Study Preferences</h2>
              <p>Set your daily learning goals.</p>
            </div>
          </div>

          <div className="settings-fields">
            <div className="settings-field">
              <label>Daily Study Goal (Hours)</label>
              <input
                type="number"
                name="dailyGoal"
                min="1"
                max="24"
                value={settings.dailyGoal}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Preferred Study Time</label>
              <select
                name="studyTime"
                value={settings.studyTime}
                onChange={handleChange}
              >
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Evening">Evening</option>
                <option value="Night">Night</option>
              </select>
            </div>
          </div>
        </div>

        {/* Timer Settings */}
        <div className="settings-card">
          <div className="settings-card-heading">
            <span className="settings-icon">⏱️</span>
            <div>
              <h2>Focus Timer Settings</h2>
              <p>Customize your Pomodoro sessions.</p>
            </div>
          </div>

          <div className="settings-fields">
            <div className="settings-field">
              <label>Focus Duration (Minutes)</label>
              <input
                type="number"
                name="focusDuration"
                min="1"
                max="120"
                value={settings.focusDuration}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Short Break (Minutes)</label>
              <input
                type="number"
                name="shortBreak"
                min="1"
                max="60"
                value={settings.shortBreak}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Long Break (Minutes)</label>
              <input
                type="number"
                name="longBreak"
                min="1"
                max="90"
                value={settings.longBreak}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="settings-card">
          <div className="settings-card-heading">
            <span className="settings-icon">🔔</span>
            <div>
              <h2>Notifications</h2>
              <p>Choose which reminders you want to enable.</p>
            </div>
          </div>

          <div className="notification-list">

            <label className="notification-item">
              <div>
                <h3>Task Reminders</h3>
                <p>Get reminders about your study tasks.</p>
              </div>

              <input
                type="checkbox"
                name="taskReminders"
                checked={settings.taskReminders}
                onChange={handleChange}
              />
            </label>

            <label className="notification-item">
              <div>
                <h3>Deadline Alerts</h3>
                <p>Stay informed about upcoming deadlines.</p>
              </div>

              <input
                type="checkbox"
                name="deadlineAlerts"
                checked={settings.deadlineAlerts}
                onChange={handleChange}
              />
            </label>

            <label className="notification-item">
              <div>
                <h3>Focus Session Notifications</h3>
                <p>Get notified when a focus session ends.</p>
              </div>

              <input
                type="checkbox"
                name="sessionNotifications"
                checked={settings.sessionNotifications}
                onChange={handleChange}
              />
            </label>

          </div>
        </div>

        {/* Appearance Settings */}
        <div className="settings-card">
          <div className="settings-card-heading">
            <span className="settings-icon">🎨</span>
            <div>
              <h2>Appearance</h2>
              <p>Choose your preferred website appearance.</p>
            </div>
          </div>

          <div className="settings-field">
            <label>Website Theme</label>

            <select
              name="theme"
              value={settings.theme}
              onChange={handleChange}
            >
              <option value="Light">Light Mode</option>
              <option value="Dark">Dark Mode</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="settings-actions">
          <button
            type="button"
            className="reset-settings-btn"
            onClick={resetSettings}
          >
            Reset Settings
          </button>

          <button type="submit" className="save-settings-btn">
            Save Changes
          </button>
        </div>

        {message && (
          <p className="settings-message" role="status">
            {message}
          </p>
        )}

      </form>
    </div>
  );
}

export default Settings;
