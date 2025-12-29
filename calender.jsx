import React from "react";
import "./Calendar.css";

const Calendar = () => {
  return (
    <div className="calendar">
      <h2 className="month">September 2025</h2>

      <div className="weekdays">
        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
      </div>

      <div className="days">
        <div className="empty"></div>
        <div className="empty"></div>

        {[...Array(30)].map((_, i) => (
          <div key={i} className="day">
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
