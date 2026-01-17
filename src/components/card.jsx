import React from "react";

export default function ProfileCard({name , bio , image
}) {
  return (
    <div className="flex flex-wrap  bg-black">
      <div className="relative w-80 rounded-2xl border border-white/30 bg-zinc-900 m-5 p-6 text-center shadow-2xl">
        
        {/* Image */}
        <div className="mx-auto mb-5 h-40 w-40 overflow-hidden rounded-full border-4 border-blue-500">
          <img
            src="https://plus.unsplash.com/premium_photo-1740530839933-e3a88e73d389?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMHx8fGVufDB8fHx8fA%3D%3D" // replace with your image path
            alt="Profile"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Name */}
        <h2 className="text-2xl font-bold text-white">
          {name}
        </h2>

        {/* Description */}
        <p className="mt-3 text-sm text-gray-300">
          {bio}
        </p>

        {/* Button */}
        <button className="mt-6 rounded-lg bg-white px-6 py-2 text-sm font-semibold text-black transition hover:scale-105" onClick={()=>{
         window.open(
      "https://www.instagram.com/nagesh_soni__/?next=%2F",
      "_blank"
    )
        }}>
          View Profile
        </button>
      </div>
    </div>
  );
}
