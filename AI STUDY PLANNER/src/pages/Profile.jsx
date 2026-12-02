
import { useState } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiBookOpen,
  FiEdit2,
  FiSave,
  FiX,
  FiCheckCircle,
  FiTarget,
  FiAward,
  FiCalendar
} from "react-icons/fi";

import useLocalStorage from "../hooks/useLocalStorage";
import "../styles/Profile.css";

function Profile() {

  // Temporary profile data
  // Later, we will fetch this from MongoDB through our backend.
  const [profile, setProfile] = useLocalStorage("studentProfile", {
    name: "Student",
    email: "student@example.com",
    phone: "",
    course: "Web Development",
    bio: "Learning every day and building a better future."
  });

  // Study tasks
  const [tasks] = useLocalStorage("studyTasks", []);

  // Edit mode
  const [isEditing, setIsEditing] = useState(false);

  // Form data
  const [formData, setFormData] = useState(profile);

  // Calculate study statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const completionRate = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Save profile
  const handleSave = (e) => {
    e.preventDefault();

    setProfile(formData);
    setIsEditing(false);
  };

  // Cancel editing
  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  // Start editing
  const handleEdit = () => {
    setFormData(profile);
    setIsEditing(true);
  };

  // Get first letter of name
  const firstLetter = profile.name
    ? profile.name.charAt(0).toUpperCase()
    : "S";

  return (
    <div className="profile-page">

      {/* Profile Header */}

      <div className="profile-header">

        <div>
          <span className="profile-tag">
            <FiUser /> MY ACCOUNT
          </span>

          <h1>My Profile</h1>

          <p>
            Manage your personal information and track your learning journey.
          </p>
        </div>

        {!isEditing && (
          <button
            className="edit-profile-btn"
            onClick={handleEdit}
          >
            <FiEdit2 />
            Edit Profile
          </button>
        )}

      </div>

      {/* Profile Main Card */}

      <div className="profile-main-card">

        <div className="profile-cover"></div>

        <div className="profile-user-info">

          <div className="profile-avatar-large">
            {firstLetter}
          </div>

          <div className="profile-user-details">
            <h2>{profile.name}</h2>
            <p>{profile.email}</p>

            <span className="profile-member-badge">
              <FiAward /> StudyFlow Student
            </span>
          </div>

        </div>

      </div>

      {/* Study Statistics */}

      <div className="profile-stats">

        <div className="profile-stat-card">
          <div className="profile-stat-icon purple">
            <FiClipboardIcon />
          </div>

          <div>
            <h2>{totalTasks}</h2>
            <p>Total Tasks</p>
          </div>
        </div>

        <div className="profile-stat-card">
          <div className="profile-stat-icon green">
            <FiCheckCircle />
          </div>

          <div>
            <h2>{completedTasks}</h2>
            <p>Completed Tasks</p>
          </div>
        </div>

        <div className="profile-stat-card">
          <div className="profile-stat-icon orange">
            <FiTarget />
          </div>

          <div>
            <h2>{pendingTasks}</h2>
            <p>Pending Tasks</p>
          </div>
        </div>

      </div>

      {/* Personal Information */}

      <div className="profile-content">

        <div className="profile-section">

          <div className="profile-section-header">
            <div>
              <h2>Personal Information</h2>
              <p>Your basic student information</p>
            </div>

            <FiUser />
          </div>

          {isEditing ? (

            <form
              className="profile-form"
              onSubmit={handleSave}
            >

              <div className="profile-form-grid">

                <div className="profile-input-group">
                  <label>Full Name</label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="profile-input-group">
                  <label>Email Address</label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="profile-input-group">
                  <label>Phone Number</label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="profile-input-group">
                  <label>Course / Specialization</label>

                  <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    placeholder="Enter your course"
                  />
                </div>

              </div>

              <div className="profile-input-group">
                <label>About Me</label>

                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Write something about yourself"
                  rows="4"
                />
              </div>

              <div className="profile-form-actions">

                <button
                  type="submit"
                  className="save-profile-btn"
                >
                  <FiSave /> Save Changes
                </button>

                <button
                  type="button"
                  className="cancel-profile-btn"
                  onClick={handleCancel}
                >
                  <FiX /> Cancel
                </button>

              </div>

            </form>

          ) : (

            <div className="profile-details-grid">

              <div className="profile-detail">
                <FiUser />
                <div>
                  <span>Full Name</span>
                  <h4>{profile.name}</h4>
                </div>
              </div>

              <div className="profile-detail">
                <FiMail />
                <div>
                  <span>Email Address</span>
                  <h4>{profile.email}</h4>
                </div>
              </div>

              <div className="profile-detail">
                <FiPhone />
                <div>
                  <span>Phone Number</span>
                  <h4>{profile.phone || "Not added"}</h4>
                </div>
              </div>

              <div className="profile-detail">
                <FiBookOpen />
                <div>
                  <span>Course</span>
                  <h4>{profile.course || "Not added"}</h4>
                </div>
              </div>

              <div className="profile-bio">
                <span>About Me</span>
                <p>{profile.bio || "No bio added yet."}</p>
              </div>

            </div>

          )}

        </div>

        {/* Learning Progress */}

        <div className="profile-section learning-section">

          <div className="profile-section-header">
            <div>
              <h2>Learning Overview</h2>
              <p>Your task completion progress</p>
            </div>

            <FiAward />
          </div>

          <div className="learning-progress-info">
            <span>Overall Task Completion</span>
            <strong>{completionRate}%</strong>
          </div>

          <div className="learning-progress-bar">
            <div
              className="learning-progress-fill"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>

          <div className="learning-progress-footer">
            <span>{completedTasks} tasks completed</span>
            <span>{pendingTasks} remaining</span>
          </div>

          <div className="profile-join-info">
            <FiCalendar />
            <span>Keep learning. Keep growing!</span>
          </div>

        </div>

      </div>

    </div>
  );
}

// Small icon component
function FiClipboardIcon() {
  return <FiBookOpen />;
}

export default Profile;
