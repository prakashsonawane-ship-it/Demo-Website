import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 6c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
    title: 'Injection Mould Making',
    description: 'High-precision plastic injection moulds crafted with advanced CNC machining, EDM, and surface treatments for optimal part quality and cycle times.',
    features: ['Multi-cavity moulds', 'Hot runner systems', 'Complex geometries', 'Tight tolerances'],
    color: 'from-blue-600 to-blue-400',
    glow: 'shadow-blue-500/20',
    border: 'border-blue-500/30',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1 1 .03 2.698-1.572 2.498l-4.43-.888a4.5 4.5 0 00-1.8 0l-4.43.888c-1.602.2-2.572-1.498-1.572-2.498L5 14.5" />
      </svg>
    ),
    title: 'Die Casting Moulds',
    description: 'Robust die casting moulds engineered for aluminium, zinc, and magnesium alloys. Designed for high-volume production with superior surface finish.',
    features: ['Aluminium & Zinc dies', 'High-pressure resistant', 'Cooling optimization', 'Long service life'],
    color: 'from-orange-500 to-orange-400',
    glow: 'shadow-orange-500/20',
    border: 'border-orange-500/30',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
    title: 'Prototype Tooling',
    description: 'Rapid prototype moulds and bridge tooling solutions to validate designs before committing to full production tooling. Fast turnaround guaranteed.',
    features: ['Rapid prototyping', 'Soft tooling', 'Bridge production', '5–10 day delivery'],
    color: 'from-purple-600 to-purple-400',
    glow: 'shadow-purple-500/20',
    border: 'border-purple-500/30',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
      </svg>
    ),
    title: 'Composite Moulds',
    description: 'Fibre-reinforced composite moulds and forming tools for aerospace, automotive, and marine applications. Precision layup to final dimension.',
    features: ['Carbon fibre moulds', 'Vacuum infusion', 'Autoclave rated', 'Aerospace grade'],
    color: 'from-teal-600 to-teal-400',
    glow: 'shadow-teal-500/20',
    border: 'border-teal-500/30',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: 'Mould Maintenance & Repair',
    description: 'Expert mould servicing, refurbishment, and repair to extend tool life and maintain production quality. Predictive maintenance programs available.',
    features: ['Preventive maintenance', 'Cavity repair', 'Polishing & texturing', 'Emergency service'],
    color: 'from-green-600 to-green-400',
    glow: 'shadow-green-500/20',
    border: 'border-green-500/30',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: 'CAD/CAM Design',
    description: 'Full-service mould design using the latest CAD/CAM software. From concept to final design with mould flow analysis and DFM review.',
    features: ['3D mould design', 'Mould flow analysis', 'DFM consultation', 'Reverse engineering'],
    color: 'from-rose-600 to-rose-400',
    glow: 'shadow-rose-500/20',
    border: 'border-rose-500/30',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={`group relative bg-gray-900/80 backdrop-blur-sm border ${service.border} rounded-2xl p-6 shadow-xl ${service.glow} hover:shadow-2xl transition-all duration-300 overflow-hidden`}
    >
      {/* Background gradient on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

      {/* Icon */}
      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} text-white mb-4 shadow-lg`}>
        {service.icon}
      </div>

      <h3 className="text-white font-bold text-xl mb-3">{service.title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-5">{service.description}</p>

      <ul className="space-y-2">
        {service.features.map((feat) => (
          <li key={feat} className="flex items-center gap-2 text-gray-300 text-sm">
            <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${service.color} flex-shrink-0`} />
            {feat}
          </li>
        ))}
      </ul>

      <div className={`mt-5 pt-5 border-t border-gray-800`}>
        <button className={`text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent group-hover:underline`}>
          Learn more →
        </button>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="services" className="relative py-24 bg-gray-950 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-blue-950/30 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 mb-6">
            <span className="text-blue-400 text-sm font-medium tracking-wider uppercase">Our Capabilities</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            End-to-End{' '}
            <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
              Mould Solutions
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From initial design to final delivery, we provide comprehensive mould making services
            tailored to your exact specifications and production requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
