const quickLinks = ['About Us', 'MSME Schemes', 'Startup Services', 'Newsletter']
const legalLinks = ['Privacy Policy', 'Terms of Service', 'Contact Support', 'WhatsApp Support']

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 antialiased">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-20 max-w-screen-2xl mx-auto">
        {/* Brand */}
        <div className="col-span-1">
          <div className="text-xl font-bold text-white font-headline mb-6">BizMarg</div>
          <p className="text-sm leading-relaxed mb-8 text-slate-400">
            BizMarg Digital Consultancy provides specialized services in business registration,
            MSME schemes, and strategic compliance for modern Indian startups.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="h-10 w-10 bg-slate-900 rounded-lg flex items-center justify-center hover:bg-secondary hover:text-white transition-all"
            >
              <span className="material-symbols-outlined text-lg">public</span>
            </a>
            <a
              href="#"
              className="h-10 w-10 bg-slate-900 rounded-lg flex items-center justify-center hover:bg-secondary hover:text-white transition-all"
            >
              <span className="material-symbols-outlined text-lg">mail</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-8 uppercase tracking-widest text-xs">
            Quick Links
          </h4>
          <ul className="space-y-4">
            {quickLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-slate-400 hover:text-orange-400 hover:translate-x-1 transition-all inline-block"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal & Support */}
        <div>
          <h4 className="text-white font-semibold mb-8 uppercase tracking-widest text-xs">
            Legal &amp; Support
          </h4>
          <ul className="space-y-4">
            {legalLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-slate-400 hover:text-orange-400 hover:translate-x-1 transition-all inline-block"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-semibold mb-8 uppercase tracking-widest text-xs">
            Stay Informed
          </h4>
          <p className="text-xs text-slate-500 mb-6">
            Get the latest updates on new government schemes and compliance deadlines.
          </p>
          <div className="relative">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full bg-slate-900 border-none rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-secondary transition-all text-slate-300 outline-none"
            />
            <button className="absolute right-2 top-2 h-8 w-8 bg-secondary text-white rounded flex items-center justify-center hover:bg-orange-600">
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar — Bug fixed: md:flex-row (was md:row in original) */}
      <div className="border-t border-slate-900 py-8 px-12 max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-xs text-slate-500">
          © 2024 BizMarg Digital Consultancy. All rights reserved.
        </div>
        <div className="flex gap-8 text-xs font-medium uppercase tracking-tighter">
          <span className="text-slate-500">CIN: U74999DL2024PTC123456</span>
          <span className="text-slate-500">GSTIN: 07AAACB1234A1Z5</span>
        </div>
      </div>
    </footer>
  )
}
