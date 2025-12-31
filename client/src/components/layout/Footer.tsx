import { Hammer } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary rounded-lg">
                <Hammer className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-lg">BuildTech</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Building the future, one brick at a time. Modern construction services for the modern world.
            </p>
          </div>
          
          <div>
            <h3 className="font-heading font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Residential Construction</li>
              <li>Architecture Planning</li>
              <li>Interior Design</li>
              <li>Renovation</li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>About Us</li>
              <li>Careers</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>yelamabhargav@gmail.com</li>
              <li>+91 9963912613</li>
              <li>123 Construction Ave, Visakhapatnam</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          © 2024 BuildTech Construction. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
