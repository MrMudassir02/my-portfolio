import React from "react";
import weatherImg from "../assets/weather.png";
import quizImg from "../assets/quiz.png";
import todoImg from "../assets/todo.png";

const projects = [
    {
        title: "Weather App",
        desc: "Real-time weather data using OpenWeather API.",
        image: weatherImg,
        live: "https://mrmudassir02.github.io/city-weather-check-by-api/",
        github: "https://github.com/MrMudassir02/city-weather-check-by-api",
    },
    {
        title: "Quiz App",
        desc: "Responsive Quiz App with Dark/Light toggle.",
        image: quizImg,
        live: "https://mrmudassir02.github.io/Quiz-App/",
        github: "https://github.com/MrMudassir02/Quiz-App",
    },
    {
        title: "To Do Website",
        desc: "Task manager with local storage & smooth UI.",
        image: todoImg,
        live: "https://mrmudassir02.github.io/to-do-website/",
        github: "https://github.com/MrMudassir02/to-do-website",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-28 fade-in"
            style={{ background: "var(--surface)", color: "var(--text)" }}
        >
            <div className="container-max text-center glass-card">
                <h2 className="text-3xl md:text-4xl text-accent font-semibold mb-14">
                    Featured Projects
                </h2>

                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, i) => (
                        <div
                            key={i}
                            className="group relative overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_#00ff88] h-64"
                        >
                            {/* Image fills the card */}
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                loading="lazy"
                            />

                            {/* Overlay */}
                            <div
                                className="absolute inset-0 bg-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-6"
                                aria-hidden="true"
                            >
                                <h3 className="text-xl font-semibold mb-2 text-white">
                                    {project.title}
                                </h3>

                                <p className="text-gray-300 text-sm mb-5 max-w-xs">
                                    {project.desc}
                                </p>    

                                <div className="flex gap-4">
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn px-5 py-2 bg-accent text-black font-semibold rounded hover:bg-accentHover transition"
                                    >
                                        Live Demo
                                    </a>

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="px-5 py-2 border border-accent text-accent font-semibold rounded hover:bg-accent hover:text-black transition"
                                    >
                                        GitHub
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
