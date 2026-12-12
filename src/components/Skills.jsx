import { motion } from "framer-motion";
import { Tilt } from "react-tilt";
import { Code, Server, Database } from "lucide-react";

const skillCategories = [
  {
    title: "Languages & Core",
    icon: <Code className="w-6 h-6 text-emerald-400" />,
    skills: ["C", "C++", "JavaScript", "Python", "Java (Basics)", "DSA (500+ solved)", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    title: "Frontend, Backend & Stacks",
    icon: <Server className="w-6 h-6 text-indigo-400" />,
    skills: ["HTML5", "CSS3", "React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "REST APIs", "JWT", "MVC", "MERN", "PERN"],
  },
  {
    title: "Databases, Tools & Certifications",
    icon: <Database className="w-6 h-6 text-rose-400" />,
    skills: ["MongoDB", "PostgreSQL", "MySQL", "NumPy", "Pandas", "Matplotlib", "NetworkX", "Git", "GitHub", "Postman", "Google Cloud GenAI", "Forage SWE Simulation"],
  },
];

const defaultTiltOptions = {
  reverse: false,
  max: 10,
  perspective: 1000,
  scale: 1.01,
  speed: 1000,
  transition: true,
  axis: null,
  reset: true,
  easing: "cubic-bezier(.03,.98,.52,.99)",
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical Arsenal</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-indigo-500 rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Tilt options={defaultTiltOptions} className="h-full">
                <div className="glass-panel p-6 rounded-2xl h-full flex flex-col border border-border/40 hover:border-primary/50 transition-colors shadow-lg">
                  <div className="flex items-center gap-3 mb-4 border-b border-border/50 pb-3">
                    {category.icon}
                    <h3 className="text-base md:text-lg font-bold">{category.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs rounded-full bg-secondary text-secondary-foreground border border-border/50 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
