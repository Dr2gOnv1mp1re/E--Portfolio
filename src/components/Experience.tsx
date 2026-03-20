import { motion } from 'motion/react';
import { Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    title: 'B.Tech in Computer Science and Engineering',
    company: 'SRM IST, Trichy',
    date: 'Sep 2024 - Oct 2028',
    description: 'CGPA: 9.4. Focus on Fullstack Development (MERN). Member of Research & Innovation Team (ACM Student Chapter), working on problem analysis, solution ideation, and technical documentation.',
    type: 'education',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'ACM Member & Book Club Co-ordinator',
    company: 'ACM Student Chapter & Womens Chapter',
    date: 'Feb 2025 - Present',
    description: 'Worked in many events, served as Book Club Co-ordinator, and active member of the Womens Chapter.',
    type: 'work',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Student Intern – MERN Stack Development',
    company: 'InternPro | Remote, Tamil Nadu, India',
    date: 'June 2025 - July 2025',
    description: 'Gained hands-on exposure to MERN stack development concepts. Assisted in building and understanding frontend components and backend integration using MongoDB, Express.js, React, and Node.js.',
    type: 'work',
    image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Student Intern – Cybersecurity & Ethical Hacking',
    company: 'Tamizhan Skills (RISE Internship Program) | Remote, India',
    date: 'June 2025 - July 2025',
    description: 'Underwent practical training in cybersecurity fundamentals and ethical hacking concepts. Learned basics of network security, cyber threats, and security best practices.',
    type: 'work',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
            Experience & Education
          </h2>
          <p className="text-lg text-neutral-600">
            My professional journey and academic background.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {experiences.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row items-center mb-16 md:mb-24 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Center Icon (Desktop) */}
              <div className="absolute left-5 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-white border-4 border-neutral-50 shadow-sm z-10 text-indigo-500 hidden md:flex">
                {item.type === 'work' ? <Briefcase className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
              </div>

              {/* Left Icon (Mobile) */}
              <div className="absolute left-5 -translate-x-1/2 top-0 flex items-center justify-center w-10 h-10 rounded-full bg-white border-4 border-neutral-50 shadow-sm z-10 text-indigo-500 md:hidden">
                {item.type === 'work' ? <Briefcase className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
              </div>

              {/* Text Content */}
              <div className={`w-full pl-16 md:pl-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12 md:text-left' : 'md:pr-12 md:text-right'}`}>
                <span className="text-sm font-mono text-indigo-600 font-semibold tracking-wide uppercase mb-2 block mt-1 md:mt-0">
                  {item.date}
                </span>
                <h3 className="text-xl font-bold text-neutral-900 mb-1">
                  {item.title}
                </h3>
                <h4 className="text-lg font-medium text-neutral-500 mb-4">
                  {item.company}
                </h4>
                <p className="text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
                
                {/* Mobile Image */}
                <div className="mt-6 md:hidden rounded-2xl overflow-hidden shadow-md aspect-video">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>

              {/* Desktop Image */}
              <div className={`hidden md:block md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="rounded-2xl overflow-hidden shadow-md aspect-video">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
