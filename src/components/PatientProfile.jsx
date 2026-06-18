function PatientProfile({ patient }) {
  return (
    <div className="bg-white rounded-2xl p-6 text-center">
      <img
        src={patient.profile_picture}
        alt={patient.name}
        className="w-40 h-40 rounded-full mx-auto"
      />

      <h2 className="text-2xl font-bold mt-4">{patient.name}</h2>

      <div className="mt-6 text-left space-y-4">
        <p>
          <span className="font-semibold">DOB:</span> {patient.date_of_birth}
        </p>

        <p>
          <span className="font-semibold">Gender:</span> {patient.gender}
        </p>

        <p>
          <span className="font-semibold">Phone:</span> {patient.phone_number}
        </p>

        <p>
          <span className="font-semibold">Emergency:</span>{" "}
          {patient.emergency_contact}
        </p>

        <p>
          <span className="font-semibold">Insurance:</span>{" "}
          {patient.insurance_type}
        </p>
      </div>

      <button className="w-full mt-6 bg-[#01F0D0] py-3 rounded-full font-semibold">
        Show All Information
      </button>
    </div>
  );
}

export default PatientProfile;
