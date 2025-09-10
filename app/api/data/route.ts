import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { Patient, ApiResponse, SortField, SortOrder } from "@/utils/types";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const search = searchParams.get("search") || "";
    const medicalIssue = searchParams.get("medicalIssue") || "";
    const sortBy = (searchParams.get("sortBy") || "patient_name") as SortField;
    const sortOrder = (searchParams.get("sortOrder") || "asc") as SortOrder;
    const minAge = parseInt(searchParams.get("minAge") || "0", 10);
    const maxAge = parseInt(searchParams.get("maxAge") || "150", 10);

    const filePath = path.join(process.cwd(), "public", "data.json");
    const fileData = await fs.readFile(filePath, "utf-8");
    const patients: Patient[] = JSON.parse(fileData);

    let filtered = patients;

    if (search) {
      filtered = filtered.filter(
        (p) =>
          p.patient_name.toLowerCase().includes(search.toLowerCase()) ||
          p.medical_issue.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (medicalIssue) {
      filtered = filtered.filter(
        (p) => p.medical_issue.toLowerCase() === medicalIssue.toLowerCase()
      );
    }

    filtered = filtered.filter((p) => p.age >= minAge && p.age <= maxAge);

    filtered.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortBy) {
        case "patient_name":
          aValue = a.patient_name.toLowerCase();
          bValue = b.patient_name.toLowerCase();
          break;
        case "age":
          aValue = a.age;
          bValue = b.age;
          break;
        case "medical_issue":
          aValue = a.medical_issue.toLowerCase();
          bValue = b.medical_issue.toLowerCase();
          break;
        default:
          aValue = a.patient_name.toLowerCase();
          bValue = b.patient_name.toLowerCase();
      }

      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedPatients = filtered.slice(startIndex, endIndex);

    const response: ApiResponse = {
      patients: paginatedPatients,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        itemsPerPage: limit,
      },
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("Error in API:", error);
    return NextResponse.json(
      { error: "Failed to fetch data", details: (error as Error).message },
      { status: 500 }
    );
  }
}
