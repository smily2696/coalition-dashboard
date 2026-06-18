function DiagnosticList({ patient }) {
  return (
    <div className="bg-white rounded-2xl p-5 overflow-x-auto">
      <h2 className="text-xl font-bold mb-5">Diagnostic List</h2>

      <table className="w-full">
        <thead>
          <tr className="text-left border-b">
            <th className="pb-3">Problem</th>
            <th className="pb-3">Description</th>
            <th className="pb-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {patient.diagnostic_list.map((item, index) => (
            <tr key={index} className="border-b">
              <td className="py-4">{item.name}</td>

              <td>{item.description}</td>

              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DiagnosticList;
