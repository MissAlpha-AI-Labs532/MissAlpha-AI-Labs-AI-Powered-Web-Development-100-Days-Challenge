
import { useState } from "react";
import "../styles/Calendar.css";

function Calendar() {
  const today = new Date();

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(
    today.toISOString().split("T")[0]
  );

  const [events, setEvents] = useState(() => {
    return JSON.parse(localStorage.getItem("studyEvents")) || [];
  });

  const [eventTitle, setEventTitle] = useState("");

  // Format date as YYYY-MM-DD using local date
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // Get month details
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleString("en-US", {
    month: "long",
  });

  // Previous month
  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  // Next month
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Go to today
  const goToToday = () => {
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(formatDate(today));
  };

  // Get existing study tasks
  const tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

  // Get tasks for selected date
  const selectedTasks = tasks.filter(
    (task) => task.deadline === selectedDate
  );

  // Get events for selected date
  const selectedEvents = events.filter(
    (event) => event.date === selectedDate
  );

  // Save new event
  const addEvent = (e) => {
    e.preventDefault();

    if (!eventTitle.trim()) return;

    const newEvent = {
      id: Date.now(),
      title: eventTitle.trim(),
      date: selectedDate,
    };

    const updatedEvents = [...events, newEvent];

    setEvents(updatedEvents);
    localStorage.setItem(
      "studyEvents",
      JSON.stringify(updatedEvents)
    );

    setEventTitle("");
  };

  // Delete event
  const deleteEvent = (id) => {
    const updatedEvents = events.filter(
      (event) => event.id !== id
    );

    setEvents(updatedEvents);
    localStorage.setItem(
      "studyEvents",
      JSON.stringify(updatedEvents)
    );
  };

  // Calendar dates
  const calendarDays = [];

  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= totalDays; day++) {
    calendarDays.push(day);
  }

  return (
    <div className="calendar-page">

      {/* Header */}
      <div className="calendar-header">
        <div>
          <span className="calendar-tag">STUDY ORGANIZER</span>
          <h1>My Calendar</h1>
          <p>Plan your study schedule and manage your deadlines.</p>
        </div>

        <button className="today-btn" onClick={goToToday}>
          Today
        </button>
      </div>

      {/* Calendar Layout */}
      <div className="calendar-layout">

        {/* Main Calendar */}
        <div className="calendar-main">

          <div className="calendar-top">
            <h2>
              {monthName} {year}
            </h2>

            <div className="calendar-navigation">
              <button onClick={previousMonth}>❮</button>
              <button onClick={nextMonth}>❯</button>
            </div>
          </div>

          {/* Week Days */}
          <div className="calendar-grid calendar-weekdays">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
              (day) => (
                <div key={day}>{day}</div>
              )
            )}
          </div>

          {/* Calendar Dates */}
          <div className="calendar-grid calendar-dates">
            {calendarDays.map((day, index) => {
              if (!day) {
                return (
                  <div
                    className="calendar-day empty"
                    key={`empty-${index}`}
                  />
                );
              }

              const date = formatDate(
                new Date(year, month, day)
              );

              const isToday = date === formatDate(today);
              const isSelected = date === selectedDate;

              const hasTask = tasks.some(
                (task) => task.deadline === date
              );

              const hasEvent = events.some(
                (event) => event.date === date
              );

              return (
                <button
                  key={date}
                  className={`calendar-day
                    ${isToday ? "today" : ""}
                    ${isSelected ? "selected" : ""}
                  `}
                  onClick={() => setSelectedDate(date)}
                >
                  <span>{day}</span>

                  <div className="calendar-indicators">
                    {hasTask && (
                      <span className="task-dot"></span>
                    )}

                    {hasEvent && (
                      <span className="event-dot"></span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="calendar-legend">
            <span>
              <i className="task-dot"></i> Study Tasks
            </span>

            <span>
              <i className="event-dot"></i> Events
            </span>
          </div>
        </div>

        {/* Selected Date Details */}
        <div className="calendar-sidebar">

          <div className="selected-date-card">
            <span>SELECTED DATE</span>

            <h2>
              {new Date(
                selectedDate + "T00:00:00"
              ).toLocaleDateString("en-US", {
                day: "numeric",
                month: "long",
              })}
            </h2>

            <p>
              {new Date(
                selectedDate + "T00:00:00"
              ).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
              })}
            </p>
          </div>

          {/* Add Event */}
          <div className="add-event-card">
            <h3>+ Add New Event</h3>

            <form onSubmit={addEvent}>
              <input
                type="text"
                placeholder="Enter event title..."
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
              />

              <button type="submit">Add Event</button>
            </form>
          </div>

          {/* Tasks and Events */}
          <div className="daily-events">
            <h3>Daily Schedule</h3>

            {selectedTasks.length === 0 &&
            selectedEvents.length === 0 ? (
              <p className="no-events">
                No tasks or events for this date.
              </p>
            ) : (
              <>
                {selectedTasks.map((task) => (
                  <div className="schedule-item task-item" key={task.id}>
                    <span>📚 Study Task</span>
                    <h4>{task.title}</h4>
                    <p>{task.subject}</p>
                    <small>{task.priority} Priority</small>
                  </div>
                ))}

                {selectedEvents.map((event) => (
                  <div className="schedule-item event-item" key={event.id}>
                    <span>📌 Personal Event</span>
                    <h4>{event.title}</h4>

                    <button
                      onClick={() => deleteEvent(event.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Calendar;
