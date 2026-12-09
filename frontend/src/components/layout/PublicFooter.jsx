import { Compass, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PublicFooter() {
  return (
    <footer className="bg-navy-950 text-navy-300 border-t border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-brand-600 flex items-center justify-center">
            <Compass className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-display font-bold text-white">FindIt AI</p>
            <p className="text-xs text-navy-300">
              Autonomous Multi-Agent Lost &amp; Found Recovery Platform
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Confidential Verification Protected
          </span>
          <Link to="/login" className="hover:text-white transition-colors">
            Student Sign In
          </Link>
          <Link to="/register" className="hover:text-white transition-colors">
            Register
          </Link>
        </div>
      </div>
    </footer>
  );
}
