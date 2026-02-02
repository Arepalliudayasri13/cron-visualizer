import CronVisualizer from "./CronVisualizer";
import RecurrenceGenerator from "./RecurrenceGenerator";

function App() {
  return (
    <div className="container">
      <h1>Cron Expression Tool</h1>
      <div className="panels">
        <div className="panel">
          <CronVisualizer />
        </div>
        <div className="panel">
          <RecurrenceGenerator />
        </div>
      </div>
    </div>
  );
}

export default App;
