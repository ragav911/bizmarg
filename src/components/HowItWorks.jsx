const steps = [
  {
    num: '01',
    icon: 'chat',
    title: 'Consult',
    desc: 'Expert evaluation of your business needs and scheme eligibility.',
    highlight: false,
  },
  {
    num: '02',
    icon: 'app_registration',
    title: 'Register',
    desc: 'Paperless documentation and fast-track entity registration.',
    highlight: false,
  },
  {
    num: '03',
    icon: 'gavel',
    title: 'Compliance',
    desc: 'Ongoing tax, legal, and operational compliance management.',
    highlight: false,
  },
  {
    num: '04',
    icon: 'insights',
    title: 'Scale',
    desc: 'Unlocking funding and government schemes for exponential growth.',
    highlight: true,
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 px-8 bg-surface">
      <div className="max-w-screen-2xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-headline font-bold text-primary mb-4">
            How BizMarg Works
          </h2>
          <p className="text-on-surface-variant">
            Our systematic approach to business growth and compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-primary/10 via-secondary/20 to-primary/10 -z-10"></div>
          {steps.map((step) => (
            <div key={step.num} className="text-center">
              <div
                className={`h-20 w-20 ${step.highlight ? 'bg-secondary border-4 border-secondary-container' : 'bg-white shadow-xl border-4 border-surface-container-high'} rounded-full flex items-center justify-center mx-auto mb-6 relative`}
              >
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold h-6 w-6 rounded-full flex items-center justify-center">
                  {step.num}
                </span>
                <span
                  className={`material-symbols-outlined text-3xl ${step.highlight ? 'text-white' : 'text-primary'}`}
                >
                  {step.icon}
                </span>
              </div>
              <h4 className="font-bold text-primary mb-2">{step.title}</h4>
              <p className="text-xs text-on-surface-variant px-4 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="mt-32 max-w-4xl mx-auto bg-surface-container-highest rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <span className="material-symbols-outlined text-9xl">format_quote</span>
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_1n18kVjzMtUixW9o9sqcTwXLgBN3aHq17YbIRdFZZStXaTkQKYWNNr9N3WtzD0ErtGrvNIZR7p__YhmxGOT-gaCOm8ApSN_j5CLZ4gS3JvBChBNHqGFdg85NMytwLjgg-jkDSeRYNJdvPXGZDmjOCphl7tQiNqzDcJHrrHSgvFpsYxqb6g97uaQTd2kE31rPUeDZTeDsjVq-cPKxkv69TZXlv7b6UQBNOrnQlzo3ftqm0Jj5Sf9zEHlPApapd-rWsAHREzkweiTw"
              alt="Ananya Sharma"
              className="w-32 h-32 rounded-2xl object-cover shadow-lg"
            />
            <div>
              <div className="flex gap-1 text-secondary mb-4">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-xl font-medium text-primary mb-6 italic leading-relaxed">
                "BizMarg was instrumental in getting our ZED certification and PMEGP loan
                processed. Their deep understanding of government portals saved us months of
                paperwork."
              </p>
              <div>
                <h5 className="font-bold text-primary">Ananya Sharma</h5>
                <p className="text-sm text-on-surface-variant">CEO, TechFabric Solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
