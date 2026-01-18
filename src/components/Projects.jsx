import { motion } from "framer-motion"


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


export const Projects = () => {
    return <motion.section id="projects" className="projects" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <motion.h2 variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
             My projects 
        </motion.h2>

             <motion.div className="project-grid" variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }}>

                <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10, transition: { duration: 0.2 } }}>
                    
                    <motion.div className="project-image" style={{backgroundImage: "url('/projects/mindmatebot.png')"}} whileHover={{ scale: 1.05, transition: { duration: 0.2 } }} />
                        <h3> MindMateBot</h3>
                        <p> 
                            Developed as a Capstone Project for my degree. A mental wellness platform featuring a 24/7 virtual assistant designed to reduce stigma, providing educational resources and a direct channel to professional help. 
                        </p>
                        <div className="project-tech">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>Python</span>
                            <span>Flask</span>
                        </div>
                    

                </motion.div>

                <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10, transition: { duration: 0.2 } }}>
                    
                    <motion.div className="project-image" style={{backgroundImage: "url('/projects/udgpaginaprincipal.png')"}} whileHover={{ scale: 1.05, transition: { duration: 0.2 } }} />
                        <h3> Universidad de Guadalajara</h3>
                        <p> 
                            Contributed to the development and maintenance of the University of Guadalajara's main website. Responsible for content integration and updates for the Rectory administration. 
                        </p>
                        <div className="project-tech">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>Drupal</span>
                        </div>
                    

                </motion.div>

                <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10, transition: { duration: 0.2 } }}>
                    
                    <motion.div className="project-image" style={{backgroundImage: "url('/projects/udgpaginaprimercontacto.png')"}} whileHover={{ scale: 1.05, transition: { duration: 0.2 } }} />
                        <h3> Universidad de Guadalajara</h3>
                        <p> 
                            Performed maintenance and deployed updates to the live production environment of the 'Mi Primer Contacto' platform for the University of Guadalajara.
                        </p>
                        <div className="project-tech">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>Drupal</span>
                        </div>
                    

                </motion.div>

                <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10, transition: { duration: 0.2 } }}>
                    
                    <motion.div className="project-image" style={{backgroundImage: "url('/projects/webscrapingdasboard.png')"}} whileHover={{ scale: 1.05, transition: { duration: 0.2 } }} />
                        <h3> Market Intelligence & Web Scraping</h3>
                        <p> 
                            Developed an End-to-End Business Intelligence solution to automate price monitoring for e-commerce. Built a Python bot using Selenium to scrape data from major wholesalers (Alibaba), implemented an ETL pipeline with Pandas for data cleaning, and deployed an interactive Streamlit dashboard for real-time market analysis.
                        </p>
                        <div className="project-tech">
                            <span>Python</span>
                            <span>Selenium</span>
                            <span>Streamlit</span>
                             <span>Pandas</span>
                              <span>ETL</span>
                        </div>
                    

                </motion.div>

                <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10, transition: { duration: 0.2 } }}>
                    
                    <motion.div className="project-image" style={{backgroundImage: "url('/projects/marketwatchai.png')"}} whileHover={{ scale: 1.05, transition: { duration: 0.2 } }} />
                        <h3> MarketWatch AI - E-commerce Automation System</h3>
                        <p> 
                            Developed a Full Stack solution to automate inventory management. Built a Django REST API to handle complex data modeling and a React (Vite) frontend for real-time control. The system features a custom Python bot (Playwright) that scrapes supplier data and uses Pillow to mathematically center and optimize thousands of product images (WebP), reducing manual work by 100%.
                        </p>
                        <div className="project-tech">
                            <span>React</span>
                            <span>Django</span>
                            <span>Python</span>
                             <span>Playwright</span>
                              <span>Image Processing</span>
                        </div>
                    

                </motion.div>

             </motion.div>

    </motion.section>
}