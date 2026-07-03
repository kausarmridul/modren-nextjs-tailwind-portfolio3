import { Heart } from "lucide-react";
import { footerSocialLinks } from "./../../../app/assets";
const Footer = () => {
  return (
    <footer className="border-t bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 py-12">
      <div className="w-[80%] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a
            href="#home"
            data-aos="fade-right"
            data-aos-delay="200"
            className="text-xl font-bold text-indigo-700"
          >
            {"<Dev/>"}
          </a>
          <div className="flex items-center gap-4">
            {footerSocialLinks.map((social) => (
              <a
                key={social.id}
                data-aos="zoom-in"
                data-aos-delay={social.id * 200}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white dark:bg-gray-800 shadow-md flex items-center justify-center text-muted-foreground hover:text-blue-500 transition-colors duration-200"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <p
            data-aos="fade-left"
            data-aos-delay="200"
            className="text-sm text-muted-foreground flex items-center gap-1"
          >
            Made with{" "}
            <Heart className="w-4 h-4 text-destructive fill-destructive" /> by
            Hello {"<Dev/>"}
          </p>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-300 dark:border-gray-800 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Hello {"<Dev/>"}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
