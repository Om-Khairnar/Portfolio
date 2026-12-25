import Image from "next/image";
import LineGradient from "../components/LineGradient";
import { motion } from "framer-motion";

// Skills data organized by categories
const skillsByCategory = [
  {
    category: "Programming Languages",
    skills: [
      { name: "C", logo: "/assets/lang/c.png", level: 90 },
      { name: "C++", logo: "/assets/lang/c++.png", level: 85 },
      { name: "Java", logo: "/assets/lang/java.png", level: 80 },
      { name: "JavaScript", logo: "/assets/lang/javascript.png", level: 95 },
      { name: "TypeScript", logo: "/assets/lang/typescript.png", level: 90 },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "HTML", logo: "/assets/lang/html.png", level: 95 },
      { name: "CSS", logo: "/assets/lang/css.png", level: 95 },
      { name: "Tailwind CSS", logo: "/assets/lang/tailwind.png", level: 90 },
      { name: "Bootstrap", logo: "/assets/lang/bootstrap.png", level: 85 },
      { name: "React.js", logo: "/assets/lang/react.png", level: 95 },
      { name: "Angular", logo: "/assets/lang/angular.png", level: 85 },
      { name: "Next.js", logo: "/assets/lang/nextjs.png", level: 95 },
    ],
  },
  {
    category: "Backend & Tools",
    skills: [
      { name: "Node.js", logo: "/assets/lang/node.png", level: 90 },
      { name: "Git", logo: "/assets/lang/git.png", level: 95 },
      { name: "GitHub", logo: "/assets/lang/github copy.png", level: 95 },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL", logo: "/assets/lang/mysql.png", level: 85 },
      { name: "Firebase", logo: "/assets/lang/firebase.png", level: 90 },
    ],
  },
  {
    category: "Cloud",
    skills: [
      { name: "AWS", logo: "/assets/lang/amazon.png", level: 85 },
    ],
  },
];

// Skill Card Component
const SkillCard = ({ skill, index }) => (
  <motion.div
    className="group relative bg-deep-blue/50 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3 hover:bg-deep-blue/80 transition-all duration-300"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.4, delay: index * 0.05 }}
    whileHover={{ scale: 1.03 }}
  >
    <div className="relative w-12 h-12 rounded-lg overflow-hidden border-2 border-yellow/20 group-hover:border-yellow/40 transition-all duration-300">
      <Image src={skill.logo} alt={skill.name} fill sizes="48px" />
    </div>
    <div className="flex-1">
      <h3 className="font-playfair font-semibold text-white text-sm group-hover:text-yellow transition-colors duration-300">
        {skill.name}
      </h3>
      <div className="mt-1">
        <div className="h-1.5 bg-deep-blue/60 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-yellow to-orange rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, delay: 0.5 + index * 0.05 }}
          />
        </div>
      </div>
    </div>
  </motion.div>
);

// Category icons mapping
const getCategoryIcon = (categoryName) => {
  const icons = {
    "Programming Languages": "💻",
    "Frontend": "🎨",
    "Backend & Tools": "⚙️",
    "Databases": "🗄️",
    "Cloud": "☁️",
  };
  return icons[categoryName] || "✨";
};

// Category Section Component
const CategorySection = ({ category, index }) => (
  <motion.div
    className="mb-12"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={{
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0 },
    }}
    transition={{ duration: 0.6, delay: index * 0.15 }}
  >
    <div className="flex items-center gap-4 mb-6">
      <motion.div
        className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-r from-yellow to-red"
        initial={{ scale: 0, rotate: -15 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
      >
        <span className="text-2xl">{getCategoryIcon(category.category)}</span>
      </motion.div>
      <h3 className="font-playfair font-bold text-2xl text-white">
        {category.category}
      </h3>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow/50 to-transparent" />
    </div>

    <div className="grid xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {category.skills.map((skill, skillIndex) => (
        <SkillCard
          key={skill.name}
          skill={skill}
          index={skillIndex}
        />
      ))}
    </div>
  </motion.div>
);

// Stats Component
const StatsSection = () => (
  <motion.div
    className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 mb-12"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.5 }}
    variants={{
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0 },
    }}
    transition={{ duration: 0.6, staggerChildren: 0.1 }}
  >
  </motion.div>
);

const MySkills = () => {
  return (
    <section id="skills" className="pt-10 pb-24 px-4 sm:px-6">
      {/* HEADINGS */}
      <motion.div
        className="max-w-4xl mx-auto text-center mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={{
          hidden: { opacity: 0, y: -30 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-playfair font-semibold text-4xl md:text-5xl mb-6">
          MY <span className="text-red">SKILLS</span>
        </p>
        <div className="flex justify-center mb-6">
          <LineGradient width="w-2/3" />
        </div>
        <motion.p
          className="text-grey max-w-2xl mx-auto text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          A comprehensive toolkit of technologies I work with, organized by
          category. Each skill is marked with proficiency level based on
          experience and expertise.
        </motion.p>
      </motion.div>

      {/* Stats Overview */}
      <StatsSection />

      {/* Skills Categories */}
      <div className="max-w-6xl mx-auto">
        {skillsByCategory.map((category, index) => (
          <CategorySection
            key={category.category}
            category={category}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};

export default MySkills;