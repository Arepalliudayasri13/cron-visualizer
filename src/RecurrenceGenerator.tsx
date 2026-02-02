import { useState } from "react";

const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

export default function RecurrenceGenerator() {
  const [type, setType] = useState("Daily");
  const [time, setTime] = useState("12:00");
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [date, setDate] = useState<string>(""); // string to allow empty input

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const getDescription = () => {
    if (type === "Daily") return `Runs every day at ${time}`;
    if (type === "Weekly") {
      if (selectedDays.length === 0) return `Select days for weekly recurrence`;
      return `Runs every week on ${selectedDays.join(", ")} at ${time}`;
    }
    if (type === "Monthly") {
      if (date === "") return "Enter day of month";
      return `Runs every month on day ${date} at ${time}`;
    }
    return "";
  };

  return (
    <div className="recurrence-container">
      <h2>Part 2: Recurrence Pattern Generator</h2>

      {/* Recurrence Type */}
      <label>Recurrence Pattern</label>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Daily</option>
        <option>Weekly</option>
        <option>Monthly</option>
      </select>

      {/* Time */}
      <label>Time</label>
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      {/* Weekly Days */}
      {type === "Weekly" && (
        <div className="weekly-box">
          {days.map((day) => (
            <div className="weekly-row" key={day}>
              <span className="weekly-day">{day}</span>
              <input
                type="checkbox"
                checked={selectedDays.includes(day)}
                onChange={() => toggleDay(day)}
              />
              <span
                className={`day-indicator ${selectedDays.includes(day) ? "selected" : ""}`}
              ></span>
            </div>
          ))}
        </div>
      )}

      {/* Monthly Date */}
      {type === "Monthly" && (
        <>
          <label>Day of Month</label>
          <input
            type="number"
            min="1"
            max="31"
            placeholder="Enter day (1-31)"
            value={date}
            onChange={(e) => {
              const val = e.target.value;
              if (val === "") {
                setDate("");
              } else {
                const num = Number(val);
                if (num >= 1 && num <= 31) setDate(val);
              }
            }}
          />
        </>
      )}

      {/* Description */}
      <p className="description">
        <strong>{getDescription()}</strong>
      </p>
    </div>
  );
}
