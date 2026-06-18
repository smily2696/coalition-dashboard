function DiagnosisHistory({ patient }) {
  const latest = patient.diagnosis_history[0];

  return (
    <div className="card">
      <h2>Diagnosis History</h2>

      <div className="stats">
        <div className="stat-card blue">
          <h3>Respiratory Rate</h3>

          <h1>{latest.respiratory_rate.value}</h1>

          <p>{latest.respiratory_rate.levels}</p>
        </div>

        <div className="stat-card pink">
          <h3>Temperature</h3>

          <h1>{latest.temperature.value}°F</h1>

          <p>{latest.temperature.levels}</p>
        </div>

        <div className="stat-card purple">
          <h3>Heart Rate</h3>

          <h1>{latest.heart_rate.value}</h1>

          <p>{latest.heart_rate.levels}</p>
        </div>
      </div>
    </div>
  );
}

export default DiagnosisHistory;
