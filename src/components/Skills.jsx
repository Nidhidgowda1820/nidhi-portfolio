import { motion } from 'framer-motion';
import { Code2, Database, Globe, Smartphone, Zap } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: Code2,
      skills: [
        { name: 'React', level: 85 },
        { name: 'JavaScript', level: 85 },
        { name: 'HTML5', level: 90 },
        { name: 'CSS3', level: 85 },
        { name: 'Tailwind CSS', level: 80 },
        { name: 'Framer Motion', level: 70 },
      ],
    },
    {
      title: 'Backend',
      icon: Database,
      skills: [
        { name: 'Node.js', level: 80 },
        { name: 'Express.js', level: 80 },
        { name: 'REST APIs', level: 85 },
        { name: 'Authentication (JWT)', level: 75 },
        { name: 'API Integration', level: 80 },
      ],
    },
    {
      title: 'Databases',
      icon: Globe,
      skills: [
        { name: 'PostgreSQL', level: 80 },
        { name: 'SQLite', level: 75 },
        { name: 'MongoDB', level: 70 },
        { name: 'Database Design', level: 75 },
      ],
    },
    {
      title: 'Mobile & Cross-Platform',
      icon: Smartphone,
      skills: [
        { name: 'Flutter', level: 70 },
        { name: 'Firebase', level: 70 },
        { name: 'API Consumption', level: 75 },
      ],
    },
    {
      title: 'AI / Data',
      icon: Zap,
      skills: [
        { name: 'Retrieval-Augmented Generation (RAG)', level: 70 },
        { name: 'Time-Series Forecasting', level: 70 },
        { name: 'LSTM (Foundational)', level: 65 },
        { name: 'Data Analysis', level: 70 },
      ],
    },
    {
      title: 'Core CS & Tools',
      icon: Globe,
      skills: [
        { name: 'C', level: 80 },
        { name: 'C++', level: 80 },
        { name: 'Data Structures & Algorithms', level: 80 },
        { name: 'OOP', level: 80 },
        { name: 'Git & GitHub', level: 85 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Skills &{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Technologies and core computer science skills gained through real-world projects,
            internships, and hands-on development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-lg mr-4">
                  <category.icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: categoryIndex * 0.1 + skillIndex * 0.05,
                    }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-sm text-cyan-600 dark:text-cyan-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.2,
                        }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-cyan-400 to-purple-400 h-2 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Technologies I Use
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'React',
              'Node.js',
              'PostgreSQL',
              'MongoDB',
              'SQLite',
              'Flutter',
              'Firebase',
              'REST APIs',
              'RAG',
              'LSTM',
              'Git',
              'GitHub',
              'Tailwind CSS',
              'Framer Motion',
              'C',
              'C++',
              'DSA',
            ].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.02 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 text-cyan-600 dark:text-cyan-400 text-sm font-medium rounded-full border border-cyan-200 dark:border-cyan-800 hover:shadow-lg transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
