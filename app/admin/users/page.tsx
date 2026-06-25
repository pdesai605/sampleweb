"use client";

import { Badge } from "@/components/ui/badge";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { useAdminData } from "@/hooks/use-admin-data";
import { formatDate } from "@/lib/utils";
import type { UserData } from "@/types";

export default function UsersPage() {
  const { data, loading } = useAdminData<UserData[]>("users");

  if (loading || !data) return <div>Loading...</div>;

  const columns: Column<UserData>[] = [
    {
      key: "username",
      header: "Username",
      sortable: true,
      render: (item) => (
        <div className="flex items-center gap-3">
          <img src={item.avatar} alt={item.username} className="h-8 w-8 rounded-full" />
          <span className="font-medium">{item.username}</span>
        </div>
      ),
    },
    { key: "email", header: "Email", sortable: true },
    {
      key: "role",
      header: "Role",
      render: (item) => (
        <Badge variant={item.role === "admin" ? "default" : "secondary"} className="capitalize">
          {item.role}
        </Badge>
      ),
    },
    {
      key: "lastLogin",
      header: "Last Login",
      sortable: true,
      render: (item) => formatDate(item.lastLogin),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-muted-foreground">View system users and roles</p>
      </div>

      <DataTable data={data} columns={columns} searchKeys={["username", "email", "role"]} />
    </div>
  );
}
