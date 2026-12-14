import { FormEvent, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  Phone,
  Send,
  Github,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [ref, visible] = useScrollAnimation<HTMLDivElement>();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Check empty fields
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      toast({
        title: "Please fill all fields",
        variant: "destructive",
      });
      return;
    }

    // Correct email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast({
        title: "Please enter a valid email",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await emailjs.send(
        "service_4br89zq",
        "template_dl06ne7",
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        {
          publicKey: "7MWWJiDFBRzQ96SjU",
        }
      );

      console.log("EmailJS Response:", response);

      toast({
        title: "Message sent successfully!",
        description: "Thank you for contacting me.",
      });

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error: any) {
      console.error("EmailJS Error:", error);

      toast({
        title: "Failed to send message",
        description:
          error?.text || "Please check your EmailJS configuration.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto max-w-4xl transition-all duration-700 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Get In <span className="text-gradient">Touch</span>
        </h2>

        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-foreground">
              Let's work together
            </h3>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              I'm actively looking for full-time opportunities in web
              development. Feel free to reach out if you have a role that
              matches my skills!
            </p>

            <div className="space-y-4">
              <a
                href="mailto:avinashkk4545@gmail.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-5 w-5 text-primary" />
                avinashkk4545@gmail.com
              </a>

              <div className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-5 w-5 text-primary" />
                +91 9696528620
              </div>
            </div>

            <div className="flex gap-3 mt-8">

              {/* GitHub */}
              <a
                href="https://github.com/avinashkumar014"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-violet-400 hover:text-violet-300 hover:bg-violet-500/15 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Github className="h-5 w-5" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/avinash-kumar-0a1795262/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-[#0A66C2] hover:text-[#38A7FF] hover:bg-[#0A66C2]/15 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Linkedin className="h-5 w-5" />
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919696528620"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-[#25D366] hover:text-[#4ADE80] hover:bg-[#25D366]/15 transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" />
              </a>

            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            <Input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              maxLength={100}
            />

            <Input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              maxLength={255}
            />

            <Textarea
              placeholder="Your Message"
              rows={5}
              value={form.message}
              onChange={(e) =>
                setForm({
                  ...form,
                  message: e.target.value,
                })
              }
              maxLength={1000}
            />

            <Button
              type="submit"
              className="w-full gap-2"
              disabled={loading}
            >
              <Send className="h-4 w-4" />

              {loading ? "Sending..." : "Send Message"}
            </Button>

          </form>
        </div>
      </div>
    </section>
  );
}