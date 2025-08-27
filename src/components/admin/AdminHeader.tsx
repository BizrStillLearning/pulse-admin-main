import { Bell, Search, User, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useTheme } from "@/context/ThemeContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";

export function AdminHeader() {
  const { isDarkMode, toggleDarkMode } = useTheme();

  // Dummy notifications
  const [notifications] = useState([
    { id: 1, title: "New user registered", time: "5 minutes ago", unread: true },
    { id: 2, title: "System update completed", time: "30 minutes ago", unread: false },
    { id: 3, title: "New payment received", time: "1 hour ago", unread: true },
    { id: 4, title: "Backup finished successfully", time: "2 hours ago", unread: false },
  ]);

  // Dummy user profile
  const user = {
    name: "John Doe",
    email: "admin@example.com",
  };

  return (
      <header className="bg-card border-b border-border p-4 flex items-center justify-between shadow-sm">
        {/* Left side */}
        <div className="flex items-center gap-4">
          <SidebarTrigger className="p-2" />

          {/* Search Bar */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
                placeholder="Search..."
                className="pl-10 w-64 bg-background"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Dark mode toggle */}
          <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className="text-muted-foreground hover:text-foreground"
          >
            {isDarkMode ? (
                <Sun className="w-5 h-5" />
            ) : (
                <Moon className="w-5 h-5" />
            )}
          </Button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                {notifications.some((n) => n.unread) && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                className="w-80 p-0 shadow-lg rounded-lg"
            >
              <Card className="p-4 border-none shadow-none bg-card">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold">Notifications</h2>
                  <span className="text-xs text-primary cursor-pointer hover:underline">
                  Mark all as read
                </span>
                </div>

                {/* Notifications list */}
                <ScrollArea className="h-60 pr-2">
                  {notifications.length > 0 ? (
                      notifications.map((notif) => (
                          <div
                              key={notif.id}
                              className={`p-3 mb-2 rounded-lg cursor-pointer transition hover:bg-accent ${
                                  notif.unread ? "bg-muted/40" : "bg-transparent"
                              }`}
                          >
                            <p className="text-sm font-medium">{notif.title}</p>
                            <span className="text-xs text-muted-foreground">
                        {notif.time}
                      </span>
                          </div>
                      ))
                  ) : (
                      <p className="text-center text-sm text-muted-foreground py-4">
                        No new notifications
                      </p>
                  )}
                </ScrollArea>
              </Card>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                  variant="ghost"
                  className="flex items-center gap-3 px-3 overflow-hidden"
              >
                {/* User Avatar */}
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-primary-foreground"/>
                </div>

                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-gray-700 dark:text-white">
                    {user.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
  );
}
