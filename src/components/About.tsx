import { motion } from 'motion/react';
import { Code2, Database, Layout, Smartphone } from 'lucide-react';

const skills = [
  {
    category: 'Development',
    icon: <Code2 className="w-6 h-6 text-indigo-500" />,
    items: ['MERN Stack', 'Python', 'C++', 'Swift', 'React', 'Node.js'],
  },
  {
    category: 'Design & Tools',
    icon: <Layout className="w-6 h-6 text-emerald-500" />,
    items: ['Figma', 'VS Code', 'CAD', 'QGIS'],
  },
  {
    category: 'Core Concepts',
    icon: <Database className="w-6 h-6 text-purple-500" />,
    items: ['IoT', 'AI Basics', 'Cybersecurity', 'Ethical Hacking'],
  },
  {
    category: 'Media & Content',
    icon: <Smartphone className="w-6 h-6 text-rose-500" />,
    items: ['Inshot', 'DaVinci Resolve', 'Video Editing', 'Content Creation'],
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-6">
              About Me
            </h2>
            <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="https://picsum.photos/seed/office/800/500" 
                alt="Workspace" 
                className="w-full h-64 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4 text-neutral-600 text-lg leading-relaxed">
              <p>
                Hello! I'm Harini N S, a B.Tech Computer Science and Engineering student at SRM IST, Trichy (CGPA: 9.4). I have hands-on experience in full-stack development, specifically the MERN stack, and IoT.
              </p>
              <p>
                I actively participate in hackathons and am skilled in rapid prototyping, UI/UX design, and collaborative problem-solving. I'm also exploring blockchain technologies and security concepts, including ethical hacking.
              </p>
              <p>
                Recently, I submitted an iOS app to the Swift Student Challenge and was a Top 6 finalist in MED-AI-THON. I'm always eager to learn, build, and innovate!
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-display font-bold text-neutral-900 mb-8">
              Technical Arsenal
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {skills.map((skillGroup, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-neutral-50 border border-neutral-100 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      {skillGroup.icon}
                    </div>
                    <h4 className="font-bold text-neutral-900">{skillGroup.category}</h4>
                  </div>
                  <ul className="space-y-2">
                    {skillGroup.items.map((item, i) => (
                      <li key={i} className="text-neutral-600 flex items-center gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
