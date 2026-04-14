"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { 
  Calendar, 
  ShieldCheck, 
  Clock, 
  Star, 
  ArrowRight,
  UserPlus,
  Search,
  CheckCircle2,
  Hospital
} from "lucide-react"
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card"

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const features = [
    {
      title: "Real-time Booking",
      desc: "Instantly book or reschedule appointments with real-time slot availability.",
      icon: <Calendar className="text-blue-500" />
    },
    {
      title: "Secure Health Records",
      desc: "Your medical data is encrypted and protected with industry-standard protocols.",
      icon: <ShieldCheck className="text-green-500" />
    },
    {
      title: "Zero Waiting Time",
      desc: "Smart scheduling algorithms minimize patient queues and waiting periods.",
      icon: <Clock className="text-purple-500" />
    }
  ]

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 pt-20 pb-32">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div {...fadeInUp}>
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-primary uppercase bg-primary/10 rounded-full">
                Healthcare Simplified
              </span>
              <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 leading-tight">
                Modern Healthcare <br />
                <span className="text-primary italic">At Your Fingertips</span>
              </h1>
              <p className="mt-8 text-xl text-slate-700 max-w-2xl mx-auto font-bold leading-relaxed">
                Skip the waiting room. Connect with top-rated doctors and manage your appointments with our intuitive, secure platform.
              </p>
            </motion.div>

            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/doctors">
                <Button size="lg" className="h-14 px-10 text-lg medical-gradient rounded-full shadow-xl group font-bold">
                  Find a Doctor 
                  <Search size={20} className="ml-2 group-hover:scale-110 transition-transform" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="h-14 px-10 text-lg rounded-full glass-card font-bold border-slate-200">
                  Learn More
                </Button>
              </Link>
            </motion.div>

            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.4 }}
              className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm font-black uppercase tracking-widest text-slate-500"
            >
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="text-green-600" size={18} />
                <span>Verified Doctors</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="text-green-600" size={18} />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="text-green-600" size={18} />
                <span>Secure Data</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="text-green-600" size={18} />
                <span>Instant Updates</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-slate-900">Why Choose HealthConnect?</h2>
            <p className="text-lg text-slate-600 font-bold">We combine cutting-edge technology with medical expertise to provide a seamless patient experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="h-full border-none shadow-2xl bg-slate-50 rounded-3xl overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 medical-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardHeader className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg mb-6 text-3xl">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-2xl font-black">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-0">
                    <p className="text-slate-600 leading-relaxed font-bold text-lg">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 medical-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100 uppercase text-[10px] tracking-widest font-black">Specialist Doctors</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10k+</div>
              <div className="text-blue-100 uppercase text-[10px] tracking-widest font-black">Happy Patients</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-100 uppercase text-[10px] tracking-widest font-black">Clinics Linked</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-blue-100 uppercase text-[10px] tracking-widest font-black">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding overflow-hidden relative">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto glass-card p-12 rounded-3xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Hospital size={120} />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold">Ready to take control of your health?</h2>
            <p className="text-lg text-muted-foreground">Register today and book your first appointment in less than 2 minutes.</p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link href="/register">
                <Button size="lg" className="medical-gradient h-14 px-8 rounded-full">
                  Get Started for Free
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="h-14 px-8 rounded-full">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
