import React from "react";

function ProjectCard({ title, img, description, features, tech }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-[1.02] transition-transform">
      {/* Image */}
      <div className="h-48 w-full overflow-hidden">
        <img src={img} alt={title} className="w-full h-full object-cover" />
      </div>

      {/* Contenu */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{title}</h3>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{description}</p>

        <ul className="text-gray-600 dark:text-gray-300 text-sm space-y-1 mb-4">
          {features.map((f, idx) => (
            <li key={idx}>• {f}</li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {tech.map((t, idx) => (
            <span key={idx} className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded-full text-gray-800 dark:text-gray-200">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
