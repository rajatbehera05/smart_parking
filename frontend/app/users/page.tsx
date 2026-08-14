"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/common/section-card";
import { activityFeed, userRecords } from "@/components/users/mock-data";
import { PageHeader } from "@/components/users/PageHeader";
import { PermissionMatrix } from "@/components/users/PermissionMatrix";
import { StatisticsCards } from "@/components/users/StatisticsCards";
import { UserActivityTimeline } from "@/components/users/UserActivityTimeline";
import { UserCard } from "@/components/users/UserCard";
import { UserDrawer } from "@/components/users/UserDrawer";
import { UserFilters } from "@/components/users/UserFilters";
import { UserModal } from "@/components/users/UserModal";
import { UserTable } from "@/components/users/UserTable";
import type { UserRecord } from "@/components/users/types";

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [selectedUser, setSelectedUser] = useState<UserRecord | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredUsers = useMemo(() => {
    return userRecords.filter((user) => {
      const matchesSearch = [user.name, user.email, user.employeeId, user.phone]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesRole = roleFilter === "All Roles" || user.role === roleFilter;
      const matchesDepartment = departmentFilter === "All Departments" || user.department === departmentFilter;
      const matchesStatus = statusFilter === "All Status" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesDepartment && matchesStatus;
    });
  }, [departmentFilter, roleFilter, search, statusFilter]);

  const handleOpenUser = (user: UserRecord) => {
    setSelectedUser(user);
    setIsDrawerOpen(true);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader title="User Management" breadcrumb={["Home", "Administration", "Users"]} onAddUser={() => setIsModalOpen(true)} />

        <StatisticsCards users={userRecords} />

        <SectionCard title="User Directory" description="Search, filter, and manage employees across the parking ecosystem." icon={<span className="text-lg font-semibold">U</span>}>
          <div className="space-y-4">
            <UserFilters
              search={search}
              setSearch={setSearch}
              roleFilter={roleFilter}
              setRoleFilter={setRoleFilter}
              departmentFilter={departmentFilter}
              setDepartmentFilter={setDepartmentFilter}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
            />

            <div className="hidden xl:block">
              <UserTable users={filteredUsers} onSelectUser={handleOpenUser} />
            </div>

            <div className="grid gap-4 xl:hidden">
              {filteredUsers.map((user) => (
                <UserCard key={user.id} user={user} onSelectUser={handleOpenUser} />
              ))}
            </div>
          </div>
        </SectionCard>

        <div className="grid gap-6 2xl:grid-cols-[1.4fr_0.8fr]">
          <SectionCard title="Role Permissions" description="Review access levels and module permissions for each user role." icon={<span className="text-lg font-semibold">R</span>}>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {[
                  "Super Admin",
                  "Admin",
                  "Parking Manager",
                  "Parking Staff",
                  "Security Guard",
                  "Maintenance Staff",
                ].map((role) => (
                  <span key={role} className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-sm text-slate-300">
                    {role}
                  </span>
                ))}
              </div>
              <PermissionMatrix user={filteredUsers[0] ?? userRecords[0]} />
            </div>
          </SectionCard>

          <SectionCard title="Recent Activity" description="Latest user lifecycle and account events across the platform." icon={<span className="text-lg font-semibold">A</span>}>
            <UserActivityTimeline items={activityFeed} />
          </SectionCard>
        </div>
      </div>

      <UserDrawer user={selectedUser} open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      <UserModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </AppShell>
  );
}
