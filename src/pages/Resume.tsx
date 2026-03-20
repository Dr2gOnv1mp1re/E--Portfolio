import { motion } from 'motion/react';
import { ArrowLeft, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Resume() {
  return (
    <div className="min-h-screen bg-neutral-50 pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
        >
          <div>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-neutral-500 hover:text-indigo-600 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Link>
            <h1 className="text-4xl font-display font-bold text-neutral-900">My Resume</h1>
          </div>
          
          <a
            href="/resume.jpg"
            download="Harini_Resume.jpg"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl border border-neutral-100 overflow-hidden flex flex-col items-center justify-center p-4 md:p-8"
        >
          <img 
            src="/resume.jpg" 
            alt="Harini N S Resume" 
            className="w-full max-w-4xl h-auto rounded-sm shadow-sm border border-neutral-200"
          />
        </motion.div>
      </div>
    </div>
  );
}
