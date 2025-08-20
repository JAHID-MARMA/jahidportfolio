import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Calendar } from 'lucide-react';

const Experience: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      period: "2022 - Present",
      description: "Leading a team of 5 developers in building scalable web applications. Implemented microservices architecture reducing system response time by 40%.",
      achievements: [
        "Led migration from monolith to microservices",
        "Reduced API response time by 40%",
        "Mentored 3 junior developers"
      ]
    },
    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      location: "New York, NY",
      period: "2020 - 2022",
      description: "Developed and maintained multiple client projects using React, Node.js, and PostgreSQL. Collaborated with design team to implement pixel-perfect UIs.",
      achievements: [
        "Delivered 15+ client projects",
        "Improved code quality by 60%",
        "Implemented CI/CD pipeline"
      ]
    },
    {
      title: "Frontend Developer",
      company: "WebAgency Pro",
      location: "Remote",
      period: "2019 - 2020",
      description: "Built responsive web applications and e-commerce platforms. Worked closely with UX designers to create engaging user experiences.",
      achievements: [
        "Built 20+ responsive websites",
        "Increased conversion rates by 25%",
        "Optimized site performance"
      ]
    },
    {
      title: "Junior Developer",
      company: "Code Solutions Inc",
      location: "Boston, MA",
      period: "2018 - 2019",
      description: "Started my career as a junior developer, learning modern web technologies and best practices while contributing to various projects.",
      achievements: [
        "Completed 10+ small projects",
        "Learned React and Node.js",
        "Collaborated with senior team"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Work Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My professional journey and the impact I've made at various organizations.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-primary-200"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                }`}>
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-900">
                        {exp.title}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500 mt-1 sm:mt-0">
                        <Calendar size={16} className="mr-1" />
                        {exp.period}
                      </div>
                    </div>
                    
                    <div className="flex items-center text-primary-600 mb-3">
                      <h4 className="font-semibold mr-3">{exp.company}</h4>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin size={16} className="mr-1" />
                        {exp.location}
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4">
                      {exp.description}
                    </p>
                    
                    <div className="space-y-2">
                      <h5 className="font-semibold text-gray-900">Key Achievements:</h5>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-start">
                            <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
