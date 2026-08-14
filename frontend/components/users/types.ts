export type UserRole =
  | "Super Admin"
  | "Admin"
  | "Parking Manager"
  | "Parking Staff"
  | "Security Guard"
  | "Maintenance Staff";

export type UserStatus = "Active" | "Inactive" | "Suspended";

export type PermissionKey =
  | "Dashboard"
  | "Parking Slots"
  | "Vehicles"
  | "Reservations"
  | "Sensors"
  | "Payments"
  | "Reports"
  | "Users"
  | "Settings";

export type PermissionType = "View" | "Create" | "Update" | "Delete" | "Export";

export type UserRecord = {
  id: number;
  name: string;
  email: string;
  phone: string;
  employeeId: string;
  role: UserRole;
  department: string;
  status: UserStatus;
  lastLogin: string;
  dateJoined: string;
  permissions: Record<PermissionKey, PermissionType[]>;
  avatar: string;
};

export type ActivityItem = {
  id: number;
  title: string;
  description: string;
  timestamp: string;
  type: "login" | "logout" | "reset" | "update" | "create" | "delete";
};
