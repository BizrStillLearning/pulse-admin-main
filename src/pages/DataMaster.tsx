import { useState } from "react";
import { motion, Variants } from "framer-motion";
import {
    Search,
    Filter,
    MoreHorizontal,
    Plus,
    FileDown,
    CheckCircle2,
    XCircle,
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

// === Framer Motion Variants ===
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
        },
    },
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
            ease: [0.25, 1, 0.5, 1], // smooth cubic-bezier easing
        },
    },
};

// === Status Badge Component ===
const StatusBadge = ({ status }: { status: string }) => {
    const lower = status.toLowerCase();
    let bg = "bg-gray-200 text-gray-800";
    let icon = <XCircle className="w-3 h-3" />;

    switch (lower) {
        case "active":
            bg = "bg-green-100 text-green-800";
            icon = <CheckCircle2 className="w-3 h-3" />;
            break;
        case "inactive":
            bg = "bg-gray-200 text-gray-800";
            icon = <XCircle className="w-3 h-3" />;
            break;
        case "pending":
            bg = "bg-yellow-100 text-yellow-800";
            icon = <Clock className="w-3 h-3" />;
            break;
        default:
            break;
    }

    return (
        <Badge className={`gap-1 px-2 py-1 rounded-full ${bg}`}>
            {icon}
            {status.charAt(0).toUpperCase() + status.slice(1)}
        </Badge>
    );
};

const columns = [
    { key: "image", label: "Image", type: "image" },
    { key: "name", label: "Name" },
    { key: "description", label: "Description" },
    { key: "status", label: "Status", type: "status" },
    { key: "createdAt", label: "Created At", type: "date" },
];

const exampleData = [
    {
        id: 1,
        name: "General Category",
        description: "For general items",
        status: "active",
        createdAt: "2024-01-15",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200",
    },
    {
        id: 2,
        name: "Special Category",
        description: "For special items",
        status: "inactive",
        createdAt: "2024-02-20",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=200",
    },
    {
        id: 3,
        name: "Premium Category",
        description: "For premium items",
        status: "active",
        createdAt: "2024-03-10",
        image: "https://images.unsplash.com/photo-1621146026656-8617f1a4e8f1?w=200",
    },
    {
        id: 4,
        name: "Limited Edition",
        description: "Temporary seasonal items",
        status: "pending",
        createdAt: "2024-04-05",
        image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=200",
    },
    {
        id: 5,
        name: "Clearance Items",
        description: "Discounted products",
        status: "active",
        createdAt: "2024-05-12",
        image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=200",
    },
    {
        id: 6,
        name: "New Arrivals",
        description: "Recently added products",
        status: "active",
        createdAt: "2024-06-18",
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=200",
    },
];

