
import { useMemo, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import {
  FiBell,
  FiAlertCircle,
  FiClock,
  FiCheckCircle,
  FiCheck,
  FiTrash2,
  FiCalendar,
  FiInbox,
} from "react-icons/fi";

import "../styles/Notifications.css";

function Notifications() {
  const [tasks] = useLocalStorage("studyTasks", []);
  const [readIds, setReadIds] = useLocalStorage("readNotifications", []);
  const [dismissedIds, setDismissedIds] = useLocalStorage(
    "dismissedNotifications",
    []
  );

  const [filter, setFilter] = useState("All");

  // Generate notifications from study tasks
  const notifications = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return tasks.flatMap((task) => {
      const items = [];

      if (task.completed) {
        items.push({
          id: `${task.id}-completed`,
          title: "Task Completed!",
          message: `You completed "${task.title}". Great work!`,
          type: "success",
          icon: <FiCheckCircle />,
          date: "Completed",
        });
      } else if (task.deadline) {
        const deadline = new Date(`${task.deadline}T00:00:00`);
        const difference = Math.round(
          (deadline - today) / (1000 * 60 * 60 * 24)
        );

        if (difference < 0) {
          items.push({
            id: `${task.id}-overdue`,
            title: "Overdue Task!",
            message: `"${task.title}" is overdue. Please complete it.`,
            type: "danger",
            icon: <FiAlertCircle />,
            date: task.deadline,
          });
        } else if (difference === 0) {
          items.push({
            id: `${task.id}-today`,
            title: "Deadline Today!",
            message: `Don't forget to complete "${task.title}" today.`,
            type: "warning",
            icon: <FiClock />,
            date: task.deadline,
          });
        } else if (difference === 1) {
          items.push({
            id: `${task.id}-tomorrow`,
            title: "Upcoming Deadline",
            message: `"${task.title}" is due tomorrow.`,
            type: "info",
            icon: <FiCalendar />,
            date: task.deadline,
          });
        }
      }

      return items;
    });
  }, [tasks]);

  const visibleNotifications = notifications.filter(
    (notification) => !dismissedIds.includes(notification.id)
  );

  const filteredNotifications = visibleNotifications.filter((notification) => {
    if (filter === "Unread") {
      return !readIds.includes(notification.id);
    }

    if (filter === "Read") {
      return readIds.includes(notification.id);
    }

    return true;
  });

  const unreadCount = visibleNotifications.filter(
    (item) => !readIds.includes(item.id)
  ).length;

  // Mark one notification as read
  const markAsRead = (id) => {
    if (!readIds.includes(id)) {
      setReadIds([...readIds, id]);
    }
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    const allIds = visibleNotifications.map((item) => item.id);
    setReadIds([...new Set([...readIds, ...allIds])]);
  };

  // Dismiss one notification
  const dismissNotification = (id) => {
    setDismissedIds([...dismissedIds, id]);
  };

  // Clear all notifications
  const clearAll = () => {
    setDismissedIds([
      ...new Set([
        ...dismissedIds,
        ...visibleNotifications.map((item) => item.id),
      ]),
    ]);
  };

  return (
    <div className="notifications-page">

      {/* Header */}
      <div className="notification-header">
        <div>
          <span className="notification-tag">
            <FiBell /> STAY UPDATED
          </span>

          <h1>Notifications</h1>

          <p>
            Stay informed about your study tasks and important deadlines.
          </p>
        </div>

        <div className="notification-header-icon">
          <FiBell />
          {unreadCount > 0 && (
            <span className="notification-count">{unreadCount}</span>
          )}
        </div>
      </div>

      {/* Statistics */}
      <div className="notification-stats">
        <div className="notification-stat-card">
          <div className="stat-icon purple">
            <FiBell />
          </div>
          <div>
            <h2>{visibleNotifications.length}</h2>
            <p>Total Notifications</p>
          </div>
        </div>

        <div className="notification-stat-card">
          <div className="stat-icon orange">
            <FiClock />
          </div>
          <div>
            <h2>{unreadCount}</h2>
            <p>Unread Notifications</p>
          </div>
        </div>

        <div className="notification-stat-card">
          <div className="stat-icon green">
            <FiCheckCircle />
          </div>
          <div>
            <h2>{readIds.filter((id) =>
              visibleNotifications.some((item) => item.id === id)
            ).length}</h2>
            <p>Read Notifications</p>
          </div>
        </div>
      </div>

      {/* Notification Controls */}
      <div className="notification-controls">
        <div className="notification-filters">
          {["All", "Unread", "Read"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="notification-actions">
          <button onClick={markAllAsRead}>
            <FiCheck /> Mark all read
          </button>

          <button onClick={clearAll} className="clear-notifications">
            <FiTrash2 /> Clear all
          </button>
        </div>
      </div>

      {/* Notification List */}
      <div className="notification-list">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => {
            const isRead = readIds.includes(notification.id);

            return (
              <div
                key={notification.id}
                className={`notification-card ${notification.type} ${
                  isRead ? "read" : "unread"
                }`}
              >
                <div className={`notification-icon ${notification.type}`}>
                  {notification.icon}
                </div>

                <div className="notification-content">
                  <div className="notification-title-row">
                    <h3>{notification.title}</h3>

                    {!isRead && (
                      <span className="unread-dot"></span>
                    )}
                  </div>

                  <p>{notification.message}</p>

                  <span className="notification-date">
                    <FiCalendar /> {notification.date}
                  </span>
                </div>

                <div className="notification-card-actions">
                  {!isRead && (
                    <button
                      title="Mark as read"
                      onClick={() => markAsRead(notification.id)}
                    >
                      <FiCheck />
                    </button>
                  )}

                  <button
                    title="Dismiss notification"
                    onClick={() =>
                      dismissNotification(notification.id)
                    }
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="notification-empty">
            <div className="empty-icon">
              <FiInbox />
            </div>

            <h2>No Notifications Found</h2>

            <p>
              {filter === "Unread"
                ? "You're all caught up! No unread notifications."
                : filter === "Read"
                ? "You haven't read any notifications yet."
                : "You're all caught up! New study reminders will appear here."}
            </p>
          </div>
        )}
      </div>

    </div>
  );
}

export default Notifications;
