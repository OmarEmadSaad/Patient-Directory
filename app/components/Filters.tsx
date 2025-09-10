"use client";

import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FiltersProps {
  medicalIssue: string;
  onMedicalIssueChange: (value: string) => void;
  onClearFilters: () => void;
  sortBy: string;
  sortOrder: string;
  onSortChange: (field: string, order: string) => void;
}

const medicalIssues = [
  "fever",
  "headache",
  "sore throat",
  "sprained ankle",
  "rash",
  "ear infection",
];

export default function Filters({
  medicalIssue,
  onMedicalIssueChange,
  onClearFilters,
  sortBy,
  sortOrder,
  onSortChange,
}: FiltersProps) {
  const activeFilters = [
    medicalIssue && { label: medicalIssue, key: "medical" },
    "Option 1",
    "Option 2",
    "Option 3",
    "Option 4",
  ].filter(Boolean);

  return (
    <div className="space-y-4">
      {/* Active Filters */}
      <div className="flex flex-wrap gap-2">
        {activeFilters.map((filter, index) => (
          <Badge
            key={index}
            variant="secondary"
            className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700"
          >
            {typeof filter === "string" ? filter : filter.label}
            <X
              className="h-3 w-3 cursor-pointer hover:text-gray-900"
              onClick={() => {
                if (typeof filter === "object" && filter.key === "medical") {
                  onMedicalIssueChange("");
                }
              }}
            />
          </Badge>
        ))}
      </div>

      {/* Sort Controls */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-blue-700">Sort by:</span>
        <div className="flex gap-2">
          <Select
            value={`${sortBy}-${sortOrder}`}
            onValueChange={(value) => {
              const [field, order] = value.split("-");
              onSortChange(field, order);
            }}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="patient_name-asc">Name ↑</SelectItem>
              <SelectItem value="patient_name-desc">Name ↓</SelectItem>
              <SelectItem value="age-asc">Age ↑</SelectItem>
              <SelectItem value="age-desc">Age ↓</SelectItem>
              <SelectItem value="medical_issue-asc">Issue ↑</SelectItem>
              <SelectItem value="medical_issue-desc">Issue ↓</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Medical Issue Filter */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-blue-700">
          Medical Issue:
        </span>
        <Select
          value={medicalIssue || "all"}
          onValueChange={(value) =>
            onMedicalIssueChange(value === "all" ? "" : value)
          }
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Issues" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Issues</SelectItem>
            {medicalIssues.map((issue) => (
              <SelectItem key={issue} value={issue}>
                {issue.charAt(0).toUpperCase() + issue.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
