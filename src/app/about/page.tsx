import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Badge } from "@/components/ui/badge"
import { Users, Shield, Heart, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="section-padding medical-gradient text-white relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10 text-center">
            <Badge className="mb-4 bg-white/20 hover:bg-white/30 text-white border-none px-4 py-1 rounded-full uppercase tracking-widest font-bold text-[10px]">
              About HealthConnect
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Our Mission is to Provide <br className="hidden md:block"/> Quality Healthcare Accessible to All</h1>
            <p className="max-w-2xl mx-auto text-lg text-blue-100 opacity-90 leading-relaxed">
              We started HealthConnect with a simple goal: to remove the friction between patients and doctors, ensuring that high-quality medical expertise is just a click away.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="section-padding bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">The Values We Live By</h2>
              <div className="w-20 h-1.5 medical-gradient mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <Heart className="text-red-500" />, title: "Patient First", desc: "Every decision we make starts with how it will benefit our patients' health and wellbeing." },
                { icon: <Shield className="text-blue-500" />, title: "Secure & Trusted", desc: "Your medical data is protected with military-grade encryption and strict privacy standards." },
                { icon: <Users className="text-green-500" />, title: "Collaborative Care", desc: "We believe in a holistic approach where patients and doctors work together seamlessly." },
                { icon: <Award className="text-yellow-500" />, title: "Medical Excellence", desc: "We only partner with certified specialists who have proven track records of excellence." }
              ].map((val, i) => (
                <div key={i} className="glass-card p-8 rounded-3xl text-center hover:translate-y-[-5px] transition-all duration-300">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    {val.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="section-padding">
          <div className="container mx-auto px-4 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" 
                  alt="Doctors collaborating" 
                  className="rounded-[40px] shadow-2xl border-8 border-white dark:border-slate-800"
                />
              </div>
              <div className="space-y-6">
                <Badge variant="outline" className="border-primary text-primary px-4 py-1 rounded-full uppercase tracking-widest font-bold text-[10px]">
                  Our Story
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight">Redefining the Medical Experience for the Digital Age</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Founded in 2024, HealthConnect emerged from a realization that legacy scheduling systems were failing both patients and providers. We saw clinics overwhelmed with manual paperwork and patients frustrated by long wait times and double bookings.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Today, we serve thousands of patients every month, providing a platform that handles everything from instant booking and secure medical record storage to real-time notifications and clinic analytics.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div>
                    <h4 className="text-3xl font-bold text-primary">10k+</h4>
                    <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest">Active Patients</p>
                  </div>
                  <div>
                    <h4 className="text-3xl font-bold text-primary">250+</h4>
                    <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest">Partner Clinics</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
