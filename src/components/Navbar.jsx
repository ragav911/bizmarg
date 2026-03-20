export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-xl shadow-primary/5">
      <div className="flex justify-between items-center px-8 py-4 max-w-screen-2xl mx-auto">
        <div className="text-2xl font-black font-headline text-primary tracking-tight">BizMarg</div>
        <div className="hidden md:flex items-center gap-8">
          <a className="text-orange-600 font-bold border-b-2 border-orange-600 transition-all duration-300" href="#">
            Startup Services
          </a>
          <a className="text-slate-600 font-medium hover:text-slate-900 transition-all duration-300" href="#">
            MSME Schemes
          </a>
          <a className="text-slate-600 font-medium hover:text-slate-900 transition-all duration-300" href="#">
            Tax &amp; Compliance
          </a>
          <a className="text-slate-600 font-medium hover:text-slate-900 transition-all duration-300" href="#">
            Resources
          </a>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden lg:block bg-gradient-cta text-white px-6 py-2.5 rounded-lg font-bold text-sm tracking-wide shadow-lg shadow-secondary/20 hover:scale-105 active:scale-95 transition-all">
            Get Free Consultation
          </button>
          <button className="material-symbols-outlined text-primary text-3xl md:hidden">menu</button>
        </div>
      </div>
    </nav>
  )
}
