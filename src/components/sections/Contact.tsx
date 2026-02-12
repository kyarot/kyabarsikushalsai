import { motion, AnimatePresence } from "framer-motion";
import { Mail, Linkedin, Github, Send, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import GradientText from "../animations/GradientText";
import { Keyboard } from "../ui/keyboard";

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/kyabarsikushalsai/", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/kyarot", label: "GitHub" },
  { icon: Mail, href: "mailto:kyabarsikushalsai@gmail.com", label: "Email" }
];

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [activeField, setActiveField] = useState<'name' | 'email' | 'message'>('message');

  const getKeyboardProps = () => {
    switch (activeField) {
      case 'name': return { value: name, onChange: setName };
      case 'email': return { value: email, onChange: setEmail };
      case 'message': return { value: message, onChange: setMessage };
      default: return { value: message, onChange: setMessage };
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "c5a888d4-5d40-4301-bd84-a75fb85bf038",
          name: name,
          email: email,
          message: message,
          subject: `New Messaging from ${name} via Portfolio`,
          from_name: "Portfolio Contact Form",
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormState('success');
        setName("");
        setEmail("");
        setMessage("");
      } else {
        console.error("Form submission failed:", result);
        setFormState('idle');
        alert("Something went wrong. Please try again or contact me directly via email.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setFormState('idle');
      alert("Network error. Please check your connection and try again.");
    }
  };

  return (
    <>
      {/* Main Contact Section */}
      <section id="contact" className="pt-8 pb-32 relative bg-black">
        <div className="container relative z-10 px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20 max-w-2xl mx-auto"
          >
            <span className="text-white/40 font-mono text-xs mb-4 block uppercase tracking-[0.3em]">// get in touch</span>
            <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-8 tracking-tighter uppercase flex items-center justify-center flex-wrap gap-x-4">
              <GradientText
                colors={["#545454", "#adadad", "#ffffff"]}
                animationSpeed={3}
                showBorder={false}
                className="inline-block"
              >
                Let's
              </GradientText>
              <span className="text-white/40">Connect</span>
            </h2>
            <div className="h-1 w-12 bg-white/20 mx-auto" />
          </motion.div>

          {/* Contact Form - Minimal Width */}
          <div className="max-w-2xl mx-auto space-y-12">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 pb-40 relative z-10">
              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-6">
                      <Send className="w-8 h-8 text-black" />
                    </div>
                    <h3 className="text-2xl font-bold font-mono text-white mb-2 uppercase">Message Transmitted</h3>
                    <p className="text-white/60">I'll get back to you sooner than you think.</p>
                    <Button
                      variant="outline"
                      onClick={() => setFormState('idle')}
                      className="mt-8 border-white/20 text-white hover:bg-white hover:text-black rounded-full px-8"
                    >
                      Reset Form
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-8"
                  >
                    {/* Name and Email Row */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1">Name</label>
                        <Input
                          placeholder="Your Name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          onFocus={() => setActiveField('name')}
                          className="bg-white/5 border-white/10 text-white h-14 rounded-xl focus-visible:ring-1 focus-visible:ring-white transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1">Email</label>
                        <Input
                          type="email"
                          placeholder="Your Email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onFocus={() => setActiveField('email')}
                          className="bg-white/5 border-white/10 text-white h-14 rounded-xl focus-visible:ring-1 focus-visible:ring-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Message Section */}
                    <div className="space-y-4">
                      <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1">Message</label>

                      {/* Message Textarea */}
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onFocus={() => setActiveField('message')}
                        placeholder="Type using keyboard below..."
                        className="w-full bg-black/40 border-white/10 text-white min-h-[60px] rounded-xl focus-visible:ring-1 focus-visible:ring-white transition-all p-3 resize-none text-sm font-mono"
                      />


                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="w-full h-16 bg-white text-black hover:bg-white/90 rounded-xl text-sm font-bold tracking-widest uppercase transition-all"
                      disabled={formState === 'submitting'}
                    >
                      {formState === 'submitting' ? 'TRANSMITTING...' : 'SEND MESSAGE'}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Keyboard Section - Floating above the form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative -mt-32 z-50 flex justify-center px-4"
            >
              <div className="relative">
                {/* Glow effect behind keyboard */}
                <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full scale-110" />

                {/* Keyboard with shadow */}
                <div className="relative">
                  <Keyboard
                    enableSound={true}
                    showPreview={false}
                    {...getKeyboardProps()}
                    className="scale-110 sm:scale-150 md:scale-[1.75] lg:scale-[2.0] xl:scale-[2.25] drop-shadow-2xl"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Links Section */}
      <section className="py-20 relative bg-black border-t border-white/5">
        <div className="container relative z-10 px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl md:text-3xl font-bold font-mono text-white mb-4 tracking-tight uppercase">
              <GradientText
                colors={["#545454", "#adadad", "#ffffff"]}
                animationSpeed={3}
                showBorder={false}
                className="inline-block"
              >
                Connect
              </GradientText>{" "}
              <span className="text-white/40">With Me</span>
            </h3>
            <p className="text-white/60 font-light max-w-xl mx-auto leading-relaxed">
              I'm always looking for ways to push the boundaries of what's possible with AI and web technologies.
              Whether it's a new project, a complex problem to solve, or just a digital handshake, feel free to reach out.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="group flex flex-col items-center gap-4 p-8 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300"
              >
                <div className="p-6 rounded-2xl bg-white/5 group-hover:bg-white text-white/60 group-hover:text-black transition-all duration-300">
                  <link.icon className="w-8 h-8" />
                </div>
                <div className="text-center">
                  <span className="block text-white font-mono text-sm group-hover:tracking-widest transition-all duration-500 uppercase mb-2">{link.label}</span>
                  <span className="text-white/40 text-[10px] font-mono">{link.href.replace('mailto:', '').replace('https://', '')}</span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 relative bg-black border-t border-white/5">
        <div className="container relative z-10 px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-white/40 text-[10px] font-mono tracking-widest uppercase">
              MADE WITH <Heart className="w-3 h-3 text-white/20" /> BY K KUSHAL SAI
            </div>
            <div className="text-white/20 text-[10px] font-mono tracking-widest uppercase">
              © 2026 ALL RIGHTS RESERVED
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Contact;
