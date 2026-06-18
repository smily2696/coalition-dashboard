function Sidebar({ patient }) {
  return (
    <aside className="sidebar">
      <h2>Patients</h2>

      <div className="patient active">
        <img src={patient.profile_picture} alt={patient.name} />

        <div>
          <h4>{patient.name}</h4>

          <p>
            {patient.gender}, {patient.age}
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
