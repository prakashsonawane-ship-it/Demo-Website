import { motion } from 'framer-motion';

const footerLinks = {
  Services: [
    'Injection Mould Making',
    'Die Casting Moulds',
    'Prototype Tooling',
    'Composite Moulds',
    'Mould Maintenance',
    'CAD/CAM Design',
  ],
  Industries: [
    'Automotive',
    'Medical & Healthcare',
    'Aerospace',
    'Electronics',
    'Consumer Goods',
    'Packaging',
  ],
  Company: [
    'About Us',
    'Our Team',
    'Careers',
    'News & Blog',
    'Case Studies',
    'Contact',
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800/80 relative overflow-hidden">
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                  <path d="M4 4h16v4H4zM4 10h7v10H4zM13 10h7v10h-7z" opacity="0.3"/>
                  <path d="M2 2h20v20H2V2zm2 2v16h16V4H4zm2 2h12v2H6V6zm0 4h4v8H6v-8zm6 0h4v8h-4v-8z"/>
                </svg>
              </div>
              <div>
                <span className="text-white font-bold text-xl">MouldCraft</span>
                <span className="text-blue-400 font-bold text-xl"> Pro</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
              Industry-leading precision mould making solutions since 1987. Serving over 120 countries
              with uncompromising quality and engineering excellence.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {['LinkedIn', 'Twitter', 'YouTube'].map((social) => (
                <motion.button
                  key={social}
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 bg-gray-900 border border-gray-800 hover:border-blue-500/40 rounded-xl flex items-center justify-center text-gray-500 hover:text-blue-400 text-xs font-bold transition-all duration-200"
                >
                  {social.charAt(0)}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-gray-500 hover:text-blue-400 text-sm transition-colors duration-200 text-left">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="py-8 border-t border-gray-800/60">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-white font-bold mb-1">Stay Updated</h4>
              <p className="text-gray-500 text-sm">Industry insights, new capabilities, and company news.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 bg-gray-900 border border-gray-700 focus:border-blue-500 text-white placeholder-gray-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl text-sm whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-gray-800/60 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-600 text-xs">
          <p>© 2025 MouldCraft Pro Ltd. All rights reserved. Registered in England & Wales: 12345678</p>
          <div className="flex gap-6">
            <button className="hover:text-gray-400 transition-colors">Privacy Policy</button>
            <button className="hover:text-gray-400 transition-colors">Terms & Conditions</button>
            <button className="hover:text-gray-400 transition-colors">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
