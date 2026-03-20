const schemes = [
  {
    badge: 'Priority Access',
    icon: 'verified',
    title: 'ZED Certification',
    desc: 'Zero Defect Zero Effect (ZED) model. Improve productivity, quality and environmental consciousness while gaining edge in government procurements.',
    statLabel: 'Grant Up To',
    statValue: '₹5 Lakhs',
    cta: 'Apply Now',
    gradient: 'bg-gradient-to-br from-secondary/50 to-primary-container/50',
  },
  {
    badge: 'Financial Aid',
    icon: 'account_balance_wallet',
    title: 'PMEGP Support',
    desc: "Prime Minister's Employment Generation Programme. Credit-linked subsidy scheme for setting up new micro-enterprises in non-farm sectors.",
    statLabel: 'Subsidy Up To',
    statValue: '35%',
    cta: 'Check Eligibility',
    gradient: 'bg-gradient-to-br from-primary-container/50 to-secondary/50',
  },
]

export default function FeaturedSchemes() {
  return (
    <section className="py-24 px-8 bg-primary">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-headline font-bold text-white mb-4">
              Featured Flagship Schemes
            </h2>
            <p className="text-primary-container max-w-xl">
              Direct access to government initiatives designed to provide financial relief and
              operational excellence for your business.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-white font-bold border-b-2 border-secondary pb-1 hover:text-secondary transition-all">
            View All Schemes{' '}
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {schemes.map((scheme) => (
            <div
              key={scheme.title}
              className={`relative group overflow-hidden rounded-2xl p-1 ${scheme.gradient}`}
            >
              <div className="bg-primary-container h-full rounded-2xl p-8 transition-transform duration-500 group-hover:scale-[0.99]">
                <div className="flex justify-between items-start mb-12">
                  <div className="px-4 py-1 rounded-full bg-secondary/20 text-secondary text-[10px] font-black uppercase tracking-widest border border-secondary/30">
                    {scheme.badge}
                  </div>
                  <span className="material-symbols-outlined text-white opacity-40">
                    {scheme.icon}
                  </span>
                </div>
                <h3 className="text-3xl font-headline font-bold text-white mb-4">{scheme.title}</h3>
                <p className="text-primary-container text-sm mb-8 leading-relaxed">{scheme.desc}</p>
                <div className="flex items-center gap-6">
                  <div className="text-white">
                    <div className="text-xs text-primary-container uppercase font-bold mb-1">
                      {scheme.statLabel}
                    </div>
                    <div className="text-xl font-black">{scheme.statValue}</div>
                  </div>
                  <div className="h-10 w-[1px] bg-white/10"></div>
                  <button className="bg-white text-primary px-6 py-2 rounded-lg font-bold text-sm hover:bg-secondary hover:text-white transition-all">
                    {scheme.cta}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
