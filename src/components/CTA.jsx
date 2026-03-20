export default function CTA() {
  return (
    <section className="py-24 px-8 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-surface-container">
        <div className="absolute top-0 right-0 w-[50%] h-full bg-primary/5 -skew-x-12 transform origin-top-right"></div>
      </div>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-primary mb-8 leading-tight">
          Ready to build your legacy?
        </h2>
        <p className="text-xl text-on-surface-variant mb-12 max-w-2xl mx-auto">
          Join thousands of entrepreneurs who trust BizMarg for their compliance and growth
          strategy. Your first consultation is on us.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="w-full sm:w-auto bg-gradient-cta text-white px-10 py-5 rounded-xl font-bold text-xl shadow-2xl shadow-secondary/40 hover:scale-105 active:scale-95 transition-all">
            Schedule Free Consultation
          </button>
          <a
            href="#"
            className="flex items-center gap-2 font-bold text-primary hover:text-secondary transition-colors group"
          >
            <span className="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform">
              phone_in_talk
            </span>
            Talk to an Expert
          </a>
        </div>
      </div>
    </section>
  )
}
