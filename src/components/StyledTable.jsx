import React from "react";

const StyledTable = ({ className = "" }) => {
  const tableData = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Developer" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Designer" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", role: "Manager" },
    {
      id: 4,
      name: "Sarah Wilson",
      email: "sarah@example.com",
      role: "Analyst",
    },
  ];

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
              ID
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
              Email
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
              Role
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {tableData.map((row, index) => (
            <tr
              key={row.id}
              className={`
                ${index % 2 === 0 ? "bg-white" : "bg-gray-50"} 
                hover:bg-blue-50 
                transition-colors 
                duration-150
              `}
            >
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                {row.id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-r border-gray-200">
                {row.name}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border-r border-gray-200">
                {row.email}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {row.role}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StyledTable;
