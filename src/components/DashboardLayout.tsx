"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  Hospital, 
  LayoutDashboard, 
  Calendar, 
  Users, 
  User, 
  Bell, 
  Settings, 
  LogOut, 
  Search,
  Menu,
  X,
  Plus,
  BarChart3,
  Stethoscope
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface NavItem {
  name: string
  href: string
  icon: React.ReactNode
}

interface DashboardLayoutProps {
  children: React.ReactNode
  role: "patient" | "doctor" | "admin"
  userName?: string
}

const DashboardLayout = ({ children, role, userName = "John Doe" }: DashboardLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const pathname = usePathname()

  const navigation: Record<string, NavItem[]> = {
    patient: [
      { name: "Overview", href: "/dashboard/patient", icon: <LayoutDashboard size={20} /> },
      { name: "My Appointments", href: "/dashboard/patient/appointments", icon: <Calendar size={20} /> },
      { name: "Medical Records", href: "/dashboard/patient/records", icon: <User size={20} /> },
      { name: "Find a Doctor", href: "/doctors", icon: <Search size={20} /> },
    ],
    doctor: [
      { name: "Agenda", href: "/dashboard/doctor", icon: <Calendar size={20} /> },
      { name: "Patient List", href: "/dashboard/doctor/patients", icon: <Users size={20} /> },
      { name: "Analytics", href: "/dashboard/doctor/analytics", icon: <BarChart3 size={20} /> },
      { name: "Schedule Ops", href: "/dashboard/doctor/settings", icon: <Settings size={20} /> },
    ],
    admin: [
      { name: "Clinic Overview", href: "/dashboard/admin", icon: <LayoutDashboard size={20} /> },
      { name: "Staff Management", href: "/dashboard/admin/staff", icon: <Stethoscope size={20} /> },
      { name: "Live Dashboard", href: "/dashboard/admin/live", icon: <BarChart3 size={20} /> },
      { name: "System Settings", href: "/dashboard/admin/settings", icon: <Settings size={20} /> },
    ]
  }

  const currentNav = navigation[role]

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 shadow-sm">
        <div className="flex h-16 items-center px-6 border-b border-slate-200">
          <Link href="/" className="flex items-center space-x-2">
            <div className="p-2 bg-primary rounded-lg text-white">
              <Hospital size={20} />
            </div>
            <span className="font-black text-lg tracking-tight">
              Health<span className="text-primary">Connect</span>
            </span>
          </Link>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          {currentNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-black transition-all duration-200 uppercase tracking-widest",
                pathname === item.href
                  ? "bg-primary text-white shadow-xl"
                  : "text-slate-600 hover:bg-slate-50 hover:text-primary"
              )}
            >
              <span className={cn(pathname === item.href ? "text-white" : "text-primary")}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-200">
          <Button variant="ghost" className="w-full justify-start text-slate-500 hover:text-red-600 font-bold rounded-xl">
            <LogOut size={20} className="mr-3" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-white transform transition-transform duration-300 lg:hidden",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-200">
          <div className="flex items-center space-x-2">
            <Hospital className="text-primary" size={24} />
            <span className="font-black text-lg text-slate-900 tracking-tight">HealthConnect</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </Button>
        </div>
        <nav className="p-4 space-y-2">
          {currentNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-black uppercase tracking-widest",
                pathname === item.href
                  ? "bg-primary text-white shadow-lg"
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-8 bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden" 
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </Button>
            <div className="hidden sm:flex relative items-center w-64 xl:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input 
                placeholder="Search..." 
                className="pl-10 h-10 bg-slate-50 border-slate-200 rounded-xl font-bold focus-visible:ring-primary/20"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button variant="outline" size="icon" className="rounded-full relative border-slate-200">
              <Bell size={20} className="text-slate-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
            <div className="w-px h-6 bg-slate-200 mx-2 hidden sm:block" />
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none">
                <div className="flex items-center gap-3 cursor-pointer group">
                  <div className="hidden sm:block text-right">
                    <p className="text-sm font-black text-slate-900 group-hover:text-primary transition-colors tracking-tight">{userName}</p>
                    <p className="text-[10px] text-primary uppercase font-black tracking-widest leading-none">{role}</p>
                  </div>
                  <Avatar className="h-10 w-10 ring-2 ring-primary/10 group-hover:ring-primary transition-all shadow-sm">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`} />
                    <AvatarFallback>{userName[0]}</AvatarFallback>
                  </Avatar>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 mt-2 rounded-2xl border-slate-100 shadow-2xl p-2 bg-white">
                <DropdownMenuLabel className="px-3 text-slate-900 font-black uppercase text-[10px] tracking-widest">My Account</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-slate-100" />
                <DropdownMenuItem className="rounded-xl px-3 py-2 cursor-pointer font-bold text-slate-700 focus:bg-slate-50 focus:text-primary transition-colors">
                  <User className="mr-2" size={18} /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-xl px-3 py-2 cursor-pointer font-bold text-slate-700 focus:bg-slate-50 focus:text-primary transition-colors">
                  <Settings className="mr-2" size={18} /> Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-slate-100" />
                <DropdownMenuItem className="rounded-xl px-3 py-2 cursor-pointer text-red-500 font-bold focus:bg-red-50 focus:text-red-600 transition-colors">
                  <LogOut className="mr-2" size={18} /> Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Scrollable Dashboard Content */}
        <main className="flex-grow overflow-y-auto bg-slate-50">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
