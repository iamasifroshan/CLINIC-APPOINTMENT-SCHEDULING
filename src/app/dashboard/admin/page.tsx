"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  Stethoscope, 
  TrendingUp, 
  Calendar, 
  Activity, 
  FileBarChart,
  Download,
  Settings
} from "lucide-react"

import DashboardLayout from "@/components/DashboardLayout"

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin" userName="Admin Smith">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 leading-tight">Clinic Administration</h1>
            <p className="text-slate-600 font-bold text-lg mt-1">General overview of clinic performance, financial health and staff assets.</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" size="sm" className="rounded-2xl border-slate-200 font-black uppercase tracking-widest text-[10px] h-12 shadow-sm px-6">
               <Download className="mr-2" size={16} /> Export Data
            </Button>
            <Button size="sm" className="medical-gradient rounded-2xl px-8 font-black uppercase tracking-widest text-[10px] h-12 shadow-xl">
              <Settings className="mr-2" size={16} /> Global Config
            </Button>
          </div>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Total Patients", value: "2,450", growth: "+12%", icon: <Users size={24} /> },
            { label: "Active Doctors", value: "32", growth: "+4", icon: <Stethoscope size={24} /> },
            { label: "Monthly Revenue", value: "$45,200", growth: "+8.5%", icon: <TrendingUp size={24} /> },
            { label: "Avg. Wait Time", value: "14 min", growth: "-2 min", icon: <Activity size={24} /> }
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-2xl rounded-3xl relative overflow-hidden group bg-white">
              <div className="absolute top-0 left-0 w-2 h-full medical-gradient group-hover:w-3 transition-all" />
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest leading-none">{stat.label}</span>
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-inner">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-4xl font-black mb-2 text-slate-900 tracking-tighter">{stat.value}</div>
                <div className={`text-xs font-black uppercase tracking-widest ${stat.growth.startsWith('+') ? 'text-green-600' : 'text-primary'}`}>
                  {stat.growth} <span className="text-slate-400 font-bold ml-1 lowercase tracking-normal">vs prev cycle</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Trends Mockup */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="bg-white border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-slate-50">
                <div>
                  <CardTitle className="text-2xl font-black text-slate-900 uppercase tracking-tight">Booking Velocity</CardTitle>
                  <CardDescription className="font-bold text-slate-500">Daily appointment volume (Last 30 Days)</CardDescription>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                  <Calendar className="text-primary" size={24} />
                </div>
              </CardHeader>
              <CardContent className="h-[320px] flex items-end gap-3 p-10 pt-4">
                {/* Enhanced Chart Mockup */}
                {[40, 60, 45, 80, 55, 90, 70, 85, 45, 65, 50, 75].map((val, i) => (
                  <div key={i} className="flex-grow group relative h-full flex items-end">
                    <div 
                      className="w-full bg-slate-100 group-hover:medical-gradient transition-all rounded-t-xl shadow-inner border-x border-t border-slate-200" 
                      style={{ height: `${val}%` }} 
                    />
                    <div className="hidden group-hover:flex absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-black p-2 rounded-xl shadow-2xl z-20 whitespace-nowrap">
                      {val*10} BOOKINGS
                    </div>
                  </div>
                ))}
              </CardContent>
              <div className="px-10 py-6 bg-slate-50 flex justify-between text-[10px] text-slate-400 uppercase tracking-tighter font-black">
                <span>PHASE START</span>
                <span>MID CYCLE</span>
                <span>DATA TERMINUS</span>
              </div>
            </Card>

            <Card className="bg-white border-none shadow-2xl rounded-[2rem] overflow-hidden">
              <CardHeader className="p-8 border-b border-slate-50">
                <CardTitle className="text-2xl font-black text-slate-900 uppercase tracking-tight">Specialty Analytics</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-8">
                  {[
                    { name: "Cardiology", count: 450, percentage: 75 },
                    { name: "Dermatology", count: 320, percentage: 60 },
                    { name: "Pediatrics", count: 280, percentage: 50 },
                    { name: "General Medicine", count: 210, percentage: 40 }
                  ].map((spec, i) => (
                    <div key={i} className="space-y-3">
                      <div className="flex justify-between items-end">
                        <span className="font-black text-slate-800 text-lg tracking-tight">{spec.name}</span>
                        <span className="text-primary font-black uppercase tracking-widest text-[10px] bg-primary/5 px-3 py-1 rounded-full">{spec.count} VISITS</span>
                      </div>
                      <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden shadow-inner p-0.5">
                        <div className="h-full medical-gradient rounded-full shadow-lg" style={{ width: `${spec.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Sidebar */}
          <div className="space-y-8">
            <Card className="bg-slate-950 border-none shadow-2xl rounded-3xl text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-20 -rotate-12 translate-x-6 -translate-y-6 text-primary">
                <FileBarChart size={180} />
              </div>
              <CardHeader className="relative z-10 p-8">
                <CardTitle className="flex items-center gap-3 text-2xl font-black uppercase tracking-tighter">
                  <Activity size={28} className="text-primary" />
                  Fleet Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-0 relative z-10 p-8">
                <p className="text-lg text-slate-400 font-bold leading-relaxed">System-wide performance telemetry and automated board reports.</p>
                <Button className="w-full bg-white text-slate-900 hover:bg-primary hover:text-white font-black uppercase tracking-widest h-14 rounded-2xl shadow-2xl transition-all">
                  Run Global Audit
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="bg-slate-50 p-6 border-b border-slate-100">
                <CardTitle className="text-xl font-black text-slate-900 uppercase tracking-tight">Onboarding Desk</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 p-8">
                <p className="text-sm text-slate-500 font-bold leading-relaxed">Approve registration vectors and staff security access levels.</p>
                <div className="flex -space-x-4 overflow-hidden py-2 px-1">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="inline-block h-12 w-12 rounded-2xl ring-4 ring-white shadow-xl overflow-hidden border-2 border-slate-100 transform hover:-translate-y-1 transition-transform">
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`}
                        alt="Staff"
                        className="w-full h-full"
                      />
                    </div>
                  ))}
                  <div className="flex items-center justify-center h-12 w-12 rounded-2xl ring-4 ring-white bg-primary text-xs font-black text-white shadow-xl">+9</div>
                </div>
                <Button variant="outline" className="w-full rounded-2xl border-2 border-slate-100 hover:border-primary hover:bg-primary/5 h-14 font-black uppercase tracking-widest text-[10px] text-slate-600 transition-all">
                  Manage Requests
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
