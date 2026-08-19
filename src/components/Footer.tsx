export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Huduma<span className="text-blue-600">ForAll</span>
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed mb-6">
              Simplifying access to Kenyan government services for citizens and non-citizens worldwide.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#audience" className="hover:text-blue-400 transition-colors">Who We Serve</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-sm flex flex-col md:flex-row items-center justify-between">
          <p>© {new Date().getFullYear()} Huduma For All. All rights reserved.</p>
          <p className="mt-2 md:mt-0 text-gray-500 text-xs">Not officially affiliated with Huduma Kenya or the Government of Kenya. We are a private consulting firm.</p>
        </div>
      </div>
    </footer>
  );
}
