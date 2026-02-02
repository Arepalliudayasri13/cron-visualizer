import { useState } from "react";

const labels = ["Seconds", "Minutes", "Hours", "Day of Month", "Month", "Day of Week"];
const weekDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function CronVisualizer() {
  const [cron, setCron] = useState("");
  const [parts, setParts] = useState<string[]>([]); // start empty, no fields shown

  const handleChange = (value: string) => {
    setCron(value);
    const tokens = value.trim().split(/\s+/);

    // Only set parts if exactly 6 fields are entered
    if (tokens.length === 6) {
      setParts(tokens);
    } else {
      setParts([]); // clear if not 6 fields
    }
  };

  const getStatus = (value: string) => (value === "*" ? "Inactive" : "Active");
  const getColor = (value: string) => (value === "*" ? "#e74c3c" : "#2ecc71"); // red or green

  const showFields = parts.length === 6;

  // Convert 24-hour to 12-hour format with AM/PM
  const formatTime12Hour = (hour: string, minute: string, second: string) => {
    if (hour === "*" || minute === "*" || second === "*") {
      return `${hour}:${minute}:${second}`;
    }

    let h = Number(hour);
    const m = Number(minute).toString().padStart(2, "0");
    const s = Number(second).toString().padStart(2, "0");
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12;
    if (h === 0) h = 12;

    return `${h.toString().padStart(2, "0")}:${m}:${s} ${ampm}`;
  };

  const getDescription = () => {
    if (!showFields) return "";

    const [sec, min, hour, day, month, weekday] = parts;
    const dayOfWeekName =
      weekday === "*" ? "any day" : weekDays[Number(weekday) % 7];

    const monthName =
      month === "*" ? "any month" : new Date(0, Number(month) - 1).toLocaleString("default", { month: "long" });

    const timeString = formatTime12Hour(hour, min, sec);

    return `Runs at ${timeString} on ${day === "*" ? "any day" : `day ${day}`} of ${monthName}, ${dayOfWeekName}`;
  };

  return (
    <div>
      <h2>Part 1: Cron Expression Visualizer</h2>

      <input
        type="text"
        placeholder="Enter cron expression (6 fields)"
        value={cron}
        onChange={(e) => handleChange(e.target.value)}
        style={{
          padding: "6px 10px",
          width: "100%",
          marginBottom: "20px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      {showFields && (
        <>
          <ul style={{ paddingLeft: 0, listStyle: "none" }}>
            {parts.map((p, i) => (
              <li key={i} style={{ marginBottom: "10px" }}>
                <strong>{labels[i]}:</strong>
                <span
                  style={{
                    display: "inline-block",
                    marginLeft: "10px",
                    padding: "4px 10px",
                    borderRadius: "8px",
                    backgroundColor: getColor(p),
                    color: "#fff",
                    fontWeight: "bold",
                  }}
                >
                  {p} ({getStatus(p)})
                </span>
              </li>
            ))}
          </ul>

          {/* Human-readable description */}
          <p style={{ marginTop: "20px", fontWeight: "bold" }}>
            {getDescription()}
          </p>
        </>
      )}
    </div>
  );
}