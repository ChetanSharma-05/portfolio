import { motion } from 'framer-motion';
import { FaJava, FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa';
import { SiJavascript, SiSpringboot, SiMysql, SiTailwindcss } from 'react-icons/si';

const skillsData = [
  { name: 'Java', icon: <FaJava className="text-5xl text-[#007396]" /> },
  { name: 'Spring Boot', icon: <SiSpringboot className="text-5xl text-[#6DB33F]" /> },
  { name: 'JavaScript', icon: <SiJavascript className="text-5xl text-[#F7DF1E]" /> },
  { name: 'React', icon: <FaReact className="text-5xl text-[#61DAFB]" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-5xl text-[#339933]" /> },
  { name: 'MySQL', icon: <SiMysql className="text-5xl text-[#4479A1]" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-5xl text-[#06B6D4]" /> },
  { name: 'Git', icon: <FaGitAlt className="text-5xl text-[#F05032]" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="text-indigo-500">Skills</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            A look at my technical expertise and the tools I use to build scalable web applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-center items-center">
          {skillsData.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 flex flex-col items-center justify-center gap-4 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="flex-shrink-0">{skill.icon}</div>
              <p className="font-medium text-center">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
