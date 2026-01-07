import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Code2, 
  Globe, 
  Database, 
  Server, 
  Share2, 
  GraduationCap, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Zap,
  MapPin
} from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Software & App Development",
      description: "Custom software solutions, web applications, gaming development, and comprehensive maintenance services.",
      icon: Code2,
    },
    {
      title: "Web Design & Development",
      description: "Professional website development, responsive design, and content management systems tailored to your brand.",
      icon: Globe,
    },
    {
      title: "Data Management",
      description: "Secure data entry, administrative support, email handling, and processing services for business efficiency.",
      icon: Database,
    },
    {
      title: "IT Infrastructure",
      description: "Complete network services, infrastructure setup, systems communication, and hardware management.",
      icon: Server,
    },
    {
      title: "Digital & Social Media",
      description: "Platform management, content creation, digital marketing, and app development strategies.",
      icon: Share2,
    },
    {
      title: "Education & Training",
      description: "Technical training, software education, and skills development programs for your team.",
      icon: GraduationCap,
    },
  ];

  const clients = [
    "Bob and Co – UAE",
    "Matrix Traders – UAE",
    "Mohammad and Mohammad Construction – India",
  ];

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden hero-gradient">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20">
                Leading IT Solutions Provider
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-foreground mb-6 leading-tight">
                Innovative IT Solutions for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Digital Transformation</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Reliable software, secure data management, and modern technology infrastructure to empower your business growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="rounded-full px-8 h-12 text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full px-8 h-12 text-lg hover:bg-secondary/50"
                  onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Explore Services
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative background elements */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/5 rounded-full blur-3xl -z-10" />
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                {/* Abstract image representation using Unsplash */}
                {/* technology office meeting */}
                <div className="rounded-2xl overflow-hidden shadow-2xl relative z-10">
                   <img 
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000" 
                    alt="Team working on technology" 
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                    <p className="text-white font-medium italic">"Empowering businesses through technology"</p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary rounded-2xl -z-0 hidden md:block" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6 text-foreground">
                About Alpha Zone
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                We are a software-based IT company providing comprehensive solutions with a focus on delivering high-quality, scalable services. Our mission is to provide innovative, secure, and efficient IT solutions that help businesses grow.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Our Vision</h4>
                    <p className="text-muted-foreground">To become a trusted IT services partner by delivering reliable technology solutions globally.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Our Mission</h4>
                    <p className="text-muted-foreground">To drive innovation and efficiency through cutting-edge digital transformation strategies.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 text-foreground">Our Services</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive technology solutions tailored to meet the diverse needs of modern businesses.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                {...service}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-3xl p-8 md:p-12 lg:p-16 relative overflow-hidden text-white shadow-2xl">
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">Why Choose Us?</h2>
                <p className="text-primary-foreground/90 text-lg mb-8">
                  We combine technical expertise with a deep understanding of business needs to deliver solutions that drive real value.
                </p>
                <ul className="space-y-4">
                  {[
                    "Professional and reliable IT services",
                    "Customized solutions tailored to your needs",
                    "Focus on quality, security, and performance",
                    "Experienced technical support team"
                  ].map((item, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 font-medium"
                    >
                      <CheckCircle2 className="w-6 h-6 text-white/80" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="hidden md:flex justify-center">
                 {/* server room abstract */}
                 <img 
                   src="https://pixabay.com/get/gd76ddf728d8e40b58e2b615ec0f59b4f6388a715f3686971dfedf707e95d15f767ab06d7a2ad03e56867b9a6f92493d98d47da7fc34f7354a23c13f2c11df837_1280.jpg"
                   alt="Technology reliability"
                   className="rounded-2xl shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-500 max-w-sm"
                 />
              </div>
            </div>
            
            {/* Background patterns */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold font-display mb-12 text-foreground">Trusted by Industry Leaders</h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {clients.map((client, i) => (
              <div key={i} className="text-xl md:text-2xl font-bold text-slate-400 hover:text-primary transition-colors cursor-default">
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6 text-foreground">Get in Touch</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Ready to transform your business with innovative IT solutions? Contact us today for a consultation.
              </p>
              
              <div className="space-y-8 mt-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Visit Us</h3>
                    <p className="text-muted-foreground">
                      Alpha Zone Information Technology LLC<br />
                      Dubai, United Arab Emirates
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 text-primary">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Support</h3>
                    <p className="text-muted-foreground">
                      Our technical team is available to assist you with any inquiries or support requests.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-primary/5 rounded-3xl -z-10 blur-xl" />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
