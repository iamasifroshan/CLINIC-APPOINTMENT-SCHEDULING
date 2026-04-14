"use client"

import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, Star, MapPin, Award, BookOpen, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const doctorsData = {
  "1": {
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    address: "Heart Center, New York",
    rating: 4.9,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    bio: "Dr. Sarah Johnson is a world-renowned cardiologist with over 15 years of experience in treating complex heart conditions. She specialized in interventional cardiology and has performed thousands of successful procedures.",
    qualifications: ["MD from Harvard University", "Fellowship in Cardiology, Mayo Clinic"],
    experience: "15+ Years",
    availability: ["Monday", "Wednesday", "Friday"],
    reviews: 124
  },
  "2": {
    name: "Dr. Michael Chen",
    specialty: "Dermatologist",
    address: "Skin Clinic, San Francisco",
    rating: 4.8,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    bio: "Dr. Michael Chen is a board-certified dermatologist focused on medical and cosmetic dermatology. He is an expert in skin cancer treatment and advanced laser therapy.",
    qualifications: ["MD from Stanford University", "Board Certified in Dermatology"],
    experience: "10+ Years",
    availability: ["Tuesday", "Thursday", "Saturday"],
    reviews: 89
  }
}

export default function DoctorProfile() {
  const { id } = useParams()
  const doctor = (doctorsData as any)[id as string] || doctorsData["1"]

  return (
    <div className="container mx-auto px-4 py-16 bg-white min-h-screen">
      <Link href="/doctors">
        <Button variant="ghost" className="mb-8 hover:bg-primary/10 text-slate-500 hover:text-primary font-black uppercase tracking-widest text-xs h-10 px-6 rounded-xl">
          <ChevronLeft className="mr-2" size={20} /> Doctor Index
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Info Card */}
        <div className="lg:col-span-2 space-y-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-50 rounded-[3rem] p-10 flex flex-col md:flex-row gap-10 items-start border-none shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-3 h-full medical-gradient" />
            <div className="w-48 h-48 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl shrink-0 group hover:scale-105 transition-transform">
              <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
            </div>
            <div className="space-y-6 flex-grow">
              <div className="flex flex-wrap items-center gap-4">
                <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">{doctor.name}</h1>
                <Badge className="bg-primary text-white border-none font-black uppercase tracking-widest text-[10px] px-4 py-1.5 rounded-full shadow-lg">
                  {doctor.specialty}
                </Badge>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <Star className="text-amber-500 fill-amber-500" size={24} />
                  <span className="font-black text-2xl text-slate-900">{doctor.rating}</span>
                  <span className="text-slate-400 font-bold text-sm">({doctor.reviews} REVIEWS)</span>
                </div>
                <div className="flex items-center gap-2 border-l-2 pl-8 border-slate-200">
                  <Award className="text-primary" size={24} />
                  <span className="font-black text-2xl text-slate-900">{doctor.experience}</span>
                  <span className="text-slate-400 font-bold text-sm">LEGACY</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-600 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 w-fit">
                <MapPin size={24} className="text-primary" />
                <span className="font-bold text-lg">{doctor.address}</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[3rem] p-10 space-y-8 shadow-2xl border border-slate-50"
          >
            <div className="flex items-center gap-3 text-2xl font-black text-slate-900 uppercase tracking-tighter">
              <BookOpen size={28} className="text-primary" />
              <h2>Clinical Biography</h2>
            </div>
            <p className="text-slate-600 font-bold leading-relaxed text-xl">
              {doctor.bio}
            </p>
            
            <div className="grid md:grid-cols-2 gap-10 pt-10 border-t border-slate-100">
              <div className="space-y-6">
                <h3 className="font-black text-slate-900 flex items-center gap-3 uppercase tracking-widest text-sm">
                  <Award size={24} className="text-primary" />
                  Credentials
                </h3>
                <ul className="space-y-4">
                  {doctor.qualifications.map((q: string, i: number) => (
                    <li key={i} className="flex items-center gap-4 text-slate-700">
                      <div className="h-3 w-3 rounded-full medical-gradient shadow-sm shrink-0" />
                      <span className="font-bold text-lg">{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Booking Widget */}
        <div className="space-y-12">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-50 rounded-[3rem] p-10 border-none shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-3 medical-gradient" />
            <h3 className="text-3xl font-black text-slate-900 mb-8 tracking-tighter uppercase">Reserve Slot</h3>
            
            <div className="space-y-8">
              <div className="p-6 bg-white rounded-[2rem] space-y-4 shadow-inner border border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Consultation Fee</span>
                  <span className="font-black text-xl text-primary">$120.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Status</span>
                  <span className="text-green-600 font-black uppercase tracking-widest text-[10px] bg-green-50 px-3 py-1 rounded-full border border-green-100">LIVE NOW</span>
                </div>
              </div>

              <div className="space-y-4">
                <Label className="font-black uppercase tracking-widest text-[10px] text-slate-500 ml-1">Path Selection</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="border-2 border-slate-200 hover:border-primary rounded-2xl h-14 font-black uppercase tracking-widest text-[10px] bg-white transition-all shadow-sm">In-Person</Button>
                  <Button variant="outline" className="border-2 border-slate-200 hover:border-primary rounded-2xl h-14 font-black uppercase tracking-widest text-[10px] bg-white transition-all shadow-sm">Virtual</Button>
                </div>
              </div>

              <Link href={`/book/${id}`}>
                <Button className="w-full h-16 text-xl medical-gradient rounded-2xl shadow-primary/30 shadow-2xl mt-4 font-black uppercase tracking-widest group">
                  Next Step
                  <ChevronLeft className="ml-2 rotate-180 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
              
              <p className="text-center text-[10px] text-slate-400 font-black uppercase tracking-widest">
                ZERO UPFRONT COST • PAY AT CLINIC
              </p>
            </div>
          </motion.div>

          <Card className="rounded-[2.5rem] border-none shadow-2xl bg-white overflow-hidden">
            <CardHeader className="bg-slate-50 p-6 border-b border-slate-100">
              <CardTitle className="text-lg font-black uppercase tracking-widest text-slate-900">Facility Info</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="font-black text-slate-900 uppercase tracking-tighter">Main Wing A</div>
                    <p className="text-sm text-slate-500 font-bold">Complimentary valet for patients</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
