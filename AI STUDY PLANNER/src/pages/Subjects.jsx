
import { useEffect, useState } from "react";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiBookOpen,
  FiX
} from "react-icons/fi";

import "../styles/Subjects.css";

function Subjects() {
  const [subjects, setSubjects] = useState(() => {
    const savedSubjects = localStorage.getItem("studySubjects");

    return savedSubjects ? JSON.parse(savedSubjects) : [
      {
        id: 1,
        name: "Mathematics",
        description: "Algebra, Geometry and Calculus",
        difficulty: "Hard",
        progress: 75
      },
      {
        id: 2,
        name: "Computer Science",
        description: "Programming and Data Structures",
        difficulty: "Medium",
        progress: 60
      },
      {
        id: 3,
        name: "English",
        description: "Grammar and Communication",
        difficulty: "Easy",
        progress: 45
      }
    ];
  });

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    difficulty: "Medium",
    progress: 0
  });

  useEffect(() => {
    localStorage.setItem("studySubjects", JSON.stringify(subjects));
  }, [subjects]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter subject name");
      return;
    }

    if (editId !== null) {
      setSubjects(subjects.map((subject) =>
        subject.id === editId
          ? { ...formData, id: editId, progress: Number(formData.progress) }
          : subject
      ));
    } else {
      const newSubject = {
        ...formData,
        id: Date.now(),
        progress: Number(formData.progress)
      };

      setSubjects([...subjects, newSubject]);
    }

    resetForm();
  };

  const handleEdit = (subject) => {
    setFormData({
      name: subject.name,
      description: subject.description,
      difficulty: subject.difficulty,
      progress: subject.progress
    });

    setEditId(subject.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this subject?"
    );

    if (confirmDelete) {
      setSubjects(subjects.filter((subject) => subject.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      difficulty: "Medium",
      progress: 0
    });

    setEditId(null);
    setShowForm(false);
  };

  return (
    <div className="subjects-page">

      <div className="subjects-header">
        <div>
          <span className="page-eyebrow">LEARNING MANAGEMENT</span>
          <h1>My Subjects</h1>
          <p>Organize your subjects and track your learning progress.</p>
        </div>

        <button
          className="add-subject-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <FiPlus /> Add Subject
        </button>
      </div>

      <div className="subjects-summary">
        <div>
          <span>Total Subjects</span>
          <h2>{subjects.length}</h2>
        </div>

        <div>
          <span>Completed Subjects</span>
          <h2>
            {subjects.filter((subject) => subject.progress === 100).length}
          </h2>
        </div>

        <div>
          <span>Average Progress</span>
          <h2>
            {subjects.length
              ? Math.round(
                  subjects.reduce((total, subject) => total + Number(subject.progress), 0) /
                  subjects.length
                )
              : 0}%
          </h2>
        </div>
      </div>

      {showForm && (
        <div className="subject-form-card">
          <div className="form-heading">
            <h2>{editId !== null ? "Edit Subject" : "Add New Subject"}</h2>

            <button className="close-form-btn" onClick={resetForm}>
              <FiX />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="subject-form-grid">

              <div className="form-group">
                <label>Subject Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Mathematics"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Difficulty Level</label>
                <select
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleChange}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>Description</label>
                <input
                  type="text"
                  name="description"
                  placeholder="Enter subject description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full-width">
                <label>Progress: {formData.progress}%</label>
                <input
                  type="range"
                  name="progress"
                  min="0"
                  max="100"
                  value={formData.progress}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={resetForm}>
                Cancel
              </button>

              <button type="submit" className="save-subject-btn">
                {editId !== null ? "Update Subject" : "Save Subject"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="subjects-grid">
        {subjects.map((subject) => (
          <div className="subject-card" key={subject.id}>

            <div className="subject-card-top">
              <div className="subject-icon">
                <FiBookOpen />
              </div>

              <div className="subject-actions">
                <button onClick={() => handleEdit(subject)} title="Edit">
                  <FiEdit2 />
                </button>

                <button
                  onClick={() => handleDelete(subject.id)}
                  title="Delete"
                  className="delete-subject-btn"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            <h3>{subject.name}</h3>
            <p>{subject.description || "No description added yet."}</p>

            <span className={`difficulty ${subject.difficulty.toLowerCase()}`}>
              {subject.difficulty}
            </span>

            <div className="subject-progress-info">
              <span>Learning Progress</span>
              <strong>{subject.progress}%</strong>
            </div>

            <div className="subject-progress-track">
              <div
                className="subject-progress-fill"
                style={{ width: `${subject.progress}%` }}
              ></div>
            </div>

          </div>
        ))}
      </div>

      {subjects.length === 0 && (
        <div className="empty-subjects">
          <FiBookOpen />
          <h3>No Subjects Added</h3>
          <p>Start organizing your learning by adding your first subject.</p>
        </div>
      )}

    </div>
  );
}

export default Subjects;
