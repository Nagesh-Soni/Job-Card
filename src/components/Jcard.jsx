import React from "react";

function JobCard({
  logo,
  company,
  time,
  title,
  tags = [],
  salary,
  location,
  saved = false,
}) {
  return (
    <div className="w-72 bg-white rounded-3xl shadow-lg p-5 m-6">
      
      {/* Top */}
      <div className="flex items-center justify-between">
        <img
          src={logo}
          alt={company}
          className="h-10 w-10 rounded-full object-cover"
        />

        <button className="text-xs px-3 py-1 rounded-full border border-gray-300">
          {saved ? "Saved" : "Save"}
        </button>
      </div>

      {/* Company & Title */}
      <div className="mt-4">
        <p className="text-sm text-gray-500">
          {company} <span className="text-xs">• {time}</span>
        </p>

        <h2 className="font-semibold text-lg mt-1">{title}</h2>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-3">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="text-xs bg-gray-100 px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-6">
        <div>
          <p className="font-semibold">{salary}</p>
          <p className="text-xs text-gray-400">{location}</p>
        </div>

        <button className="bg-black text-white px-4 py-2 rounded-xl text-sm hover:scale-105 transition">
          Apply now
        </button>
      </div>
    </div>
  );
}

export default JobCard;
