"use client";

import React from "react";

const BlogListClient = () => {
  const cards = [
    {
      id: 1,
      title: "How Automation is Transforming CA Offices",
      description: "Join us for a full day of events sharing best practices from",
      author: "John Doe",
      authorDP: "https://randomuser.me/api/portraits/men/75.jpg",
      date: "Aug 15, 2025",
    },
    {
      id: 2,
      title: "How Automation is Transforming CA Offices",
      description: "Join us for a full day of events sharing best practices from",
      author: "Jane Smith",
      authorDP: "https://randomuser.me/api/portraits/women/65.jpg",
      date: "Aug 14, 2025",
    },
    {
      id: 3,
      title: "How Automation is Transforming CA Offices",
      description: "Join us for a full day of events sharing best practices from",
      author: "Alex Johnson",
      authorDP: "https://randomuser.me/api/portraits/men/32.jpg",
      date: "Aug 13, 2025",
    },
    // {
    //   id: 4,
    //   title: "How Automation is Transforming CA Offices",
    //   description: "Join us for a full day of events sharing best practices from",
    //   author: "Emma Williams",
    //   authorDP: "https://randomuser.me/api/portraits/women/44.jpg",
    //   date: "Aug 12, 2025",
    // },
  ];

  const cardImage = "/blog-img.webp";

  return (
 <div className="flex flex-wrap justify-center gap-10 max-w-7xl mx-auto px-4">
  {cards.map((card) => (
    <div
      key={card.id}
      className="bg-white rounded-lg shadow-md overflow-hidden border-b-4 border-blue-400
                 w-full sm:w-[48%] md:w-[30%] lg:w-[30%]"
    >
      <img src={cardImage} alt={card.title} className="w-full h-58 object-cover" />
      <div className="p-4">
        <h2 className="text-l font-semibold text-gray-900">{card.title}</h2>
        <p className="mt-2 text-gray-600 text-sm">{card.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={card.authorDP} alt={card.author} className="w-8 h-8 rounded-full" />
            <span className="text-gray-700 text-sm">{card.author}</span>
          </div>
          <span className="text-gray-500 text-sm">{card.date}</span>
        </div>
      </div>
    </div>
  ))}
</div>

  );
};

export default BlogListClient;
