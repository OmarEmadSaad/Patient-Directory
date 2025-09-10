"use client";

import { Patient } from "@/utils/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail } from "lucide-react";

interface CardViewProps {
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

export default function CardView({ patients }: CardViewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {patients.map((patient) => (
        <div
          key={patient.patient_id}
          className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={patient.photo_url || undefined} />
                <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                  {patient.patient_name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-gray-900">
                  {patient.patient_name}
                </h3>
                <p className="text-sm text-gray-500">
                  ID-{patient.patient_id.toString().padStart(4, "0")}
                </p>
              </div>
            </div>
            <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              Age {patient.age}
            </div>
          </div>

          {/* Medical Issue */}
          <div className="mb-4">
            <Badge
              className={`${getMedicalIssueColor(
                patient.medical_issue
              )} border`}
            >
              {patient.medical_issue.charAt(0).toUpperCase() +
                patient.medical_issue.slice(1)}
            </Badge>
          </div>

          {/* Contact Info */}
          <div className="space-y-2 text-sm text-gray-600">
            {patient.contact[0]?.address && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span>{patient.contact[0].address}</span>
              </div>
            )}
            {patient.contact[0]?.number && (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-400" />
                <span>{patient.contact[0].number}</span>
              </div>
            )}
            {patient.contact[0]?.email && (
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="truncate">{patient.contact[0].email}</span>
              </div>
            )}
            {!patient.contact[0]?.address && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-red-400">N/A</span>
              </div>
            )}
            {!patient.contact[0]?.number && (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-red-400">N/A</span>
              </div>
            )}
            {!patient.contact[0]?.email && (
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-red-400">N/A</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
