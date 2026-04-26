import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Java Intern",
    company: "Elevate Labs",
    duration: "Jan 2024 - Present",
    description: "Contributing to the development of enterprise-level Java applications. Gaining hands-on experience with Spring Boot, microservices architecture, and REST API development.",
  },
  {
    role: "Web Intern",
    company: "DC Infotech",
    duration: "Jun 2023 - Dec 2023",
    description: "Assisted in building responsive frontend interfaces using React and Tailwind CSS. Collaborated with the backend team for API integrations and performance tuning.",
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Professional <span className="text-indigo-500">Experience</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            My career journey and professional growth.
          </p>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-300 dark:before:via-zinc-700 before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:flex items-center justify-between group">
                <div className="hidden md:block w-1/3 text-right pr-8">
                  <span className="text-indigo-500 font-medium">{exp.duration}</span>
                </div>
                
                <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-indigo-500 border-4 border-zinc-50 dark:border-zinc-950 z-10 group-hover:scale-125 transition-transform"></div>

                <div className="md:w-5/12 bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{exp.role}</h3>
                  <div className="text-indigo-500 font-medium mb-2">{exp.company}</div>
                  <div className="text-zinc-500 text-sm mb-4 md:hidden">{exp.duration}</div>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
