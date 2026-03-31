import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Learnease – Smart Academic Learning Platform',
      description:
        'A centralized academic learning platform that organizes subject-wise resources and enables intelligent content retrieval using Retrieval-Augmented Generation (RAG). Designed for scalability and efficient backend data handling.',
      image:
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop',
      tech: ['React', 'Node.js', 'SQLite', 'RAG'],
      liveLink: '#',
      githubLink: '#',
    },
    {
      id: 2,
      title: 'AI-Powered Groundwater Level Monitoring System',
      description:
        'A real-time groundwater evaluation system developed for Smart India Hackathon 2025. Uses DWLR, rainfall, and weather data with AI-based time-series forecasting to support data-driven environmental decision making.',
      image:
        'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop',
      tech: ['Flutter', 'Firebase', 'APIs', 'AI/ML', 'LSTM'],
      liveLink: '#',
      githubLink: '#',
    },
    {
      id: 3,
      title: 'Urban Echo – Complaint Management Web Application',
      description:
        'A full-stack civic complaint management system that enables users to submit and track complaints while providing administrators with role-based dashboards and AI-powered chatbot support.',
      image:
        'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=250&fit=crop',
      tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'PostgreSQL'],
      liveLink: '#',
      githubLink: '#',
    },
    {
      id: 4,
      title: 'HomelyHub – Accommodation Booking Platform',
      description:
        'A MERN stack-based accommodation booking platform developed during an internship. Supports secure authentication, property listings, booking workflows, and online payments with a responsive user interface.',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
      tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Razorpay'],
      liveLink: '#',
      githubLink: '#',
    },
{
  id: 5,
  title: 'Hybrid Phone Charger',
  description:
    'Designed a hybrid phone charger integrating multiple energy sources to ensure efficient and reliable charging, with optimized power management for consistent output and a patented innovation highlighting real-world applicability and sustainability.',
  image:
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop',
      tech: ['React', 'Node.js', 'SQLite', 'Tailwind CSS'],
      liveLink: '#',
      githubLink: '#',
    },
    {
      id: 6,
      title: 'Document Version Control System',
      description:
        'A backend-focused system for managing multiple versions of documents with permanent history tracking and rollback capability, ensuring reliable and traceable document storage.',
      image:
        'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=250&fit=crop',
      tech: ['Java', 'PostgreSQL', 'Backend Design'],
      liveLink: '#',
      githubLink: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Featured{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A selection of real-world projects showcasing full-stack development,
            AI-driven systems, and scalable application design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              <div className="relative overflow-hidden group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors duration-300"
                  >
                    <Eye size={20} />
                  </motion.button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 text-cyan-600 dark:text-cyan-400 text-sm rounded-full border border-cyan-200 dark:border-cyan-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <motion.a
                    href={project.liveLink}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold py-2 px-4 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </motion.a>
                  <motion.a
                    href={project.githubLink}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-300"
                  >
                    <Github size={20} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
