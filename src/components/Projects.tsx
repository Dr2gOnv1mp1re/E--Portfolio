import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Swift Student Challenge App',
    description: 'Designed and developed an iOS application submitted to the Apple Swift Student Challenge, showcasing skills in Swift programming and UI/UX design.',
    image: 'https://picsum.photos/seed/swift/800/600',
    tags: ['Swift', 'iOS Development', 'UI/UX'],
    github: 'https://github.com/Dr2gOnv1mp1re/',
    demo: '#',
  },
  {
    title: 'MED-AI-THON Project',
    description: 'Developed an innovative solution for the MED-AI-THON, securing a Top 6 finalist position and a cash prize. Involved rapid prototyping and collaborative problem-solving.',
    image: 'https://picsum.photos/seed/ai/800/600',
    tags: ['AI Basics', 'Python', 'Prototyping'],
    github: 'https://github.com/Dr2gOnv1mp1re/',
    demo: '#',
  },
  {
    title: 'MERN Stack Application',
    description: 'A full-stack web application built during my InternPro internship, utilizing MongoDB, Express.js, React, and Node.js for seamless frontend and backend integration.',
    image: 'https://picsum.photos/seed/mern/800/600',
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    github: 'https://github.com/Dr2gOnv1mp1re/',
    demo: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl">
            A selection of my recent work. I build scalable, accessible, and performant applications.
          </p>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col md:flex-row gap-8 md:gap-16 items-center ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative group rounded-2xl overflow-hidden shadow-xl">
                  <div className="absolute inset-0 bg-indigo-600/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className={`w-full md:w-1/2 flex flex-col ${index % 2 !== 0 ? 'md:items-end md:text-right' : ''}`}>
                <p className="text-indigo-600 font-mono text-sm font-semibold mb-2">Featured Project</p>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-6">
                  {project.title}
                </h3>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 mb-6 relative z-20">
                  <p className="text-neutral-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <ul className={`flex flex-wrap gap-3 mb-8 ${index % 2 !== 0 ? 'md:justify-end' : ''}`}>
                  {project.tags.map((tag, i) => (
                    <li key={i} className="text-sm font-mono text-neutral-500 bg-neutral-100 px-3 py-1 rounded-full">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
