import { useLocation, Link } from "react-router-dom";

function ProjectDetails() {
  const location = useLocation();
  const { project } = location.state || {};

  if (!project) {
    return (
      <section className="py-20 bg-slate-900 min-h-screen flex justify-center items-center">
        <h2 className="text-white text-2xl">Project Not Found</h2>
      </section>
    );
  }

  return (
    <section className="py-16 bg-slate-900 min-h-screen">
      <div className="max-w-5xl mx-auto px-4">

        {/* Back Button */}
        <Link
          to="/"
          className="inline-block mb-6 px-4 py-2 bg-slate-800 text-cyan-400 rounded-lg hover:bg-slate-700 transition"
        >
          ← Back
        </Link>

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-cyan-400 mb-4">
          {project.title}
        </h1>

        {/* Description */}
        <p className="text-gray-300 text-lg mb-10 leading-relaxed">
          {project.description}
        </p>

        {/* Features */}
        <h2 className="text-2xl font-semibold text-white mb-3">Key Features</h2>

        <ul className="list-disc ml-6 text-gray-300 mb-10 space-y-2">
          {project.features.map((item: string, index: number) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        {/* Tech Stack */}
        <h2 className="text-2xl font-semibold text-white mb-3">
          Tech Stack Used
        </h2>

        <div className="flex flex-wrap gap-3 mb-10">
          {project.tech.map((tech: string, index: number) => (
            <span
              key={index}
              className="px-4 py-2 bg-slate-800 text-gray-300 rounded-full border border-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectDetails;
