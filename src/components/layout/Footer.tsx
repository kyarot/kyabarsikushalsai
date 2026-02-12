import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-4 group cursor-default">
              <div className="w-6 h-6 rounded bg-white flex items-center justify-center text-black font-mono font-bold group-hover:rotate-12 transition-transform text-[10px]">
                K
              </div>
              <span className="text-white font-mono text-xs tracking-widest uppercase font-bold">Kushal Sai</span>
            </div>
            <p className="text-white/40 text-[10px] font-mono uppercase tracking-widest">
              Building the future, one pixel at a time.
            </p>
          </div>

          <div className="flex gap-8">
            {[
              { icon: Github, href: "https://github.com/kyarot" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/kyabarsikushalsai/" },
              { icon: Twitter, href: "https://twitter.com/kyarot" },
              { icon: Mail, href: "mailto:kyabarsikushalsai@gmail.com" }
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/20 hover:text-white transition-colors"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          <div className="text-white/20 text-[10px] font-mono tracking-widest uppercase text-center md:text-right">
            © {currentYear} ALL RIGHTS RESERVED <br />
            DESIGNED & BUILT BY K KUSHAL SAI
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
