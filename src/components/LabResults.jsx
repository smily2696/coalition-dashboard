function LabResults({ patient }) {
  return (
    <div className="bg-white rounded-2xl p-5">
      <h2 className="text-xl font-bold mb-4">Lab Results</h2>

      <div className="space-y-3">
        {patient.lab_results.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-100"
          >
            <span>{item}</span>

            <button>⬇</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LabResults;
