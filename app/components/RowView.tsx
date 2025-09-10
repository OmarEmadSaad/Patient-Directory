"use client";

import { Patient } from "@/utils/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface RowViewProps {
  patients: Patient[];
}

const getMedicalIssueColor = (issue: string) => {
  const colors: Record<string, string> = {
    fever: "bg-red-100 text-red-800 border-red-200",
    headache: "bg-orange-100 text-orange-800 border-orange-200",
    "sore throat": "bg-yellow-100 text-yellow-800 border-yellow-200",
    "sprained ankle": "bg-cyan-100 text-cyan-800 border-cyan-200",
    rash: "bg-purple-100 text-purple-800 border-purple-200",
    "ear infection": "bg-teal-100 text-teal-800 border-teal-200",
  };
  return (
    colors[issue.toLowerCase()] || "bg-gray-100 text-gray-800 border-gray-200"
  );
};

export default function RowView({ patients }: RowViewProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          {/* Table Head */}
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-left text-gray-700 font-medium">
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Age</th>
              <th className="px-6 py-3">Medical Issue</th>
              <th className="px-6 py-3">Address</th>
              <th className="px-6 py-3">Phone Number</th>
              <th className="px-6 py-3">Email ID</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-200">
            {patients.map((patient) => (
              <tr
                key={patient.patient_id}
                className="hover:bg-gray-50 transition-colors"
              >
                {/* ID */}
                <td className="px-6 py-4 text-gray-600">
                  ID-{patient.patient_id.toString().padStart(4, "0")}
                </td>

                {/* Name with Avatar */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={patient.photo_url || undefined} />
                      <AvatarFallback className="bg-blue-100 text-blue-600 text-xs font-semibold">
                        {patient.patient_name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-gray-900">
                      {patient.patient_name}
                    </span>
                  </div>
                </td>

                {/* Age */}
                <td className="px-6 py-4 text-gray-900">{patient.age}</td>

                {/* Medical Issue */}
                <td className="px-6 py-4">
                  <Badge
                    className={`${getMedicalIssueColor(
                      patient.medical_issue
                    )} border text-xs`}
                  >
                    {patient.medical_issue.charAt(0).toUpperCase() +
                      patient.medical_issue.slice(1)}
                  </Badge>
                </td>

                {/* Address */}
                <td className="px-6 py-4 text-gray-600 max-w-[180px] truncate">
                  {patient.contact[0]?.address || (
                    <span className="text-red-400">N/A</span>
                  )}
                </td>

                {/* Phone */}
                <td className="px-6 py-4 text-gray-600">
                  {patient.contact[0]?.number || (
                    <span className="text-red-400">N/A</span>
                  )}
                </td>

                {/* Email */}
                <td className="px-6 py-4 text-gray-600 max-w-[200px] truncate">
                  {patient.contact[0]?.email || (
                    <span className="text-red-400">N/A</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
