import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Team = () => {
  const teamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.team-title',
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.team-title',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.team-card',
        { y: 80, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.team-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, teamRef);

    return () => ctx.revert();
  }, []);

  const teamMembers = [
    {
      name: 'Alex Chen',
      role: 'Full-Stack Developer',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
      bio: 'Specializes in React, Node.js, and cloud architecture. 5+ hackathon wins.',
      social: {
        github: '#',
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'Sarah Rodriguez',
      role: 'UI/UX Designer',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      bio: 'Creates stunning user experiences with a focus on accessibility and modern design.',
      social: {
        github: '#',
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'Marcus Johnson',
      role: 'AI/ML Engineer',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg',
      bio: 'Expert in machine learning, data science, and building intelligent applications.',
      social: {
        github: '#',
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'Emily Zhang',
      role: 'DevOps Specialist',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
      bio: 'Ensures seamless deployments and scalable infrastructure for all our projects.',
      social: {
        github: '#',
        linkedin: '#',
        twitter: '#'
      }
    }
  ];

  return (
    <section id="team" ref={teamRef} className="py-20 bg-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#10B98133_0%,transparent_50%)] opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="team-title text-5xl md:text-6xl font-bold text-white mb-6">
            Meet the <span className="text-green-400">Team</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A diverse group of talented individuals united by our passion for innovation and excellence.
          </p>
        </div>

        <div className="team-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="team-card group bg-gray-800/40 backdrop-blur-sm border border-gray-700/30 rounded-3xl p-6 hover:bg-gray-800/60 hover:border-green-400/50 transition-all duration-300 hover:scale-105"
            >
              <div className="relative mb-6">
                <img 
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
              <p className="text-green-400 font-medium mb-3">{member.role}</p>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">{member.bio}</p>
              
              <div className="flex space-x-4 justify-center">
                {Object.entries(member.social).map(([platform, url]) => {
                  const icons = {
                    github: Github,
                    linkedin: Linkedin,
                    twitter: Twitter
                  };
                  const Icon = icons[platform as keyof typeof icons];
                  
                  return (
                    <a 
                      key={platform}
                      href={url}
                      className="text-gray-400 hover:text-green-400 transition-colors duration-300 hover:scale-110 transform"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;