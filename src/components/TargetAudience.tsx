import { motion } from 'motion/react';
import { Users, Globe2, PlaneLanding } from 'lucide-react';

export default function TargetAudience() {
  return (
    <section id="audience" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-green-600 uppercase tracking-wider mb-3">
              Who We Serve
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Tailored support for every situation
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Whether you are in Nairobi, living abroad, or planning to move to Kenya, our services are structured to meet your specific requirements securely and transparently.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Local Citizens</h4>
                  <p className="text-gray-600">Save time and avoid queues. We help Kenyans navigate domestic services from KRA returns to business registrations quickly.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                    <Globe2 className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Kenyans in Diaspora</h4>
                  <p className="text-gray-600">Manage your affairs back home securely. We handle passport renewals, property searches, and civil registrations on your behalf.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                    <PlaneLanding className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Expatriates & Foreigners</h4>
                  <p className="text-gray-600">Smooth transition into Kenya. We assist with alien ID cards, work permits, visas, and investment registrations.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-green-500 opacity-10" />
              <img 
                src="https://images.unsplash.com/photo-1548705085-101177834f47?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Nairobi Skyline" 
                className="w-full h-full object-cover mix-blend-multiply opacity-90"
              />
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-blue-600 rounded-3xl -z-10 blur-2xl opacity-50" />
              <div className="absolute -top-6 -right-6 w-48 h-48 bg-green-500 rounded-3xl -z-10 blur-2xl opacity-50" />
              
              {/* Stats overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/50">
                <div className="grid grid-cols-2 gap-4 divide-x divide-gray-200">
                  <div className="px-2">
                    <p className="text-3xl font-bold text-gray-900 mb-1">5k+</p>
                    <p className="text-sm font-medium text-gray-600">Clients Assisted</p>
                  </div>
                  <div className="px-4">
                    <p className="text-3xl font-bold text-gray-900 mb-1">99%</p>
                    <p className="text-sm font-medium text-gray-600">Success Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
