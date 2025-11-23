import { motion } from "framer-motion";
import { Prism as SyntaxtHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";


const fadeInUp = {
    initial: { opacity: 0, y: 20},
    animate: { opacity: 1, y: 0},
    transition: { duration: 0.6 },
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};


export const Hero = () => {
    return (
        <motion.section id="home" className="hero" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
            
            <div className="hero-container">
                
                <motion.div className="hero-content" variants={staggerContainer} initial="initial" animate="animate">
                    
                    <motion.div className="hero-badge">
                        <span> Hello, I'm </span>
                    </motion.div>

                    <motion.h1 className="glitch" variants={fadeInUp} whileHover={{ scale: 1.02 }}> Alejandro García Ventura </motion.h1>
                    <motion.h2 className="hero-subtitle"> Software Engineer </motion.h2>
                    <motion.p className="hero-description">Recently graduated Software Engineer with solid knowledge in software development, databases, and web development. Seeking an opportunity to apply and further develop my technical and analytical skills. I am eager to join a team where I can contribute with innovative solutions, learn from experienced professionals, and grow within the field of information technology.</motion.p>
                    
                    <motion.div className="cta-buttons" variants={staggerContainer}>
                        <motion.a href="#projects" className="cta-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}> View my Work </motion.a>
                        <motion.a href="#contact" className="cta-secondary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}> Contact Me </motion.a>
                    </motion.div>

                    <motion.div className="social-links" variants={staggerContainer}>
                        <motion.a href="https://github.com/alejandrogarciaventura" target="_blank">
                            <i className="fab fa-github"></i>
                        </motion.a>
                        <motion.a href="https://www.linkedin.com/in/alejandro-garcia-ventura" target="_blank">
                            <i className="fab fa-linkedin"></i>
                        </motion.a>
                    </motion.div>

                </motion.div>

                <motion.div className="hero-image-container" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x:0}} transition={{ duration: 0.8, delay: 0.4}}>
                    <div className="code-display">
                        <SyntaxtHighlighter language="javascript" customStyle={{margin: 0, padding: "2rem", height: "100%", borderRadius: "20px", background: "rgba(30, 41, 59, 0.8)", backdropFilter: "blur(10px)", marginBottom: 50, }} style={vscDarkPlus}>
                            {`const aboutMe: DeveloperProfile = {
  codename: "Alejandro",
  origin: "🌍 Jalisco, Mexico",
  role: "Software Engineer",
  stack: {
    languages: ["JavaScript", "PHP", "SQL", "Python", "C", "C++"],
    frameworks: ["React", "Flask", "Tailwind CSS"],
  },
  traits: [
    "Teamwork",
    "Critical and Analytical Thinking",
    "Adaptability",
    "Attention to Detail",
    "Problem-solving",
  ],
  missionStatement:
    "Growing as a developer and as a person, one line of code at a time.",
  availability: "Eager to join a team and keep growing",
};`}
                        </SyntaxtHighlighter>
                    </div>

                    <motion.div className="floating-card" animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut"}}>
                        <div className="card-content">
                            <span className="card-icon"> 💻 </span>
                            <span className="card-text"> Passionate Dev ready to deploy.</span>
                        </div>
                    </motion.div>
                </motion.div>
            
            </div>

        </motion.section>
    )
}