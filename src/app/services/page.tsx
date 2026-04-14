import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Badge } from "@/components/ui/badge"
import { Stethoscope, Activity, Eye, Heart, Brain, Bone, Thermometer, FlaskConical } from "lucide-react"

const services = [
  { icon: <Stethoscope size={24} className="text-blue-500" />, name: "General Medicine", desc: "Routine checkups, flu shots, and overall health management for all age groups." },
  { icon: <Heart size={24} className="text-red-500" />, name: "Cardiology", desc: "Advanced heart health diagnostics, ECG, and cardiovascular management." },
  { icon: <Brain size={24} className="text-purple-500" />, name: "Neurology", desc: "Expert care for neurological disorders, migraines, and nervous system health." },
  { icon: <Bone size={24} className="text-orange-500" />, name: "Orthopedics", desc: "Treatment for bone fractures, joint pain, and sports-related injuries." },
  { icon: <Activity size={24} className="text-green-500" />, name: "Pediatrics", desc: "Specialized healthcare for infants, children, and adolescents." },
  { icon: <Eye size={24} className="text-cyan-500" />, name: "Ophthalmology", desc: "Comprehensive eye exams, vision correction, and surgical procedures." },
  { icon: <Thermometer size={24} className="text-yellow-500" />, name: "Dermatology", desc: "Diagnosis and treatment of skin, hair, and nail conditions." },
  { icon: <FlaskConical size={24} className="text-indigo-500" />, name: "Laboratory", desc: "State-of-the-art diagnostic testing and clinical laboratory services." }
]

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Header Section */}
        <section className="bg-slate-50 dark:bg-slate-900/50 py-20">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4 bg-primary/10 text-primary border-none px-4 py-1 rounded-full uppercase tracking-widest font-bold text-[10px]">
              Our Expertise
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Comprehensive Medical Services</h1>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
              We provide a wide range of medical specialties and support services to ensure you and your family receive the best possible care under one roof.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, i) => (
                <div key={i} className="group glass-card p-8 rounded-3xl hover:border-primary/20 hover:shadow-2xl transition-all duration-500">
                  <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:medical-gradient group-hover:text-white transition-all duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{service.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="section-padding bg-slate-900 text-white overflow-hidden">
          <div className="container mx-auto px-4 relative">
             <div className="absolute -top-24 -right-24 w-64 h-64 medical-gradient rounded-full blur-[120px] opacity-30" />
             <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20" />
             
             <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">Patient-Centered Digital Healthcare</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left pt-6">
                  {[
                    { title: "Instant Booking", desc: "No more phone tags. Book your appointment in less than 30 seconds." },
                    { title: "Telehealth Options", desc: "Consult with our specialists from the comfort of your home." },
                    { title: "Secure Records", desc: "Access your prescriptions and medical history anywhere, anytime." }
                  ].map((feat, i) => (
                    <div key={i} className="space-y-4">
                      <div className="w-10 h-1 bg-primary rounded-full" />
                      <h4 className="text-xl font-bold">{feat.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
