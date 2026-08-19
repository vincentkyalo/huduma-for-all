import { motion } from 'motion/react';
import { 
  Building2, 
  IdCard, 
  Landmark, 
  FileCheck2, 
  GraduationCap, 
  Car 
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Identity & Immigration',
      description: 'Assistance with Passport applications, renewals, eID cards, and visas for non-Kenyans.',
      icon: IdCard,
    },
    {
      title: 'Business Registration',
      description: 'Company incorporation, business name registration, and compliance on the eCitizen platform.',
      icon: Building2,
    },
    {
      title: 'KRA & Taxation',
      description: 'PIN registration, tax compliance certificates, and guided tax return filing assistance.',
      icon: Landmark,
    },
    {
      title: 'NTSA Services',
      description: 'Driving license renewals, vehicle registration, logbook transfers, and vehicle search.',
      icon: Car,
    },
    {
      title: 'Civil Registration',
      description: 'Birth and death certificates, marriage certificates, and single status letters.',
      icon: FileCheck2,
    },
    {
      title: 'Education & HELB',
      description: 'HELB compliance certificates, KNEC replacements, and other educational verifications.',
      icon: GraduationCap,
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3">
            Our Services
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive assistance for all government needs
          </h3>
          <p className="text-lg text-gray-600">
            We navigate the bureaucracy so you don't have to. Our experts provide end-to-end support for a wide range of official services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all group"
            >
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <service.icon className="w-7 h-7 text-gray-700 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700">
                Learn more
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
