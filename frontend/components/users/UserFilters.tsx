"use client";

import { Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function UserFilters({
  search,
  setSearch,
  roleFilter,
  setRoleFilter,
  departmentFilter,
  setDepartmentFilter,
  statusFilter,
  setStatusFilter,
}: {
  search: string;
  setSearch: (value: string) => void;
  roleFilter: string;
  setRoleFilter: (value: string) => void;
  departmentFilter: string;
  setDepartmentFilter: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name, email, ID or phone"
          className="w-full rounded-xl border border-slate-800 bg-slate-950/70 py-2.5 pl-10 pr-4 text-sm text-slate-100 outline-none ring-0 placeholder:text-slate-500"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)} className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100">
          <option value="All Roles">All Roles</option>
          <option value="Super Admin">Super Admin</option>
          <option value="Admin">Admin</option>
          <option value="Parking Manager">Parking Manager</option>
          <option value="Parking Staff">Parking Staff</option>
          <option value="Security Guard">Security Guard</option>
          <option value="Maintenance Staff">Maintenance Staff</option>
        </select>
        <select value={departmentFilter} onChange={(event) => setDepartmentFilter(event.target.value)} className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100">
          <option value="All Departments">All Departments</option>
          <option value="Operations">Operations</option>
          <option value="IT">IT</option>
          <option value="Front Desk">Front Desk</option>
          <option value="Security">Security</option>
          <option value="Facilities">Facilities</option>
        </select>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100">
          <option value="All Status">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Suspended">Suspended</option>
        </select>
        <Button variant="outline" className="border-slate-700 bg-slate-900/70 text-slate-100 hover:bg-slate-800">
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>
    </div>
  );
}
