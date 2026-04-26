import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            About <span className="text-indigo-500">Me</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg text-zinc-600 dark:text-zinc-400">
              <p>
                Hello! I'm Chetan Sharma, a passionate software developer with a focus on full-stack Java development. My journey in tech started with a curiosity to understand how things work under the hood, which evolved into a career building scalable, user-centric applications.
              </p>
              <p>
                I thrive in environments that challenge me to learn new technologies and apply them to solve real-world problems. Whether it's architecting a robust backend with Spring Boot or crafting an intuitive frontend with React, I am committed to delivering high-quality software.
              </p>
              <p>
                When I'm not coding, you can find me exploring new development tools, contributing to open-source, or honing my skills to stay at the forefront of modern web development.
              </p>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-30 dark:opacity-20 z-0"></div>
              <div className="relative bg-zinc-50 dark:bg-zinc-800 p-8 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-sm z-10">
                <h3 className="text-xl font-bold mb-4">Quick Information</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="font-semibold w-24">Role:</span>
                    <span className="text-zinc-600 dark:text-zinc-400">Java Full Stack Developer</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="font-semibold w-24">Location:</span>
                    <span className="text-zinc-600 dark:text-zinc-400">Remote / Relocatable</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="font-semibold w-24">Interests:</span>
                    <span className="text-zinc-600 dark:text-zinc-400">Web Dev, Cloud, UI/UX</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
