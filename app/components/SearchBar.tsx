"use client";

import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onFilterClick: () => void;
  hasActiveFilters: boolean;
}

export default function SearchBar({
  searchTerm,
  onSearchChange,
  onFilterClick,
  hasActiveFilters,
}: SearchBarProps) {
  return (
    <div className="flex gap-4 items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-gray-50  border border-gray-200  focus:border-blue-500 focus:ring-blue-500 text-blue-500 "
        />
      </div>
      <Button
        variant="outline"
        onClick={onFilterClick}
        className={`flex items-center gap-2 ${
          hasActiveFilters
            ? "bg-blue-50 border-blue-200 text-blue-700 "
            : "text-gray-700 "
        }`}
      >
        <Filter className="h-4 w-4" />
        Active Filters: {hasActiveFilters ? "4" : "0"}
      </Button>
    </div>
  );
}