export default function DataMasterPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4;

    const filteredData = exampleData.filter(
        (item) =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handlePrev = () => currentPage > 1 && setCurrentPage(currentPage - 1);
    const handleNext = () =>
        currentPage < totalPages && setCurrentPage(currentPage + 1);

    const exportCSV = () => {
        const csvContent = [
            ["Name", "Description", "Status", "Created At"],
            ...filteredData.map((row) => [
                row.name,
                row.description,
                row.status,
                row.createdAt,
            ]),
        ]
            .map((e) => e.join(","))
            .join("\n");

        const blob = new Blob(["\ufeff" + csvContent], {
            type: "text/csv;charset=utf-8;",
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "data_master.csv");
        link.click();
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
                <motion.div
                    variants={fadeUp}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                    <div className="min-w-[200px]">
                        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                            Data Master
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Manage the core master data for your system
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                        <Button variant="outline" onClick={exportCSV}>
                            <FileDown className="w-4 h-4 mr-2" /> Export CSV
                        </Button>
                        <Button>
                            <Plus className="w-4 h-4 mr-2" />
                            Add New
                        </Button>
                    </div>
                </motion.div>

                {/* Search & Filter */}
                <motion.div
                    variants={fadeUp}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                            placeholder="Search by name or description..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="pl-10"
                        />
                    </div>
                    <Button variant="outline" className="gap-2 w-full sm:w-auto">
                        <Filter className="w-4 h-4" />
                        Filter
                    </Button>
                </motion.div>

                {/* Table (Desktop) */}
                <motion.div
                    variants={fadeUp}
                    className="hidden sm:block bg-card rounded-xl border border-border shadow-sm"
                >
                    <div className="overflow-x-auto">
                        <Table className="table-fixed w-full overflow-hidden">
                            <TableHeader>
                                <TableRow>
                                    {columns.map((col) => (
                                        <TableHead
                                            key={col.key}
                                            className="font-semibold text-left whitespace-nowrap px-4 py-3"
                                        >
                                            {col.label}
                                        </TableHead>
                                    ))}
                                    <TableHead className="font-semibold text-center px-4 py-3 w-[100px]">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {paginatedData.map((item) => (
                                    <motion.tr
                                        key={item.id}
                                        variants={fadeUp}
                                        initial="hidden"
                                        animate="visible"
                                        className="hover:bg-muted/50 transition-colors"
                                    >
                                        {columns.map((col) => {
                                            const value = item[col.key as keyof typeof item];

                                            if (col.type === "image") {
                                                return (
                                                    <TableCell
                                                        key={col.key}
                                                        className="px-4 py-3 text-center"
                                                    >
                                                        <Avatar className="h-10 w-10">
                                                            <AvatarImage
                                                                src={String(value)}
                                                                alt={item.name}
                                                            />
                                                            <AvatarFallback>
                                                                {item.name.charAt(0).toUpperCase()}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                    </TableCell>
                                                );
                                            }

                                            if (col.type === "status") {
                                                return (
                                                    <TableCell key={col.key} className="px-4 py-3">
                                                        <StatusBadge status={String(value)} />
                                                    </TableCell>
                                                );
                                            }

                                            if (col.type === "date") {
                                                return (
                                                    <TableCell
                                                        key={col.key}
                                                        className="px-4 py-3 text-muted-foreground"
                                                    >
                                                        {new Date(String(value)).toLocaleDateString(
                                                            "en-US",
                                                            {
                                                                year: "numeric",
                                                                month: "short",
                                                                day: "numeric",
                                                            }
                                                        )}
                                                    </TableCell>
                                                );
                                            }

                                            return (
                                                <TableCell key={col.key} className="px-4 py-3">
                                                    {String(value)}
                                                </TableCell>
                                            );
                                        })}

                                        <TableCell className="px-4 py-3 text-center">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="w-8 h-8 p-0"
                                                    >
                                                        <MoreHorizontal className="w-4 h-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem>View Details</DropdownMenuItem>
                                                    <DropdownMenuItem>Edit</DropdownMenuItem>
                                                    <DropdownMenuItem className="text-destructive">
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </motion.tr>
                                ))}

                                {paginatedData.length === 0 && (
                                    <TableRow>
                                        <TableCell
                                            colSpan={columns.length + 1}
                                            className="text-center py-6 text-muted-foreground"
                                        >
                                            No results found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </motion.div>

                {/* Card View (Mobile) */}
                <div className="sm:hidden space-y-4">
                    {paginatedData.length > 0 ? (
                        paginatedData.map((item) => (
                            <motion.div
                                key={item.id}
                                variants={fadeUp}
                                initial="hidden"
                                animate="visible"
                                className="bg-card border border-border rounded-lg p-4 shadow-sm"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={item.image} alt={item.name} />
                                        <AvatarFallback>
                                            {item.name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")
                                                .toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{item.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between text-sm mb-2">
                                    <span>Status:</span>
                                    <StatusBadge status={item.status} />
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span>Created At:</span>
                                    <span className="text-muted-foreground">
                                        {new Date(item.createdAt).toLocaleDateString("en-US", {
                                            year: "numeric",
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </span>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <p className="text-center text-muted-foreground">No users found.</p>
                    )}
                </div>

                {/* Pagination */}
                <motion.div
                    variants={fadeUp}
                    className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground"
                >
                    <p>
                        Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                        {Math.min(currentPage * itemsPerPage, filteredData.length)} of{" "}
                        {filteredData.length} entries
                    </p>
                    <div className="flex items-center gap-1 overflow-x-auto">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handlePrev}
                            disabled={currentPage === 1}
                        >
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
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleNext}
                            disabled={currentPage === totalPages}
                        >
                            Next
                        </Button>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}
