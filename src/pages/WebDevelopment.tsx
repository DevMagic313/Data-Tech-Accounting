
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Code, Globe, Smartphone, Zap, CheckCircle, ArrowRight } from 'lucide-react';

const WebDevelopment = () => {
  const features = [
    {
      icon: Code,
      title: 'Custom Web Applications',
      description: 'Tailored web solutions built with modern technologies to meet your specific business needs'
    },
    {
      icon: Globe,
      title: 'Responsive Design',
      description: 'Websites that look and work perfectly across all devices and screen sizes'
    },
    {
      icon: Smartphone,
      title: 'Progressive Web Apps',
      description: 'Fast, reliable web applications that work offline and provide native app experiences'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Lightning-fast loading times and optimal user experience through advanced optimization'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 sm:mb-6 flex items-center justify-center gap-3">
              <Code className="w-8 h-8 sm:w-10 sm:h-10 text-[hsl(var(--electric-blue-hsl))]" />
              <span>
              Professional <span className="text-[hsl(var(--electric-blue-hsl))]">Web Development</span></span>
            </h1>
            <p className="text-lg sm:text-xl text-[hsl(var(--maroon-hsl)/80%)] font-medium max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Transform your business with cutting-edge web applications. We create scalable, 
              secure, and user-friendly websites that drive results.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-[hsl(var(--electric-blue-hsl))] hover:bg-[hsl(var(--teal-blue-hsl))] text-white transition-all duration-300">
                Start Your Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-[hsl(var(--sunset-yellow-hsl)/30)]">
                <h3 className="text-xl sm:text-2xl font-bold text-[hsl(var(--maroon-hsl))] mb-3 sm:mb-4 flex items-center gap-2">
                  <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-[hsl(var(--electric-blue-hsl))]" />
                  <span>{feature.title}</span>
                </h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-base sm:text-lg">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 sm:mb-6">
                Our Web Development Services
              </h2>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-sm sm:text-base">E-commerce platforms and online stores</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-sm sm:text-base">Content management systems (CMS)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-sm sm:text-base">Business web applications</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-sm sm:text-base">API development and integration</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-sm sm:text-base">Database design and optimization</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[hsl(var(--maroon-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Technologies We Use</h3>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm sm:text-base">React & Next.js</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm sm:text-base">Node.js</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm sm:text-base">TypeScript</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm sm:text-base">Python</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm sm:text-base">MongoDB</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm sm:text-base">PostgreSQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default WebDevelopment;
