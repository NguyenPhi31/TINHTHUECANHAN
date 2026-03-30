import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Smartphone, Palette, Terminal } from 'lucide-react';

const SkillCard = ({ name, level, icon: Icon, color }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col gap-4"
  >
    <div className={`p-3 w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
      <Icon className="text-white" size={24} />
    </div>
    <h3 className="font-bold text-gray-900">{name}</h3>
    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{ duration: 1, delay: 0.2 }}
        className={`h-full ${color.replace('bg-', 'bg-opacity-80 bg-')}`}
      ></motion.div>
    </div>
    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{level}% Trình độ</span>
  </motion.div>
);

const Skills = () => {
  const skills = [
    { name: 'React / Next.js', level: 90, icon: Layout, color: 'bg-blue-500' },
    { name: 'Node.js / Express', level: 85, icon: Server, color: 'bg-emerald-500' },
    { name: 'PostgreSQL / Supabase', level: 80, icon: Database, color: 'bg-indigo-500' },
    { name: 'Tailwind CSS', level: 95, icon: Palette, color: 'bg-cyan-500' },
    { name: 'TypeScript', level: 75, icon: Code2, color: 'bg-blue-600' },
    { name: 'Git / Docker', level: 70, icon: Terminal, color: 'bg-gray-700' },
  ];

  return (
    <section id="skills" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <span className="text-primary-600 font-bold tracking-widest uppercase text-sm">Chuyên môn</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Kỹ năng kỹ thuật</h2>
          <div className="w-20 h-1.5 bg-primary-500 mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <SkillCard key={index} {...skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Internal icon import fix
import { Code2 } from 'lucide-react';

export default Skills;
