"use client";

export default function BlogCardGrid() {
  // Dummy array for 16 cards
  const cards = Array.from({ length: 16 });

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cards.map((_, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between p-4 border-b-4 border-blue-500 bg-white rounded-lg shadow-sm hover:shadow-md transition"
          >
            {/* Card Content */}
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold">
                8 Top Open-Source LLMs for 2024 and Their Users
              </h3>
              <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                <span className="bg-gray-100 px-2 py-1 rounded">Tag1</span>
                <span className="bg-gray-100 px-2 py-1 rounded">Tag2</span>
                <span className="bg-gray-100 px-2 py-1 rounded">Tag3</span>
              </div>
              <p className="text-gray-700 text-sm">
                Join us for a full day of event sharing best practices from.
              </p>
            </div>

            {/* Author & Date */}
            <div className="flex justify-between items-center text-gray-500 text-xs mt-4">
              <div className="flex items-center gap-2">
                <img
                  src="https://randomuser.me/api/portraits/men/75.jpg"  // Replace with actual author image
                  alt="Rohit Kadam"
                  className="w-6 h-6 rounded-full"
                />
                <span>Rohit Kadam</span>
              </div>
              <span>Aug 15, 2025</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
