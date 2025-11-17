import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary py-12 text-primary-foreground">
      <div className="container px-4">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground">
                <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16v16H4z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 12h16M4 16h16M8 4v16M12 4v16M16 4v16" />
                </svg>
              </div>
              <span className="text-xl font-bold">CAMBO NET</span>
            </div>
            <p className="text-sm text-primary-foreground/80">អាគ្រានាជូកអនុវិន្លទ្ឋភូមិ</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">និយាយទំនាក់ទំនងជាមួយយើង</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+855 96 9508 192</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>cambonet@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>កម្ពុជា / ភ្នំពេញ</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/80">
          <p>© 2025 CAMBO NET. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
