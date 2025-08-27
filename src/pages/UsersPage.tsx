import { useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  Search,
  Filter,
  MoreHorizontal,
  UserPlus,
  XCircle,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge.tsx";

// === Framer Motion Variants ===
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.25, 1, 0.5, 1], // cubic-bezier smooth
    },
  },
};

const MotionTableRow = motion(TableRow);

// === Dummy User Data ===
const userData = [
  { id: 1, name: "John Doe", email: "john.doe@example.com", role: "Admin", status: "active", joinDate: "2024-01-15" },
  { id: 2, name: "Jane Smith", email: "jane.smith@example.com", role: "Editor", status: "active", joinDate: "2024-02-20" },
  { id: 3, name: "Bob Johnson", email: "bob.johnson@example.com", role: "Viewer", status: "pending", joinDate: "2024-03-10" },
  { id: 4, name: "Alice Brown", email: "alice.brown@example.com", role: "Editor", status: "active", joinDate: "2024-03-15" },
  { id: 5, name: "Charlie Wilson", email: "charlie.wilson@example.com", role: "Viewer", status: "inactive", joinDate: "2024-04-01" },
  { id: 6, name: "Diana Lee", email: "diana.lee@example.com", role: "Admin", status: "active", joinDate: "2024-04-12" },
  { id: 7, name: "Eva Garcia", email: "eva.garcia@example.com", role: "Editor", status: "pending", joinDate: "2024-04-20" },
  { id: 8, name: "Frank Miller", email: "frank.miller@example.com", role: "Viewer", status: "active", joinDate: "2024-05-05" },
  { id: 9, name: "Harry White", email: "harry.white@example.com", role: "Viewer", status: "active", joinDate: "2024-05-15" },
  { id: 10, name: "Isla Young", email: "isla.young@example.com", role: "Editor", status: "inactive", joinDate: "2024-06-01" },
];

// === Status Badge ===
const StatusBadge = ({ status }: { status: string }) => {
  const lower = status.toLowerCase();
  let bg = "bg-gray-200 text-gray-800";
  let icon = <XCircle className="w-3 h-3" />;

  if (lower === "active") {
    bg = "bg-green-100 text-green-800";
    icon = <CheckCircle2 className="w-3 h-3" />;
  } else if (lower === "pending") {
    bg = "bg-yellow-100 text-yellow-800";
    icon = <Clock className="w-3 h-3" />;
  }

  return (
      <Badge className={`gap-1 px-2 py-1 rounded-full ${bg}`}>
        {icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
  );
};

// === Role Badge ===
const RoleBadge = ({ role }: { role: string }) => {
  const getRoleClass = () => {
    switch (role) {
      case "Admin":
        return "bg-red-100 text-red-700";
      case "Editor":
        return "bg-blue-100 text-blue-700";
      case "Viewer":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleClass()}`}>
      {role}
    </span>
  );
};

const columns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "role", label: "Role", type: "role" },
  { key: "status", label: "Status", type: "status" },
  { key: "joinDate", label: "Join Date", type: "date" },
];

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredUsers = userData.filter(
      (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
  );

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  return (
      <div className="container mx-auto px-4 py-8">
        <motion.div
            className="space-y-6"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="min-w-[200px]">
              <h1 className="text-2xl font-bold text-foreground">Users Management</h1>
              <p className="text-muted-foreground">Manage your team members and their permissions</p>
            </div>
            <Button className="shadow-sm">
              <UserPlus className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </motion.div>

          {/* Search & Filters */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pl-10"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </motion.div>

          {/* Table (Desktop) */}
          <motion.div variants={fadeUp} className="hidden sm:block bg-card rounded-xl border border-border shadow-sm">
            <div className="overflow-x-auto">
              <Table className="table-fixed w-full overflow-hidden">
                <TableHeader>
                  <TableRow>
                    {columns.map((col) => (
                        <TableHead
                            key={col.key}
                            className={`font-semibold whitespace-nowrap ${
                                col.type === "status" || col.type === "role" ? "text-center" : ""
                            }`}
                        >
                          {col.label}
                        </TableHead>
                    ))}
                    <TableHead className="font-semibold text-center w-20">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedUsers.map((user) => (
                      <MotionTableRow
                          key={user.id}
                          variants={fadeUp}
                          initial="hidden"
                          animate="visible"
                          className="hover:bg-muted/50 transition-colors"
                      >
                        <TableCell className="font-medium max-w-[180px] truncate">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                              {user.name.split(" ").map((n) => n[0]).join("")}
                            </div>
                            <span title={user.name}>{user.name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground max-w-[200px] truncate" title={user.email}>
                          {user.email}
                        </TableCell>
                        <TableCell className="text-center">
                          <RoleBadge role={user.role} />
                        </TableCell>
                        <TableCell className="text-center">
                          <StatusBadge status={user.status} />
                        </TableCell>
                        <TableCell className="text-muted-foreground whitespace-nowrap">
                          {new Date(user.joinDate).toLocaleDateString("en-US")}
                        </TableCell>
                        <TableCell className="text-center">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>View Profile</DropdownMenuItem>
                              <DropdownMenuItem>Edit User</DropdownMenuItem>
                              <DropdownMenuItem>Reset Password</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">Delete User</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </MotionTableRow>
                  ))}

                  {paginatedUsers.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                          No users found.
                        </TableCell>
                      </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </motion.div>

          {/* Card View (Mobile) */}
          <div className="sm:hidden space-y-4">
            {paginatedUsers.length > 0 ? (
                paginatedUsers.map((user) => (
                    <motion.div
                        key={user.id}
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        className="bg-card border border-border rounded-lg p-4 shadow-sm"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-medium">
                          {user.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span>Role:</span>
                        <RoleBadge role={user.role} />
                      </div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span>Status:</span>
                        <StatusBadge status={user.status} />
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Join Date:</span>
                        <span className="text-muted-foreground">
                    {new Date(user.joinDate).toLocaleDateString("en-US")}
                  </span>
                      </div>
                    </motion.div>
                ))
            ) : (
                <p className="text-center text-muted-foreground">No users found.</p>
            )}
          </div>

          {/* Pagination */}
          <motion.div variants={fadeUp} className="flex flex-col items-center sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} users
            </p>
            <div className="flex items-center gap-1 overflow-x-auto">
              <Button variant="outline" size="sm" onClick={handlePrev} disabled={currentPage === 1}>
                Previous
              </Button>
              {Array.from({ length: totalPages }, (_, i) => (
                  <Button
                      key={i}
                      variant={currentPage === i + 1 ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </Button>
              ))}
              <Button variant="outline" size="sm" onClick={handleNext} disabled={currentPage === totalPages}>
                Next
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
  );
}
