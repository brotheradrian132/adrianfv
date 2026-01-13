
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-icons text-primary text-4xl">construction</span>
              <span className="font-display font-bold text-2xl text-white tracking-tight">LIFEBUILD</span>
            </div>
            <p className="text-sm leading-loose mb-8">
              Professional construction and excavation services in Bayswater North, VIC. Dedicated to quality, safety, and unwavering customer satisfaction.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300">
                <span className="sr-only">Facebook</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300">
                <span className="sr-only">Instagram</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465C9.673 2.013 10.03 2 12.315 2zm-1.056 1.578c-2.583 0-2.887.01-3.901.056-.96.044-1.48.206-1.83.34-.457.177-.783.388-1.127.732-.344.344-.555.67-.732 1.127-.135.35-.296.87-.34 1.83-.046 1.014-.056 1.318-.056 3.901v.478c0 2.583.01 2.887.056 3.901.044.96.206 1.48.34 1.83.177.457.388.783.732 1.127.344.344.67.555 1.127.732.35.135.87.296 1.83.34 1.014.046 1.318.056 3.901.056h.478c2.583 0 2.887-.01 3.901-.056.96-.044 1.48-.206 1.83-.34.457-.177.783-.388 1.127-.732.344-.344.555-.67.732-1.127.135-.35.296-.87.34-1.83.046-1.014.056-1.318.056-3.901v-.478c0-2.583-.01-2.887-.056-3.901-.044-.96-.206-1.48-.34-1.83-.177-.457-.388-.783-.732-1.127-.344-.344-.67-.555-1.127-.732-.35-.135-.87-.296-1.83-.34-1.014-.046-1.318-.056-3.901-.056h-.478zm6.524 1.638c.676 0 1.226.55 1.226 1.226 0 .676-.55 1.226-1.226 1.226-.676 0-1.226-.55-1.226-1.226 0-.676.55-1.226 1.226-1.226zM12.32 8.358a5.157 5.157 0 110 10.314 5.157 5.157 0 010-10.314zm0 1.578a3.579 3.579 0 100 7.158 3.579 3.579 0 000-7.158z" fillRule="evenodd"></path>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-8 uppercase tracking-widest text-xs">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Bulk Excavation</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Custom Home Building</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Structural Renovations</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Decks & Pergolas</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Retaining Walls</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-display font-bold mb-8 uppercase tracking-widest text-xs">Contact Information</h4>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="material-icons text-primary mt-1">location_on</span>
                  <span className="text-sm leading-relaxed">Bayswater North, VIC 3153<br/>Melbourne, Australia</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-icons text-primary mt-1">phone</span>
                  <a href="tel:0400123456" className="text-sm hover:text-white transition-colors">0400 123 456</a>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="material-icons text-primary mt-1">email</span>
                  <a href="mailto:info@lifebuild.com.au" className="text-sm hover:text-white transition-colors">info@lifebuild.com.au</a>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-icons text-primary mt-1">schedule</span>
                  <span className="text-sm leading-relaxed">Mon - Fri: 7:00 AM - 5:00 PM<br/>Sat: By Appointment Only</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-gray-500">
          <p>© {currentYear} Lifebuild Construction Group. All rights reserved.</p>
          <div className="flex space-x-10 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
