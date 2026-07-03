import { contactInfo, socialLinks } from "@/app/assets";
import SectionHeading from "@/components/helper/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { toast } from "react-toastify";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    toast.success("This is Just a test form.");
  };
  return (
    <div id="contact" className="py-16 bg-gray-100 dark:bg-gray-950">
      <SectionHeading
        title_1={"Get In"}
        title_2={"Touch"}
        description={
          "Have a project in mind or just want to say hi? I'd love to hear from you."
        }
      />
      <div className="w-[80%] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div data-aos="fade-right" data-aos-delay="200" className="space-y-8">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Let&apos;s talk</h3>
                <p className="text-muted-foreground">
                  I&apos;m always open to discussing new projects, creative
                  ideas, or opportunities to be part of your vision.
                </p>
              </div>
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <a
                    href="#"
                    key={info.id}
                    className="flex items-center gap-4
                     p-4 bg-white dark:bg-gray-800 shadow-md rounded-xl hover:scale-105 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-blue-600/10 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors duration-300">
                      <info.icon className="w-5 h-5 text-blue-500 dark:text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {info.label}
                      </p>
                      <p className="font-medium">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>
              {/* Social Icons */}
              <div>
                <h4 className="text-lg font-medium mb-4">Follow Me</h4>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center text-muted-foreground hover:text-blue-500 transition-colors duration-300"
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Contact Form */}
          <div data-aos="fade-left" data-aos-delay="200">
            <form
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 space-y-6"
              onSubmit={handleSubmit}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input
                    id="name"
                    placeholder="John Smith"
                    name="name"
                    className={"bg-gray-100"}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    placeholder="john@example.com"
                    name="email"
                    type="email"
                    className={"bg-gray-100"}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </label>
                <Input
                  id="subject"
                  placeholder="Project Inquiry"
                  name="subject"
                  className={"bg-gray-100"}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  name="message"
                  className={"bg-gray-100 resize-none h-40"}
                />
              </div>
              <Button type="submit" size="lg" className={"w-full"}>
                <Send className="w-4 h-4 mr-2" /> Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
