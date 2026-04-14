"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, FileText, Bell, ChevronRight, Plus } from "lucide-react"
import Link from "next/link"
import DashboardLayout from "@/components/DashboardLayout"
import { db, Appointment as DBAppointment } from "@/lib/db"
import { useState, useEffect } from "react"

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState<any[]>([])
  
  useEffect(() => {
    const fetchData = async () => {
      const data = await db.appointment.findMany({ where: { patientId: "p1" } })
      setAppointments(data)
    }
    fetchData()
  }, [])

  return (
    <DashboardLayout role="patient" userName="John Doe">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">Patient Dashboard</h1>
            <p className="text-slate-600 font-bold text-lg mt-1">Welcome back, John Doe. Here is your health overview.</p>
          </div>
          <Link href="/doctors">
            <Button className="medical-gradient rounded-full shadow-lg h-12 px-6 font-bold">
              <Plus className="mr-2" size={20} /> New Appointment
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Appointments */}
            <Card className="bg-white border-none shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-slate-50">
                <div className="space-y-1">
                  <CardTitle className="text-2xl font-black text-slate-900">Upcoming Appointments</CardTitle>
                  <CardDescription className="font-bold text-slate-500">You have 1 appointment scheduled</CardDescription>
                </div>
                <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-inner">
                  <Calendar size={24} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 pt-6">
                  {appointments.map((app) => (
                    <div key={app.id} className="group relative flex items-center justify-between p-5 rounded-2xl bg-slate-50 hover:bg-white transition-all border-2 border-transparent hover:border-primary/20 hover:shadow-xl">
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center font-black text-xl shadow-lg">
                          {new Date(app.startTime).getDate()}
                        </div>
                        <div>
                          <h4 className="font-black text-slate-900 text-lg">Dr. {app.doctorId === "1" ? "Sarah Johnson" : "Michael Chen"}</h4>
                          <p className="text-sm text-slate-500 font-black uppercase tracking-widest mt-1">{app.reason} • IN-PERSON</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center text-sm font-black gap-2 text-slate-900 bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-100">
                          <Clock size={16} className="text-primary" /> {new Date(app.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        <Badge className={`border-none font-black uppercase tracking-widest text-[10px] px-3 py-1 rounded-full shadow-sm ${
                          app.status === 'CONFIRMED' ? 'bg-green-600 text-white' : 'bg-amber-600 text-white'
                        }`}>
                          {app.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                  {appointments.length === 0 && (
                    <div className="text-center py-12 text-slate-400 font-bold italic bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                      No upcoming appointments.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recent Reports */}
            <Card className="bg-white border-none shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="pb-4 border-b border-slate-50">
                <CardTitle className="text-2xl font-black text-slate-900">Recent Medical Reports</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid gap-4">
                  {[
                    { name: "Blood Test Results", date: "Oct 12, 2024", size: "1.2 MB" },
                    { name: "X-Ray Report", date: "Sep 28, 2024", size: "5.4 MB" }
                  ].map((file, i) => (
                    <div key={i} className="flex items-center justify-between p-5 rounded-2xl border-2 border-dashed border-slate-200 hover:border-primary hover:bg-slate-50 transition-all cursor-pointer group">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 text-primary rounded-xl group-hover:scale-110 transition-transform">
                          <FileText size={24} />
                        </div>
                        <div>
                          <div className="font-black text-slate-900 text-lg">{file.name}</div>
                          <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">{file.date} • {file.size}</div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 font-black uppercase tracking-widest text-xs px-6">View PDF</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <Card className="bg-slate-900 border-none shadow-2xl rounded-3xl text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-20 -rotate-12 translate-x-4 -translate-y-4 text-primary">
                <User size={160} />
              </div>
              <CardHeader className="relative z-10">
                <CardTitle className="text-2xl font-black text-white uppercase tracking-tighter">Health Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-0 relative z-10">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-md">
                    <div className="text-primary text-[10px] font-black uppercase tracking-widest mb-1">Blood</div>
                    <div className="font-black text-2xl text-white">O+</div>
                  </div>
                  <div className="p-4 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-md">
                    <div className="text-primary text-[10px] font-black uppercase tracking-widest mb-1">Weight</div>
                    <div className="font-black text-2xl text-white">72kg</div>
                  </div>
                </div>
                <Button className="w-full bg-white text-slate-900 hover:bg-primary hover:text-white font-black uppercase tracking-widest h-14 rounded-2xl shadow-xl transition-all">
                  Edit Records
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="pb-2 border-b border-slate-50">
                <CardTitle className="text-xl font-black text-slate-900">Notifications</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-3 h-3 rounded-full bg-primary mt-1.5 shrink-0 shadow-sm shadow-primary/50" />
                    <p className="text-sm font-bold text-slate-700 leading-relaxed">Your appointment with <strong className="text-slate-900">Dr. Sarah</strong> is confirmed for tomorrow.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-3 h-3 rounded-full bg-primary mt-1.5 shrink-0 shadow-sm shadow-primary/50" />
                    <p className="text-sm font-bold text-slate-700 leading-relaxed">New lab results are available for your recent <strong className="text-slate-900">Blood Test</strong>.</p>
                  </div>
                </div>
                <Button variant="ghost" className="w-full mt-8 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary group border border-slate-100 rounded-xl h-12">
                  View All Hub <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
