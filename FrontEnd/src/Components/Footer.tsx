import { Link } from "react-router";
import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <h3 className="text-2xl font-bold">TuitionHub</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/90">
            A platform where guardians find verified tutors and tutors find tuition jobs.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-lg font-semibold">Useful Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/jobs" className="hover:underline">Job Board</Link></li>
            <li><Link to="/blog" className="hover:underline">Blog</Link></li>
            <li><Link to="/signup" className="hover:underline">Become a Tutor</Link></li>
            <li><Link to="/signin" className="hover:underline">Sign In</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-lg font-semibold">Contact Us</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Phone size={16} /> 01700-000000</li>
            <li className="flex items-center gap-2"><Mail size={16} /> support@tuitionhub.com</li>
            <li className="flex items-center gap-2"><MapPin size={16} /> Chattogram, Bangladesh</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 py-4 text-center text-sm">
        © 2026 TuitionHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;