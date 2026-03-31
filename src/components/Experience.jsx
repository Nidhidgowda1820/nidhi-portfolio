import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: 'MERN Stack Web Development Intern',
      company: 'Emertxe Information Technologies',
      duration: '2025',
      location: 'Bengaluru, India',
      description:
        'Worked as a full-stack web development intern, gaining hands-on experience in building production-grade MERN stack applications.',
      achievements: [
        'Developed HomelyHub, an accommodation booking platform using MongoDB, Express, React, and Node.js.',
        'Implemented authentication, booking workflows, and responsive UI components.',
        'Collaborated in an agile environment following industry-standard development practices.',
      ],
    },
    {
      id: 2,
      role: 'Open Source Contributor',
      company: 'GirlScript Summer of Code (GSSOC)',
      duration: '2025',
      location: 'Remote',
      description:
        'Selected contributor for GSSOC 2025, contributing to open-source projects and collaborating with developers across the community.',
      achievements: [
        'Contributed code fixes and feature enhancements to open-source repositories.',
        'Worked with Git and GitHub for issue tracking, pull requests, and reviews.',
        'Improved understanding of collaborative development workflows.',
      ],
    },
    {
      id: 3,
      role: 'Hackathons & Academic Projects',
      company: 'Smart India Hackathon & College Projects',
      duration: '2023 – Present',
      location: 'India',
      description:
        'Actively participated in national-level hackathons and academic projects focused on real-world problem solving.',
      achievements: [
        'Developed an AI-powered groundwater monitoring system for Smart India Hackathon.',
        'Built multiple full-stack and backend-focused projects as part of coursework.',
        'Strengthened problem-solving, teamwork, and system design skills.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Experience &{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Activities
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hands-on experience through internships, open-source contributions, and
            real-world academic projects.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 to-purple-400"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:items-start`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full border-4 border-white dark:border-gray-900 z-10"></div>

                {/* Content Card */}
                <div
                  className={`ml-16 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-0">
                        {exp.role}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Calendar size={16} className="mr-1" />
                        {exp.duration}
                      </div>
                    </div>

                    <div className="flex items-center text-cyan-600 dark:text-cyan-400 font-medium mb-2">
                      <MapPin size={16} className="mr-1" />
                      {exp.company} • {exp.location}
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {exp.description}
                    </p>

                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="text-sm text-gray-600 dark:text-gray-300 flex items-start"
                        >
                          <span className="text-cyan-500 mr-2 mt-1">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
