
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Users, BookOpen, TrendingUp, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Internship = () => {
  const internshipPrograms = [
    {
      title: "Accounting Internship",
      duration: "3-6 months",
      type: "Part-time/Full-time",
      description: "Gain hands-on experience in accounting operations, financial reporting, and client service.",
      requirements: ["Accounting or Finance major", "Strong analytical skills", "Proficiency in Excel"]
    },
    {
      title: "Data Analytics Internship",
      duration: "3-6 months",
      type: "Part-time/Full-time",
      description: "Work with our data team to analyze financial trends and create meaningful insights.",
      requirements: ["Business, Statistics, or related major", "Knowledge of data analysis tools", "Critical thinking skills"]
    },
    {
      title: "Business Development Internship",
      duration: "3-6 months",
      type: "Part-time/Full-time",
      description: "Support our business development team in client outreach and market research.",
      requirements: ["Business or Marketing major", "Strong communication skills", "Eagerness to learn"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-green-50 to-teal-50">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
                Internship <span className="text-cyan-500">Program</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
                Launch your career in finance and accounting with our comprehensive internship program. 
                Gain real-world experience while working alongside industry professionals.
              </p>
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 text-lg">
                Apply for Internship
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* Program Benefits */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">What You'll Gain</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Our internship program is designed to provide comprehensive learning experiences
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Hands-On Learning</h3>
                <p className="text-slate-600">Work on real projects with immediate impact</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Mentorship</h3>
                <p className="text-slate-600">Direct guidance from experienced professionals</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Career Growth</h3>
                <p className="text-slate-600">Build skills for future career success</p>
              </div>
              
              <div className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Certification</h3>
                <p className="text-slate-600">Receive completion certificate and recommendations</p>
              </div>
            </div>
          </div>
        </section>

        {/* Available Programs */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Available Programs</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Choose from our specialized internship tracks based on your interests and career goals
              </p>
            </div>

            <div className="grid gap-8 max-w-4xl mx-auto">
              {internshipPrograms.map((program, index) => (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{program.title}</h3>
                      <div className="flex gap-4 text-sm text-slate-600 mb-4">
                        <span>Duration: {program.duration}</span>
                        <span>Type: {program.type}</span>
                      </div>
                      <p className="text-slate-600 mb-4">{program.description}</p>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-2">Requirements:</h4>
                        <ul className="space-y-1">
                          {program.requirements.map((req, reqIndex) => (
                            <li key={reqIndex} className="flex items-center gap-2 text-sm text-slate-600">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <Button className="bg-cyan-500 hover:bg-cyan-600 text-white mt-4 md:mt-0 md:ml-6">
                      Apply Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-8">Application Process</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-cyan-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    1
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Submit Application</h3>
                  <p className="text-slate-200">Complete our online application form with your resume and cover letter</p>
                </div>
                <div className="text-center">
                  <div className="bg-cyan-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    2
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Interview Process</h3>
                  <p className="text-slate-200">Participate in our interview process to discuss your goals and interests</p>
                </div>
                <div className="text-center">
                  <div className="bg-cyan-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    3
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Start Your Journey</h3>
                  <p className="text-slate-200">Begin your internship and start building your professional experience</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Internship;
