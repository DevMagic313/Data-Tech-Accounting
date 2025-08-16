
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Briefcase, MapPin, Clock, DollarSign, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Jobs = () => {
  const jobOpenings = [
    {
      title: "Senior Accountant",
      department: "Accounting",
      location: "New York, NY",
      type: "Full-time",
      salary: "$65,000 - $80,000",
      description: "Join our team as a Senior Accountant and help manage financial operations for our growing client base."
    },
    {
      title: "Data Analyst",
      department: "Analytics",
      location: "Remote",
      type: "Full-time",
      salary: "$55,000 - $70,000",
      description: "Analyze financial data and create insights to help our clients make informed business decisions."
    },
    {
      title: "Tax Specialist",
      department: "Tax Services",
      location: "Chicago, IL",
      type: "Full-time",
      salary: "$50,000 - $65,000",
      description: "Provide expert tax preparation and planning services for individuals and businesses."
    },
    {
      title: "Business Development Manager",
      department: "Sales",
      location: "Los Angeles, CA",
      type: "Full-time",
      salary: "$70,000 - $90,000",
      description: "Drive business growth by identifying new opportunities and building client relationships."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Briefcase className="w-10 h-10 text-blue-600" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
                Join Our <span className="text-cyan-500">Team</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
                Build your career with Data Tech & Accounting. We're looking for talented individuals 
                who are passionate about finance, technology, and helping businesses succeed.
              </p>
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 text-lg">
                View All Positions
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Work With Us?</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                We offer competitive benefits and a supportive work environment for professional growth
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Competitive Salary</h3>
                <p className="text-slate-600">Market-competitive compensation packages</p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Great Team</h3>
                <p className="text-slate-600">Collaborative and supportive work environment</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Work-Life Balance</h3>
                <p className="text-slate-600">Flexible schedules and remote work options</p>
              </div>
              
              <div className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Growth Opportunities</h3>
                <p className="text-slate-600">Professional development and career advancement</p>
              </div>
            </div>
          </div>
        </section>

        {/* Job Openings Section */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Current Openings</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Explore our current job opportunities and find the perfect role for your career
              </p>
            </div>

            <div className="grid gap-8 max-w-4xl mx-auto">
              {jobOpenings.map((job, index) => (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {job.salary}
                        </span>
                      </div>
                    </div>
                    <Button className="bg-cyan-500 hover:bg-cyan-600 text-white mt-4 md:mt-0">
                      Apply Now
                    </Button>
                  </div>
                  <p className="text-slate-600">{job.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Jobs;
