import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code2, Palette, Database, Cloud, Cpu, Terminal, Layers, Settings } from "lucide-react";

const Skills = ({ portfolioData }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code2,
      color: "from-cyan-500 to-blue-600",
      skills: ["React/Next.js", "JavaScript", "TypeScript", "HTML/CSS", "Tailwind"],
    },
    {
      title: "Backend Development",
      icon: Terminal,
      color: "from-blue-500 to-purple-600",
      skills: ["Node.js", "C# / VB.Net", "Python", "PHP", "Java", "Spring Boot"],
    },
    {
      title: "Mobile & Desktop",
      icon: Layers,
      color: "from-purple-500 to-pink-600",
      skills: ["Flutter", "Xamarin.Forms", "WPF-XAML", ".NET Framework"],
    },
    {
      title: "Database & Cloud",
      icon: Database,
      color: "from-green-500 to-emerald-600",
      skills: ["SQL/MySQL/SQLite", "Firebase", "MongoDB", "Cloud Services"],
    },
    {
      title: "Design & Tools",
      icon: Palette,
      color: "from-orange-500 to-red-600",
      skills: ["UI/UX Design", "Figma", "Adobe XD", "Photoshop"],
    },
    {
      title: "Business Tools",
      icon: Settings,
      color: "from-yellow-500 to-orange-600",
      skills: ["Power BI", "Power Apps", "Power Automate", "VBA & Macros"],
    },
  ];

  return (
    <section id="skills" ref={ref} className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-white">Technical </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks I use to build exceptional digital experiences.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="group relative"
              >
                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 h-full">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-4">{category.title}</h3>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skillIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: 0.1 * index + 0.05 * skillIndex }}
                        className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 hover:border-cyan-500/50 hover:bg-white/10 transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  {/* Hover effect gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300 pointer-events-none`}
                  ></div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Professional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Professional Skills</h3>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {portfolioData?.skills?.general?.map((skill, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.9 + 0.05 * index }}
                  className="px-5 py-2.5 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-full text-cyan-400 font-medium hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
