import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-20 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <p className="text-indigo-500 dark:text-indigo-400 font-medium mb-4 tracking-wide uppercase">
              Hello, World! I am
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              Chetan <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Sharma</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-zinc-600 dark:text-zinc-400 font-medium mb-6">
              Java Full Stack Developer
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto md:mx-0">
              Passionate about building robust web applications and solving complex problems. Specialized in Java, Spring Boot, React, and modern web technologies.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#projects"
                className="px-8 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-indigo-500/30 text-center border border-transparent"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-8 py-3 rounded-full bg-white dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 hover:border-indigo-500 dark:hover:border-indigo-400 font-medium transition-all transform hover:-translate-y-1 text-center shadow-sm"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative w-full max-w-md mx-auto"
          >
            <div className="aspect-square relative rounded-full bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 p-2 border-2 border-indigo-500/30">
              <div className="w-full h-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden flex items-center justify-center border-4 border-white dark:border-zinc-950 shadow-2xl">
                <img src="/profile.jpg" alt="Chetan Sharma" className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
