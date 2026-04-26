import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-zinc-50 dark:bg-zinc-950 py-12 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <a href="#home" className="mb-6 flex flex-col items-center group">
          <img src="/profile.jpg" alt="Chetan Sharma" className="w-16 h-16 rounded-full object-cover border-2 border-zinc-200 dark:border-zinc-700 shadow-sm transition-transform group-hover:scale-105" />
        </a>
        
        <div className="flex gap-6 mb-8">
          <a href="https://github.com/ChetanSharma-05" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white transition-all transform hover:-translate-y-1">
            <FiGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/chetansharmabth/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white transition-all transform hover:-translate-y-1">
            <FiLinkedin size={20} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white transition-all transform hover:-translate-y-1">
            <FiTwitter size={20} />
          </a>
        </div>
        
        <p className="text-zinc-500 dark:text-zinc-500 text-sm text-center">
          &copy; {new Date().getFullYear()} Chetan Sharma. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
