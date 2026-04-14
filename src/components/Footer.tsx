import Link from "next/link"
import { Hospital, Mail, MapPin, Phone } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-auto">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-primary rounded-lg text-white shadow-lg">
                <Hospital size={24} />
              </div>
              <span className="font-black text-2xl tracking-tight text-slate-950">
                Health<span className="text-primary italic">Connect</span>
              </span>
            </div>
            <p className="text-slate-600 text-lg font-bold leading-relaxed">
              Leading the way in digital healthcare solutions. Providing modern, clear appointment scheduling for clinics and patients.
            </p>
          </div>

          <div>
            <h3 className="font-black text-sm uppercase tracking-widest text-slate-900 mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-slate-700 font-bold">
              <li><Link href="/doctors" className="hover:text-primary transition-colors">Find a Doctor</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-sm uppercase tracking-widest text-slate-900 mb-6">For Doctors</h3>
            <ul className="space-y-4 text-sm text-slate-700 font-bold">
              <li><Link href="#" className="hover:text-primary transition-colors">Join as Doctor</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Dashboard</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Staff Resources</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-sm uppercase tracking-widest text-slate-900 mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-slate-700 font-bold">
              <li className="flex items-start space-x-2">
                <MapPin size={20} className="text-primary shrink-0" />
                <span>123 Medical Plaza, Health City, HC 56789</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={20} className="text-primary shrink-0" />
                <span>+1 (555) 000-HEALTH</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={20} className="text-primary shrink-0" />
                <span>support@healthconnect.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] font-black tracking-widest uppercase text-slate-500">
          <p>© {new Date().getFullYear()} HEALTHCONNECT INC. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <Link href="#" className="hover:text-primary transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-primary transition-colors">LinkedIn</Link>
            <Link href="#" className="hover:text-primary transition-colors">Facebook</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
