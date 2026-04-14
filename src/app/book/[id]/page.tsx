"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { Clock, Calendar as CalendarIcon, ChevronRight, Loader2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
]

export default function BookingPage() {
  const { id } = useParams()
  const router = useRouter()
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleBooking = () => {
    if (!date || !selectedSlot) {
      toast.error("Please select both date and time.")
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      toast.success("Appointment booked successfully!")
      router.push("/dashboard/patient")
    }, 2000)
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold mb-2 tracking-tight">Schedule Your Visit</h1>
          <p className="text-muted-foreground text-lg">Select a date and time that works best for you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Step 1: Calendar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="glass-card border-none shadow-2xl rounded-3xl overflow-hidden p-6">
              <CardHeader className="px-2 pt-2">
                <div className="flex items-center gap-3 text-primary mb-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center font-bold">1</div>
                  <CardTitle className="text-2xl">Select Date</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex justify-center p-0 pt-4">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-xl border border-border"
                  disabled={(date) => date < new Date() || date.getDay() === 0}
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* Step 2: Time Slots */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-8"
          >
            <Card className="glass-card border-none shadow-2xl rounded-3xl overflow-hidden p-6">
              <CardHeader className="px-2 pt-2">
                <div className="flex items-center gap-3 text-primary mb-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center font-bold">2</div>
                  <CardTitle className="text-2xl">Available Slots</CardTitle>
                </div>
                {date && (
                  <Badge variant="secondary" className="mt-2 w-fit">
                    <CalendarIcon size={14} className="mr-2" />
                    {date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </Badge>
                )}
              </CardHeader>
              <CardContent className="p-0 pt-6">
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map((slot) => (
                    <Button
                      key={slot}
                      variant={selectedSlot === slot ? "default" : "outline"}
                      className={`h-12 rounded-xl border-primary/10 transition-all font-medium ${
                        selectedSlot === slot 
                        ? "medical-gradient shadow-lg scale-105" 
                        : "hover:border-primary hover:bg-primary/5"
                      }`}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      <Clock size={14} className="mr-2 opacity-50" />
                      {slot.split(' ')[0]}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <AnimatePresence>
              {selectedSlot && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  <Button 
                    className="w-full h-16 text-xl medical-gradient rounded-2xl shadow-xl group"
                    onClick={handleBooking}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin mr-2" />
                    ) : (
                      <>
                        Confirm Booking
                        <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                  <p className="text-center text-sm text-muted-foreground flex items-center justify-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Secure instant confirmation
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
