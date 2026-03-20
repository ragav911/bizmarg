const services = [
  {
    colSpan: 'md:col-span-8',
    className: 'bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-300 group',
    icon: 'rocket_launch',
    iconBg: 'h-14 w-14 bg-primary/5 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300',
    arrowIcon: true,
    title: 'Startup Services',
    titleClass: 'text-2xl font-bold text-primary mb-4',
    desc: 'End-to-end guidance from ideation to entity formation. Private Limited, LLPs, and One Person Company registrations with legal structures optimized for fundraising.',
    tags: ['DPIIT Recognition', 'Pitch Decks', 'IPR Filing'],
  },
  {
    colSpan: 'md:col-span-4',
    className: 'bg-gradient-signature p-8 rounded-2xl shadow-xl text-white hover:scale-[1.01] transition-all group',
    icon: 'payments',
    iconBg: 'h-14 w-14 bg-white/10 rounded-xl flex items-center justify-center mb-6',
    title: 'Funding Support',
    titleClass: 'text-2xl font-bold mb-4',
    desc: 'Navigating the capital landscape through bank loans, angel networks, and venture capital readiness programs.',
    listItems: ['Series A Readiness', 'Debt Financing'],
  },
  {
    colSpan: 'md:col-span-4',
    className: 'bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all group border-t-4 border-secondary',
    icon: 'account_balance',
    iconBg: 'h-14 w-14 bg-secondary/5 rounded-xl flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-all',
    title: 'MSME & Govt Schemes',
    titleClass: 'text-xl font-bold text-primary mb-4',
    desc: 'Unlock government subsidies, grants, and specialized certifications tailored for medium and small enterprises.',
    cta: 'View 50+ Schemes',
  },
  {
    colSpan: 'md:col-span-4',
    className: 'bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all group',
    icon: 'verified_user',
    iconBg: 'h-14 w-14 bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-6',
    title: 'Tax & Compliance',
    titleClass: 'text-xl font-bold text-primary mb-4',
    desc: 'Automated and manual oversight for GST, Income Tax filings, and annual ROC compliance to keep you audit-ready.',
  },
  {
    colSpan: 'md:col-span-4',
    className: 'bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all group',
    icon: 'assignment',
    iconBg: 'h-14 w-14 bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-6',
    title: 'Business Registrations',
    titleClass: 'text-xl font-bold text-primary mb-4',
    desc: 'Fast-tracked licensing including FSSAI, Import-Export Code (IEC), Professional Tax, and Shops & Establishments.',
  },
]

export default function Services() {
  return (
    <section className="py-24 px-8 bg-surface-container-low">
      <div className="max-w-screen-2xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-headline font-bold text-primary mb-4">Our Expertise</h2>
          <p className="text-on-surface-variant max-w-2xl">
            Tailored services designed to handle the complexity of legalities so you can focus on
            building your vision.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {services.map((s) => (
            <div key={s.title} className={`${s.colSpan} ${s.className}`}>
              <div className={s.colSpan === 'md:col-span-8' ? 'flex justify-between items-start mb-6' : ''}>
                <div className={s.iconBg}>
                  <span className="material-symbols-outlined text-3xl">{s.icon}</span>
                </div>
                {s.arrowIcon && (
                  <span className="material-symbols-outlined text-outline-variant group-hover:text-primary">
                    arrow_outward
                  </span>
                )}
              </div>
              {!s.arrowIcon && <div className="mb-6"></div>}
              <h3 className={s.titleClass}>{s.title}</h3>
              <p className={`${s.colSpan === 'md:col-span-4' && s.listItems ? 'text-primary-container text-sm leading-relaxed mb-6' : 'text-on-surface-variant mb-6'} ${s.colSpan === 'md:col-span-8' ? '' : 'text-sm'}`}>
                {s.desc}
              </p>
              {s.tags && (
                <div className="flex flex-wrap gap-3">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-surface-container-high rounded-full text-xs font-bold text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {s.listItems && (
                <ul className="space-y-3">
                  {s.listItems.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <span className="material-symbols-outlined text-xs">check_circle</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {s.cta && (
                <button className="text-secondary font-bold text-sm flex items-center gap-2">
                  {s.cta}{' '}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
