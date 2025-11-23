"use client";

import { about, experience, skills, projects, certs, contact, commands } from "@/lib/data";
import { motion } from "framer-motion";

interface CommandOutputProps {
          command: string;
}

export function CommandOutput({ command }: CommandOutputProps) {
          const containerVariants = {
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
          };

          const itemVariants = {
                    hidden: { opacity: 0, x: -10 },
                    visible: { opacity: 1, x: 0 },
          };

          switch (command) {
                    case "about":
                              return (
                                        <motion.div
                                                  initial={{ opacity: 0 }}
                                                  animate={{ opacity: 1 }}
                                                  className="space-y-4 text-gray-300"
                                        >
                                                  <h2 className="text-xl font-bold text-green-400">{about.name}</h2>
                                                  <p className="text-cyan-400">{about.role}</p>
                                                  <p className="leading-relaxed max-w-2xl">{about.summary}</p>
                                        </motion.div>
                              );

                    case "skills":
                              return (
                                        <motion.div
                                                  variants={containerVariants}
                                                  initial="hidden"
                                                  animate="visible"
                                                  className="space-y-4"
                                        >
                                                  {Object.entries(skills).map(([category, items]) => (
                                                            <motion.div key={category} variants={itemVariants}>
                                                                      <h3 className="text-green-400 capitalize mb-2">{category}:</h3>
                                                                      <div className="flex flex-wrap gap-2">
                                                                                {items.map((skill) => (
                                                                                          <span key={skill} className="text-gray-300">
                                                                                                    {skill}
                                                                                          </span>
                                                                                ))}
                                                                      </div>
                                                            </motion.div>
                                                  ))}
                                        </motion.div>
                              );

                    case "experience":
                              return (
                                        <motion.div
                                                  variants={containerVariants}
                                                  initial="hidden"
                                                  animate="visible"
                                                  className="space-y-6"
                                        >
                                                  {experience.map((exp, idx) => (
                                                            <motion.div key={idx} variants={itemVariants} className="space-y-1">
                                                                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                                                                                <h3 className="text-green-400 font-bold">{exp.role}</h3>
                                                                                <span className="text-gray-500 text-sm">{exp.period}</span>
                                                                      </div>
                                                                      <div className="text-cyan-400">
                                                                                {exp.company} <span className="text-gray-500">| {exp.type}</span>
                                                                      </div>
                                                                      <p className="text-gray-300 text-sm">{exp.desc}</p>
                                                                      {exp.projects && (
                                                                                <ul className="list-disc list-inside text-gray-400 text-xs pl-2 mt-1">
                                                                                          {exp.projects.map((p, i) => (
                                                                                                    <li key={i}>{p}</li>
                                                                                          ))}
                                                                                </ul>
                                                                      )}
                                                            </motion.div>
                                                  ))}
                                        </motion.div>
                              );

                    case "projects":
                              return (
                                        <motion.div
                                                  variants={containerVariants}
                                                  initial="hidden"
                                                  animate="visible"
                                                  className="grid gap-4 sm:grid-cols-2"
                                        >
                                                  {projects.map((project, idx) => (
                                                            <motion.div
                                                                      key={idx}
                                                                      variants={itemVariants}
                                                                      className="border border-gray-800 p-4 rounded bg-gray-900/50"
                                                            >
                                                                      <h3 className="text-green-400 font-bold mb-1">{project.name}</h3>
                                                                      <p className="text-gray-400 text-sm mb-2">{project.desc}</p>
                                                                      <p className="text-cyan-400 text-xs font-mono">{project.tech}</p>
                                                            </motion.div>
                                                  ))}
                                        </motion.div>
                              );

                    case "certs":
                              return (
                                        <motion.ul
                                                  variants={containerVariants}
                                                  initial="hidden"
                                                  animate="visible"
                                                  className="space-y-2 list-disc list-inside text-gray-300"
                                        >
                                                  {certs.map((cert, idx) => (
                                                            <motion.li key={idx} variants={itemVariants}>
                                                                      {cert}
                                                            </motion.li>
                                                  ))}
                                        </motion.ul>
                              );

                    case "contact":
                              return (
                                        <motion.div
                                                  variants={containerVariants}
                                                  initial="hidden"
                                                  animate="visible"
                                                  className="space-y-2"
                                        >
                                                  {Object.entries(contact).map(([key, value]) => (
                                                            <motion.div key={key} variants={itemVariants} className="flex gap-2">
                                                                      <span className="text-green-400 w-24 capitalize">{key}:</span>
                                                                      <a
                                                                                href={key === "email" ? `mailto:${value}` : `https://${value}`}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="text-cyan-400 hover:underline"
                                                                      >
                                                                                {value}
                                                                      </a>
                                                            </motion.div>
                                                  ))}
                                        </motion.div>
                              );

                    case "help":
                              return (
                                        <motion.div
                                                  variants={containerVariants}
                                                  initial="hidden"
                                                  animate="visible"
                                                  className="grid grid-cols-2 gap-2 max-w-md"
                                        >
                                                  {commands.map((cmd) => (
                                                            <motion.div key={cmd.cmd} variants={itemVariants} className="flex gap-4">
                                                                      <span className="text-green-400 w-24">{cmd.cmd}</span>
                                                                      <span className="text-gray-500">{cmd.desc}</span>
                                                            </motion.div>
                                                  ))}
                                        </motion.div>
                              );

                    default:
                              return (
                                        <div className="text-red-400">
                                                  Command not found: {command}. Type <span className="text-green-400">help</span> for available commands.
                                        </div>
                              );
          }
}
