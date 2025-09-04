import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, Users, Lightbulb, Rocket } from 'lucide-react';

const About = () => {
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-triggered animations
      gsap.fromTo('.about-title',
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-title',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.about-content',
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.value-card',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.values-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'We build solutions that matter, focusing on real-world problems and meaningful impact.'
    },
    {
      icon: Users,
      title: 'Collaborative',
      description: 'Teamwork makes the dream work. We believe in the power of diverse minds coming together.'
    },
    {
      icon: Lightbulb,
      title: 'Innovative',
      description: 'Always pushing boundaries, exploring new technologies, and thinking outside the box.'
    },
    {
      icon: Rocket,
      title: 'Fast Execution',
      description: 'From concept to deployment in record time. We turn ideas into reality at lightning speed.'
    }
  ];

  return (
    <section id="about" ref={aboutRef} className="py-20 bg-gray-900 relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="about-title text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="text-green-400">Us</span>
          </h2>
          <p className="about-content text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            CodeNerds is a passionate team of developers, designers, and innovators who thrive in 
            the fast-paced world of hackathons. We transform complex challenges into elegant solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="about-content space-y-6">
            <h3 className="text-3xl font-bold text-white mb-4">Our Story</h3>
            <p className="text-gray-300 leading-relaxed">
              Born from late-night coding sessions and countless cups of coffee, CodeNerds emerged 
              as a force to be reckoned with in the hackathon scene. We've competed in over 20 
              hackathons, winning multiple awards and building a reputation for excellence.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Our diverse team brings together expertise in full-stack development, UI/UX design, 
              machine learning, and emerging technologies. We don't just code – we craft experiences.
            </p>
          </div>
          
          <div className="about-content relative">
            <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-3xl p-8 backdrop-blur-sm border border-gray-700/30">
              <img 
                src="https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg"
                alt="Team collaboration"
                className="w-full h-64 object-cover rounded-2xl mb-6"
              />
              <h4 className="text-xl font-semibold text-white mb-2">Innovation in Action</h4>
              <p className="text-gray-300">
                Every project is an opportunity to push the boundaries of what's possible.
              </p>
            </div>
          </div>
        </div>

        {/* Values section */}
        <div className="values-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, description }, index) => (
            <div 
              key={index}
              className="value-card group bg-gray-800/40 backdrop-blur-sm border border-gray-700/30 rounded-2xl p-6 hover:bg-gray-800/60 hover:border-green-400/30 transition-all duration-300 hover:scale-105"
            >
              <Icon className="h-12 w-12 text-green-400 mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />
              <h4 className="text-xl font-semibold text-white mb-3">{title}</h4>
              <p className="text-gray-400 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;