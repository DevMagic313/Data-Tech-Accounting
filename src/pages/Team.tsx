
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Team = () => {
  const teamMembers = [
    {
      name: "Muhammad Wahab",
      role: "Developer",
      image: "/images/team/Developer.jpg",
      description: "Passionate developer with expertise in modern web technologies and innovative solutions."
    },
    {
      name: "Nadeem Iqbal",
      role: "CEO",
      image: "/images/team/CEO.jpg",
      description: "Visionary leader driving the company's strategic direction and growth initiatives."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--maroon-hsl))/20] to-[hsl(var(--teal-blue-hsl))/20]">
      <Navbar />
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-6 bg-gradient-to-r from-[hsl(var(--teal-blue-hsl))] to-[hsl(var(--electric-blue-hsl))] bg-clip-text text-transparent">
            Our Team
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Meet the talented professionals behind Data Tech & Accounting
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-card rounded-2xl shadow-xl p-8 border border-border hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-[hsl(var(--hot-pink-hsl))] shadow-lg">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{member.name}</h3>
                <p className="text-lg font-semibold text-[hsl(var(--hot-pink-hsl))] mb-4 bg-[hsl(var(--sunset-yellow-hsl))]/20 px-4 py-2 rounded-full inline-block">
                  {member.role}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-[hsl(var(--teal-blue-hsl))]/10 to-[hsl(var(--electric-blue-hsl))]/10 rounded-2xl p-8 border border-[hsl(var(--sunset-yellow-hsl))]/30">
            <h2 className="text-3xl font-bold text-foreground mb-4">Join Our Team</h2>
            <p className="text-muted-foreground mb-6">
              We're always looking for talented individuals to join our growing team.
            </p>
            <button className="bg-gradient-to-r from-[hsl(var(--hot-pink-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
              View Open Positions
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Team;
