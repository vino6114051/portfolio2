import React from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "Store Management System",
    description:
      "A complete store billing and inventory management system built using React.",
    features: [
      "Product listing",
      "Billing system",
      "User login",
      "Inventory updates",
    ],
    tech: ["React", "JavaScript", "CSS"],
    

  },

  {
    id: 2,
    title: "Employee Management System",
    description:
      "A React-based employee information and task management system.",
    features: [
      "Add employees",
      "Edit employee details",
      "Track daily tasks",
      "Role-based login",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS"],
  },

  {
    id: 3,
    title: "SkillSwap Platform",
    description:
      "A skill exchange platform where users can share skills and connect for learning.",
    features: [
      "User signup/login",
      "Post skills",
      "Search similar skills",
      "Profile match system",
    ],
    tech: ["React", "LocalStorage", "Routing"],
  },

  {
    id: 4,
    title: "Theater Booking System",
    description:
      "A movie ticket booking system with seat selection and booking summary.",
    features: [
      "Movie listing",
      "Seat selection",
      "Booking summary",
      "User authentication",
    ],
    tech: ["React", "React Router", "LocalStorage"],
  },
];

export default function Projects() {
  return (
    <section className="py-20 bg-slate-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <Link
            key={project.id}
            to="/project-details"
            state={{ project }}
            className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:scale-105 transition"
          >
            <h2 className="text-2xl text-cyan-300 font-bold mb-3">
              {project.title}
            </h2>
            <p className="text-gray-300 text-md">{project.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
