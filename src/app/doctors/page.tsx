"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Star, Filter } from "lucide-react"

const doctors = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    address: "Heart Center, New York",
    rating: 4.9,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    availability: "Available Tomorrow"
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    specialty: "Dermatologist",
    address: "Skin Clinic, San Francisco",
    rating: 4.8,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    availability: "Available Today"
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatrician",
    address: "Children's Health, Chicago",
    rating: 5.0,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    availability: "Available in 2 days"
  }
]

export default function DoctorDirectory() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredDoctors = doctors.filter(doctor => 
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container mx-auto px-4 py-16 bg-white min-h-screen">
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tight">Find Your Doctor</h1>
          <p className="text-xl text-slate-600 font-bold">Book an appointment with world-class specialists in seconds.</p>
        </div>
        
        <div className="flex w-full md:w-auto items-center gap-4">
          <div className="relative flex-grow md:w-96 shadow-xl rounded-2xl overflow-hidden">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
            <Input 
              placeholder="Search name or specialty..." 
              className="pl-12 h-14 bg-slate-50 border-slate-200 font-bold text-lg focus-visible:ring-primary/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-slate-200 bg-white">
            <Filter size={24} className="text-slate-700" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="overflow-hidden border-none shadow-2xl rounded-[2.5rem] bg-slate-50 group hover:-translate-y-2 transition-all duration-300">
            <CardHeader className="bg-white p-8 flex flex-row items-center gap-6 border-b border-slate-100 relative">
              <div className="absolute top-0 left-0 w-2 h-full medical-gradient" />
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-primary/10 bg-slate-50 shadow-inner">
                <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <CardTitle className="text-2xl font-black text-slate-900 leading-tight">{doctor.name}</CardTitle>
                <div className="flex items-center text-primary mt-2">
                  <Badge className="bg-primary/10 text-primary border-none font-black uppercase tracking-widest text-[10px] px-3 py-1 rounded-full">{doctor.specialty}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center text-slate-700 font-bold gap-3">
                <MapPin size={20} className="text-primary" />
                <span className="text-sm">{doctor.address}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Star className="text-amber-500 fill-amber-500" size={20} />
                  <span className="font-black text-lg text-slate-900">{doctor.rating}</span>
                  <span className="text-slate-400 text-xs ml-1 font-bold lowercase tracking-normal">(120+ reviews)</span>
                </div>
                <div className="text-[10px] font-black py-1.5 px-4 bg-green-600 text-white rounded-full uppercase tracking-widest shadow-lg shadow-green-200">
                  {doctor.availability}
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-8 pt-0">
              <Link href={`/doctors/${doctor.id}`} className="w-full">
                <Button className="w-full medical-gradient rounded-2xl font-black uppercase tracking-widest h-14 text-lg shadow-xl hover:shadow-primary/30 transition-shadow">
                  Book Selection
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {filteredDoctors.length === 0 && (
        <div className="text-center py-20">
          <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-xl font-bold">No doctors found</h3>
          <p className="text-muted-foreground">Try adjusting your search terms or filters.</p>
        </div>
      )}
    </div>
  )
}

import Link from "next/link"
