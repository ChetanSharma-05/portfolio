import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCheckCircle, FiStar } from 'react-icons/fi';

const projects = [
  {
    title: 'Library Management System',
    description: 'A full-stack web application designed to manage library operations efficiently, including book tracking, user management, and issue/return workflows.',
    features: [
      'Book management & advanced search',
      'User authentication & Role-based policies',
      'Book issue, return & fine calculation',
      'Admin dashboard with analytics'
    ],
    tech: ['React.js', 'Spring Boot', 'MySQL', 'Node.js'],
    github: 'https://github.com/ChetanSharma-05/LibraryManagementSystem',
    live: '#',
    featured: true,
    image: '/library-app.png'
  },
  {
    title: 'Student Leave Management System',
    description: 'A multi-role web application for managing student leave requests. Features distinct dashboards for Students, Mentors, and HODs. Workflow automation handles leave approval and updates attendance automatically in real-time.',
    features: [],
    tech: ['React', 'Tailwind', 'Spring Boot', 'MySQL'],
    github: 'https://github.com/ChetanSharma-05/student-leave-management-system',
    live: '#',
    featured: false,
    image: '/leave-app.jpg'
  },
  {
    title: 'Bank Account Simulation',
    description: 'A robust banking system simulation handling concurrent transactions securely. Implements deposits, withdrawals, fund transfers, and balance inquiries with comprehensive logging and error handling.',
    features: [],
    tech: ['Java', 'Spring Data JPA', 'MySQL'],
    github: 'https://github.com/ChetanSharma-05/Java-BankAccount-Simulation',
    live: '#',
    featured: false,
    image: '/bank-app.png'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-indigo-500">Projects</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Here are some of my significant projects, showcasing my ability to solve problems and build functional applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-zinc-50 dark:bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-700 flex flex-col group hover:shadow-xl transition-shadow relative"
            >
              {project.featured && (
                <div className="absolute top-4 right-4 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 z-20 shadow-md">
                  <FiStar /> Featured
                </div>
              )}
              
              <div className="h-48 bg-zinc-200 dark:bg-zinc-700 relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 group-hover:scale-105 transition-transform duration-500 z-0 pointer-events-none"></div>
                 {project.image ? (
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover z-10 group-hover:scale-105 transition-transform duration-500 bg-white dark:bg-zinc-800" />
                 ) : (
                    <span className="font-bold text-3xl text-zinc-400 dark:text-zinc-500 uppercase tracking-widest z-10">{project.title.substring(0, 4)}</span>
                 )}
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-500 transition-colors pr-8 leading-tight">{project.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                
                {project.features && project.features.length > 0 && (
                  <ul className="mb-6 space-y-2 flex-grow">
                    {project.features.map((feature, fIndex) => (
                      <li key={fIndex} className="text-sm text-zinc-600 dark:text-zinc-400 flex items-start gap-2">
                        <FiCheckCircle className="text-indigo-500 mt-0.5 flex-shrink-0" />
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {!project.features || project.features.length === 0 ? <div className="flex-grow"></div> : null}

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((techItem, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300 rounded-full">
                      {techItem}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-indigo-500 transition-colors">
                    <FiGithub /> Code
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-indigo-500 transition-colors">
                    <FiExternalLink /> Live
                  </a>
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
