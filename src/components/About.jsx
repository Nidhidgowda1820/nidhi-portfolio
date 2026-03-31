import { motion } from 'framer-motion';
import { Code, Zap, Globe, Users } from 'lucide-react';

const About = () => {
  const skills = [
    {
      icon: Code,
      name: 'Frontend Development',
      description: 'React, JavaScript, HTML, CSS, Tailwind CSS',
    },
    {
      icon: Zap,
      name: 'Backend Development',
      description: 'Node.js, Express.js, REST APIs, Authentication',
    },
    {
      icon: Globe,
      name: 'AI & Data Systems',
      description: 'RAG, Time-Series Forecasting, LSTM, Data Analysis',
    },
    {
      icon: Users,
      name: 'Collaboration & Learning',
      description: 'Team projects, hackathons, open-source contribution',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Software Engineering undergraduate passionate about building scalable web,
            mobile, and AI-driven applications to solve real-world problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-gradient-to-r from-cyan-400 to-purple-400 shadow-2xl">
                <img
                  src="/profile.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse"></div>
              <div
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"
                style={{ animationDelay: '1s' }}
              ></div>
            </div>
          </motion.div>

          {/* Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 lg:col-span-2"
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I am a Computer Science student with strong foundations in data structures,
              full-stack web development, and backend systems. I enjoy designing AI driven applications that are scalable, maintainable,
              and user-focused.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              My experience includes full-stack internship work, national-level hackathons,
              and projects involving AI-driven analytics and real-time data processing.
              I am continuously learning modern technologies and applying them through
              hands-on development.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                Software Engineering Student
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                Full-Stack & AI Projects
              </div>
              <div className="bg-gradient-to-r from-pink-500 to-red-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                Hackathons & Open Source
              </div>
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:col-span-3"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-lg mr-4">
                    <skill.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {skill.name}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
