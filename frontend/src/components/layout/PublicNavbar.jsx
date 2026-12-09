import { Link } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function PublicNavbar() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [open, setOpen] = useState(false);

  const dashboardHref = isAdmin ? '/admin' : '/dashboard';

  return (
    <header className="sticky top-0 z-40 bg-navy-950/95 backdrop-blur border-b border-navy-800/80 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-sm">
            <Compass className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="font-display font-bold text-lg tracking-tight">FindIt AI</span>
            <span className="hidden sm:inline-block ml-2 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-200 border border-brand-400/30">
              Agentic Platform
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-navy-200">
          <a href="/#problem" className="hover:text-white transition-colors">
            Why FindIt AI
          </a>
          <a href="/#agents" className="hover:text-white transition-colors">
            AI Agents
          </a>
          <a href="/#how-it-works" className="hover:text-white transition-colors">
            Workflow
          </a>
          <a href="/#features" className="hover:text-white transition-colors">
            Security
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <Link
              to={dashboardHref}
              className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-sm font-semibold text-white transition-colors"
            >
              Open Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg text-sm font-medium text-navy-100 hover:text-white hover:bg-navy-800 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-sm font-semibold text-white shadow-sm transition-colors"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg text-navy-200 hover:text-white hover:bg-navy-800"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-navy-800 bg-navy-950 px-4 py-4 space-y-3 text-sm">
          <a href="/#problem" onClick={() => setOpen(false)} className="block text-navy-200 hover:text-white">
            Why FindIt AI
          </a>
          <a href="/#agents" onClick={() => setOpen(false)} className="block text-navy-200 hover:text-white">
            AI Agents
          </a>
          <a href="/#how-it-works" onClick={() => setOpen(false)} className="block text-navy-200 hover:text-white">
            Workflow
          </a>
          <div className="pt-2 border-t border-navy-800 flex flex-col gap-2">
            {isAuthenticated ? (
              <Link
                to={dashboardHref}
                onClick={() => setOpen(false)}
                className="w-full text-center px-4 py-2 rounded-lg bg-brand-600 font-semibold text-white"
              >
                Open Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="w-full text-center px-4 py-2 rounded-lg border border-navy-700 text-white"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="w-full text-center px-4 py-2 rounded-lg bg-brand-600 font-semibold text-white"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
