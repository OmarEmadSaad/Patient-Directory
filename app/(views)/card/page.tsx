"use client";

import { useState, useEffect, useCallback } from "react";
import { Patient, ApiResponse, SortField, SortOrder } from "@/utils/types";
import CardView from "@/app/components/CardView";
import Pagination from "@/app/components/Pagination";
import Loader from "@/app/components/Loader";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ArrowUpDown, Filter, Search, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

type FilterItem = {
  label: string;
  key: string;
};

export default function CardPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [medicalIssue, setMedicalIssue] = useState("");
  const [sortBy, setSortBy] = useState<SortField>("patient_name");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 12,
  });

  const activeFilters: FilterItem[] = [];
  if (searchTerm) {
    activeFilters.push({ label: `Search: "${searchTerm}"`, key: "search" });
  }
  if (medicalIssue) {
    activeFilters.push({
      label: `Medical Issue: ${medicalIssue}`,
      key: "medicalIssue",
    });
  }

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: "12",
        search: searchTerm,
        medicalIssue,
        sortBy,
        sortOrder,
      });

      const response = await fetch(`/api/data?${params}`);
      if (!response.ok) throw new Error("Failed to fetch patients");

      const data: ApiResponse = await response.json();
      setPatients(data.patients);
      setPagination(data.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchTerm, medicalIssue, sortBy, sortOrder]);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setCurrentPage(1);
      fetchPatients();
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm, medicalIssue, sortBy, sortOrder]);

  useEffect(() => {
    fetchPatients();
  }, [currentPage]);

  const handleRemoveFilter = (key: string) => {
    switch (key) {
      case "search":
        setSearchTerm("");
        break;
      case "medicalIssue":
        setMedicalIssue("");
        break;
    }
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setMedicalIssue("");
    setSortBy("patient_name");
    setSortOrder("asc");
    setCurrentPage(1);
  };

  const handleSortChange = (value: string) => {
    const [field, order] = value.split("-");
    setSortBy(field as SortField);
    setSortOrder(order as SortOrder);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  const medicalIssues = [
    "fever",
    "headache",
    "sore throat",
    "sprained ankle",
    "rash",
    "ear infection",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold mb-2">Patient Directory</h1>
          <p className="text-blue-100">{pagination.totalItems} Patient Found</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* View Toggle */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-2 border-b border-gray-200 bg-white">
            {/* Table View Tab */}
            <Link
              href="/row"
              className="relative px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600
                 after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5
                  after:opacity-0 hover:after:opacity-100
                 data-[active=false]:after:opacity-100"
              data-active={false}
            >
              Table View
            </Link>

            {/* Card View Tab */}
            <Link
              href="/card"
              className="relative px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600
                 after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5
                 after:bg-blue-600 after:opacity-0 hover:after:opacity-100
                 data-[active=true]:after:opacity-100"
              data-active={true}
            >
              Card View
            </Link>
          </div>

          <div className="text-sm text-gray-600">
            Active Filters: {activeFilters.length}
          </div>
        </div>

        {/* Search, Sort, and Medical Issue Filter */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3B82F6] h-4 w-4" />
            <Input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 bg-white border-gray-200 text-[#3B82F6] focus:border-blue-500 focus:ring-blue-500 w-full"
            />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-sm font-medium text-[#3B82F6] whitespace-nowrap">
              Sort by:
            </span>
            <Select
              value={`${sortBy}-${sortOrder}`}
              onValueChange={handleSortChange}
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
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-sm font-medium text-[#3B82F6] whitespace-nowrap">
              Medical Issue:
            </span>
            <Select
              value={medicalIssue || "all"}
              onValueChange={(value) =>
                setMedicalIssue(value === "all" ? "" : value)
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

        {/* Active filter tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {activeFilters.map((filter) => (
            <Badge
              key={filter.key}
              variant="secondary"
              className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700"
            >
              {filter.label}
              <X
                className="h-3 w-3 cursor-pointer hover:text-gray-900"
                onClick={() => handleRemoveFilter(filter.key)}
              />
            </Badge>
          ))}
          {activeFilters.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="text-blue-500 hover:bg-transparent hover:text-blue-700"
            >
              Clear All
            </Button>
          )}
        </div>

        {/* Content */}
        {loading ? (
          <Loader view="card" count={12} />
        ) : patients.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No patients found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <>
            <CardView patients={patients} />
            <div className="mt-8">
              <Pagination
                pagination={pagination}
                onPageChange={setCurrentPage}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
