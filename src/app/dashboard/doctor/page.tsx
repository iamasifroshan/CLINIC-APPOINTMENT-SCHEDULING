"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, Clock, CheckCircle, AlertCircle, MoreVertical } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import DashboardLayout from "@/components/DashboardLayout"
import { db } from "@/lib/db"
import { useState, useEffect } from "react"

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState<any[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const data = await db.appointment.findMany({ where: { doctorId: "1" } })
      setAppointments(data)
    }
    fetchData()
  }, [])
  return (
    <DashboardLayout role="doctor" userName="Dr. Sarah">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">Doctor Dashboard</h1>
            <p className="text-slate-600 font-bold text-lg mt-1">Welcome back, Dr. Sarah. You have {appointments.length} patients scheduled for today.</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="rounded-2xl border-slate-200 font-black uppercase tracking-widest text-xs h-12 px-6 shadow-sm">Manage Schedule</Button>
            <Button className="medical-gradient rounded-2xl px-8 font-black uppercase tracking-widest text-xs h-12 shadow-xl">Patients List</Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Today's Patients", value: appointments.length.toString(), icon: <Users size={24} />, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Completed", value: "3", icon: <CheckCircle size={24} />, color: "text-green-600", bg: "bg-green-50" },
            { label: "Pending", value: "5", icon: <Clock size={24} />, color: "text-amber-600", bg: "bg-amber-50" },
            { label: "Emergency", value: "1", icon: <AlertCircle size={24} />, color: "text-red-600", bg: "bg-red-50" }
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-2xl rounded-3xl relative overflow-hidden group bg-white">
              <div className="absolute top-0 left-0 w-2 h-full military-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardContent className="p-8 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{stat.label}</p>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">{stat.value}</div>
                </div>
                <div className={`w-14 h-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center shadow-inner`}>
                  {stat.icon}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Agenda Section */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="bg-white border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 flex flex-row items-center justify-between border-b border-slate-100">
                <CardTitle className="text-2xl font-black text-slate-900 uppercase tracking-tight">Today&apos;s Agenda</CardTitle>
                <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 text-[10px] font-black uppercase tracking-widest text-primary">
                  October 24, 2024
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {appointments.map((app) => (
                    <div key={app.id} className="flex items-center gap-8 p-8 hover:bg-slate-50 transition-all group">
                      <div className="text-sm font-black text-primary w-24 shrink-0 uppercase tracking-widest bg-primary/5 p-3 rounded-xl text-center">
                        {new Date(app.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div className="flex-grow flex items-center justify-between">
                        <div className="flex items-center gap-6">
                          <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center font-black overflow-hidden border-2 border-slate-100 shadow-xl group-hover:scale-110 transition-transform">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${app.patientId}`} alt="Patient" />
                          </div>
                          <div>
                            <div className="font-black text-slate-900 text-lg">Patient {app.patientId}</div>
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{app.reason}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <Badge className={`border-none font-black uppercase tracking-widest text-[10px] px-5 py-2 rounded-full shadow-lg ${
                            app.status === 'COMPLETED' ? 'bg-green-600 text-white' :
                            app.status === 'IN_PROGRESS' ? 'bg-blue-600 text-white' :
                            'bg-slate-600 text-white'
                          }`}>
                            {app.status.replace('_', ' ')}
                          </Badge>
                          <Button variant="ghost" size="icon" className="rounded-2xl hover:bg-white hover:shadow-xl transition-all h-12 w-12 border border-transparent hover:border-slate-100">
                            <MoreVertical size={24} className="text-slate-400" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {appointments.length === 0 && (
                    <div className="text-center py-24 text-slate-400 italic font-black uppercase tracking-widest">No patients scheduled.</div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Controls */}
          <div className="space-y-8">
            <Card className="bg-white border-none shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="bg-slate-50 p-6 border-b border-slate-100">
                <CardTitle className="text-xl font-black text-slate-900 uppercase tracking-tight">Availability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 pt-8 p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-slate-700 uppercase tracking-widest">Auto-Booking</span>
                    <div className="w-12 h-6 bg-green-500 rounded-full flex items-center relative shadow-inner">
                      <div className="absolute right-1 w-4 h-4 bg-white rounded-full shadow-lg" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-slate-700 uppercase tracking-widest">Virtual Mode</span>
                    <div className="w-12 h-6 bg-green-500 rounded-full flex items-center relative shadow-inner">
                      <div className="absolute right-1 w-4 h-4 bg-white rounded-full shadow-lg" />
                    </div>
                  </div>
                </div>
                <Button className="w-full medical-gradient rounded-2xl h-14 font-black uppercase tracking-widest text-xs shadow-xl">Update Global Hours</Button>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="bg-slate-50 p-6 border-b border-slate-100">
                <CardTitle className="text-xl font-black text-slate-900 uppercase tracking-tight">Stats Hub</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-8">
                <div className="flex flex-col items-center justify-center py-4 text-center">
                  <div className="text-5xl font-black text-primary mb-2 tracking-tighter">85%</div>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Attendance Metric</p>
                  <div className="w-full h-3 bg-slate-100 mt-6 rounded-full overflow-hidden shadow-inner p-0.5">
                    <div className="w-[85%] h-full medical-gradient rounded-full" />
                  </div>
                </div>
                <p className="text-xs text-slate-600 italic text-center font-bold bg-slate-50 p-5 rounded-2xl border border-slate-100 leading-relaxed">
                  &quot;System Check: Attendance is <span className="text-green-600 font-black px-1">5% HIGHER</span> than benchmark.&quot;
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
