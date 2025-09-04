import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, Award, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Project {
  id: string;
  image_url: string;
  title: string;
  description: string;
  category: string;
  created_at: string;
}

const Projects = () => {
  const projectsRef = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeFilter, setActiveFilter] = useState('all');

  // Default projects data
  const defaultProjects = [
    {
      id: '1',
      title: 'EcoTracker',
      description: 'A comprehensive carbon footprint tracking app with AI-powered insights and gamification.',
      image_url: 'https://images.pexels.com/photos/3761509/pexels-photo-3761509.jpeg',
      category: 'sustainability',
      created_at: '2024-01-15',
      tech: ['React', 'Node.js', 'MongoDB', 'TensorFlow'],
      awards: ['Best Environmental Impact', 'People\'s Choice'],
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      id: '2',
      title: 'MediConnect',
      description: 'Telemedicine platform connecting rural patients with healthcare professionals.',
      image_url: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg',
      category: 'healthcare',
      created_at: '2024-02-20',
      tech: ['Vue.js', 'Firebase', 'WebRTC', 'Express'],
      awards: ['Best Healthcare Solution'],
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      id: '3',
      title: 'FinanceAI',
      description: 'AI-powered personal finance assistant with smart budgeting and investment recommendations.',
      image_url: 'https://images.pexels.com/photos/6772077/pexels-photo-6772077.jpeg',
      category: 'fintech',
      created_at: '2024-03-10',
      tech: ['React Native', 'Python', 'FastAPI', 'OpenAI'],
      awards: ['Best Use of AI', 'Most Innovative'],
      demoUrl: '#',
      githubUrl: '#'
    }
  ];

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('team_images')
        .select('*')
        .eq('category', 'projects')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching projects:', error);
        setProjects(defaultProjects as Project[]);
      } else {
        // If no projects in database, use default projects
        setProjects(data.length > 0 ? data : defaultProjects as Project[]);
      }
    } catch (error) {
      console.error('Error:', error);
      setProjects(defaultProjects as Project[]);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.projects-title',
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-title',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.project-card',
        { y: 100, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, projectsRef);

    return () => ctx.revert();
  }, [projects]);

  const categories = ['all', 'sustainability', 'healthcare', 'fintech', 'education'];
  
  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" ref={projectsRef} className="py-20 bg-gray-900 relative">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/6 w-64 h-64 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/6 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="projects-title text-5xl md:text-6xl font-bold text-white mb-6">
            Our <span className="text-green-400">Projects</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Explore our award-winning solutions that have made impact across various industries and competitions.
          </p>
          
          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                  activeFilter === category
                    ? 'bg-green-500 text-black shadow-lg shadow-green-500/25'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800/70 hover:text-white'
                } hover:scale-105`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id}
              className="project-card group bg-gray-800/40 backdrop-blur-sm border border-gray-700/30 rounded-3xl overflow-hidden hover:bg-gray-800/60 hover:border-green-400/30 transition-all duration-300 hover:scale-105"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                {/* Awards badges */}
                {(project as any).awards && (
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {(project as any).awards.map((award: string, idx: number) => (
                      <div key={idx} className="flex items-center space-x-1 bg-green-500/90 text-black px-3 py-1 rounded-full text-xs font-medium">
                        <Award className="h-3 w-3" />
                        <span>{award}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                
                {/* Tech stack */}
                {(project as any).tech && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {(project as any).tech.map((tech: string, idx: number) => (
                      <span key={idx} className="text-xs bg-gray-700/50 text-green-300 px-3 py-1 rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                
                {/* Action buttons */}
                <div className="flex space-x-3">
                  <a 
                    href={(project as any).demoUrl || '#'}
                    className="flex items-center space-x-2 bg-green-500 hover:bg-green-400 text-black px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Demo</span>
                  </a>
                  <a 
                    href={(project as any).githubUrl || '#'}
                    className="flex items-center space-x-2 border border-gray-600 text-gray-300 hover:text-white hover:border-green-400 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                  >
                    <Github className="h-4 w-4" />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;