
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Cloud, Server, Shield, Zap, CheckCircle, ArrowRight } from 'lucide-react';

const CloudDevOps = () => {
  const features = [
    {
      icon: Cloud,
      title: 'Cloud Migration',
      description: 'Seamless migration of your applications and data to modern cloud platforms'
    },
    {
      icon: Server,
      title: 'Infrastructure as Code',
      description: 'Automated infrastructure provisioning and management using modern DevOps practices'
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'Enterprise-grade security measures and compliance with industry standards'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Optimize your cloud infrastructure for maximum performance and cost efficiency'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="bg-[hsl(var(--electric-blue-hsl)/15)] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Cloud className="w-8 h-8 sm:w-10 sm:h-10 text-[hsl(var(--electric-blue-hsl))]" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 sm:mb-6">
              Cloud & <span className="text-[hsl(var(--electric-blue-hsl))]">DevOps Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-[hsl(var(--teal-blue-hsl))] font-medium max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Scale your business with modern cloud infrastructure and DevOps practices. 
              We help you build, deploy, and manage applications efficiently.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--maroon-hsl))] text-white">
                Start Cloud Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-[hsl(var(--electric-blue-hsl)/20)]">
                <div className="bg-[hsl(var(--hot-pink-hsl)/15)] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                  <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-[hsl(var(--hot-pink-hsl))]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[hsl(var(--maroon-hsl))] mb-3 sm:mb-4">{feature.title}</h3>
                <p className="text-[hsl(var(--teal-blue-hsl))] font-medium text-base sm:text-lg">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 sm:mb-6">
                Our Cloud & DevOps Services
              </h2>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--teal-blue-hsl))] font-medium text-sm sm:text-base">AWS, Azure, and Google Cloud Platform</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--teal-blue-hsl))] font-medium text-sm sm:text-base">Container orchestration with Kubernetes</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--teal-blue-hsl))] font-medium text-sm sm:text-base">CI/CD pipeline setup and automation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--teal-blue-hsl))] font-medium text-sm sm:text-base">Infrastructure monitoring and logging</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--teal-blue-hsl))] font-medium text-sm sm:text-base">Disaster recovery and backup solutions</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--electric-blue-hsl))] mt-1 flex-shrink-0" />
                  <span className="text-[hsl(var(--teal-blue-hsl))] font-medium text-sm sm:text-base">Cost optimization and resource management</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Technologies We Use</h3>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-sm sm:text-base">AWS/Azure/GCP</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-sm sm:text-base">Docker</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-sm sm:text-base">Kubernetes</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-sm sm:text-base">Terraform</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-sm sm:text-base">Jenkins/GitLab CI</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-sm sm:text-base">Ansible</span>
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

export default CloudDevOps;
