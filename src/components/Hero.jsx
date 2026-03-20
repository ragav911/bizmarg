const TRUST_BADGES = [
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4CMj6515A7AcbQY_Vm_ES4_ysGT2iNE6SPXJBBviYTTU-hCJZb5-7WEpE_ZlPH41KcssXCOTEQHfx3BLCh0ec6Q1MuJxOa5uDilWBSehX04smlDArMdVxO-XWHk1M2gNWUqQEJK2YOLGSjNXlrCaMh0sX_klwtiOGyHTHdrSwsYhPPZEyR4ugqSCzgSl14waD6owQIynLIWMGWVHP-8OqCqbMVjzTKI05wBpt84D-lMtwZ5RvxZOj_SIzxDm7awj39KSHMe8b3p0U',
    label: 'Govt of India',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRrWqvuVR7zbvhTuT6fmEJpI_30WDKUj_yI8OoF4A2fuyyWsHweAu7JQccMYzH-Kf_exFz76AbI0YRdEz3a_-pLjXQE5tHb7XR-bKuMLxcsudS2O0BGIE3fK4IqFIOUMhUkfq7AUvHeYAlPpIlW0Tv_-3dcTF66AJJdfO-nVkh-WlFRfWAgu4cpmcOSsZDTzHLfWb_lfT8FOvxeUBcEu7FwWfHXvVeQKTACuofl6BmaZmuL81nIoSahXcb9xyN5Lz4QZ6s8g54Ynf5',
    label: 'MSME Ministry',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqDH3a6YCo4UZnTBX3XzXHX9Yo1zBTwzYFIn_MMUIC4OMXSMw-yN7I__JqifT7Fhb2gDUBPnRvYrbvAJ7qjvD4DdNYupokGF0oXGna6mr9XGjPB1odwzsRHqA50zpvh4X4tSx9TgImq4Ei7YbH9hNkinRFm-kFpH4Whk9BAmED9dR1yUH_cpaCp1wrFRMEIl_7O1vrIqSR-nmrFuU5ilOEP-nydbAT-T23CPh2cDt6atLiJrozgvjk69wfIlCJSHvJVI5V8cp70o_3',
    label: 'Startup India',
  },
]

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-8 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column */}
        <div className="relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-surface-container-highest text-primary text-xs font-bold tracking-widest uppercase mb-6">
            Empowering Digital India
          </span>
          <h1 className="text-5xl lg:text-7xl font-headline font-extrabold text-primary leading-tight tracking-tight mb-8">
            Empowering Startups &amp; MSMEs to{' '}
            <span className="text-secondary">Scale</span> with Confidence
          </h1>
          <p className="text-lg text-on-surface-variant max-w-xl mb-10 leading-relaxed">
            Comprehensive solutions for business registrations, tax compliance, government funding,
            and central schemes—engineered to fuel your entrepreneurial journey.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-gradient-cta text-white px-8 py-4 rounded-lg font-bold text-lg shadow-xl shadow-secondary/30 hover:scale-105 active:scale-95 transition-all">
              Get Free Consultation
            </button>
            <button className="bg-white text-primary border border-outline-variant px-8 py-4 rounded-lg font-bold text-lg hover:bg-surface-container-low transition-all">
              Explore Schemes
            </button>
          </div>

          {/* Trust Badges */}
          <div className="mt-16 flex flex-wrap items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {TRUST_BADGES.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2">
                <img src={badge.src} alt="" className="h-10 w-auto" />
                <span className="text-[10px] font-bold uppercase tracking-tighter w-20">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="relative">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary-container/10 rounded-full blur-3xl"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 aspect-video bg-surface-container-high">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDycOx4LztKVaOZKGFhw9_vwx1Cp4562WVGmU-mFNybwQk5QIXSv8XPsoevm_KPzz9eQ0QGOR28JE1E_gXpMMPyAY2j3Zj4itLiz-_OfNWpvgedGdxZYxTq3walz2fGD8-QxDjEUG8GhryF3XeaC3wLrNhkNo3Nj08gXbuEqCPwMjPDq-s0-h0xs66mcQyslLO3Iaxp1jVXzfiZGUtFxE0XZNERoNblySdUuzmvTxGJ-Ki04dAf4FyafLON4EUeY9GBMHDZySypH4JO"
              alt="Professional consultants meeting in modern office"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Trust Stats Floating Card */}
          <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-2xl border border-surface-container-high flex items-center gap-4">
            <div className="h-12 w-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined font-bold">trending_up</span>
            </div>
            <div>
              <div className="text-2xl font-black text-primary leading-tight">5,000+</div>
              <div className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">
                Startups Supported
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
