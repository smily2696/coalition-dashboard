import { useEffect, useState } from "react";
import "./App.css";
import { getPatients } from "./services/api";
import Sidebar from "./components/Sidebar";
import PatientProfile from "./components/PatientProfile";
import DiagnosisHistory from "./components/DiagnosisHistory";
import DiagnosticList from "./components/DiagnosticList";
import LabResults from "./components/LabResults";
import BloodPressureChart from "./components/BloodPressureChart";
function App() {
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    loadPatient();
  }, []);

  const loadPatient = async () => {
    try {
      const patients = await getPatients();

      const jessica = patients.find((p) => p.name === "Jessica Taylor");

      setPatient(jessica);
    } catch (error) {
      console.log(error);
    }
  };

  if (!patient) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="header">
        <h1 className="logo">Tech.Care</h1>

        <nav className="nav-menu">
          <button>Overview</button>

          <button className="active-btn">Patients</button>

          <button>Schedule</button>

          <button>Message</button>

          <button>Transactions</button>
        </nav>

        <div className="doctor-info">
          <h3>Dr. Cameron Williamson</h3>
          <p>General Practitioner</p>
        </div>
      </header>

      {/* DASHBOARD */}

      <div className="dashboard">
        {/* LEFT */}

        <div className="left">
          <Sidebar patient={patient} />
        </div>

        {/* CENTER */}

        <div className="center">
          <BloodPressureChart diagnosisHistory={patient.diagnosis_history} />

          <DiagnosisHistory patient={patient} />

          <DiagnosticList patient={patient} />
        </div>

        {/* RIGHT */}

        <div className="right">
          <PatientProfile patient={patient} />

          <LabResults patient={patient} />
        </div>
      </div>
    </div>
  );
}

export default App;
