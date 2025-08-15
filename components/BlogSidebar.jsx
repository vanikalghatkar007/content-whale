// // components/BlogSidebar.jsx
// "use client";

// import { useEffect, useState } from "react";

// export default function BlogSidebar() {
//   const [recent, setRecent] = useState([]);

//   useEffect(() => {
//     async function load() {
//       try {
//         const res = await fetch("/api/blog");
//         const json = await res.json();
//         setRecent((json.posts || []).slice(0, 5));
//       } catch {
//         setRecent([]);
//       }
//     }
//     load();
//   }, []);

//   return (
//     <div className="space-y-6">
//       {/* Search (also present in hero; kept for convenience) */}
//       <div className="rounded-lg border p-4 bg-white shadow">
//         <h4 className="font-semibold">Search</h4>
//         <input placeholder="Search articles" className="mt-3 w-full rounded-lg border px-3 py-2 text-sm" />
//       </div>

//       {/* Recent posts */}
//       <div className="rounded-lg border p-4 bg-white shadow">
//         <h4 className="font-semibold">Latest Posts</h4>
//         <ul className="mt-3 space-y-3">
//           {recent.length === 0 && <li className="text-sm text-ink-light">No recent posts</li>}
//           {recent.map((r) => (
//             <li key={r.id} className="flex items-center gap-3">
//               <img src={r.image} alt={r.title} className="w-16 h-12 object-cover rounded" />
//               <div>
//                 <a href={`/blog/${r.slug || r.id}`} className="text-sm font-medium">{r.title}</a>
//                 <div className="text-xs text-ink-mute">{r.date}</div>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Categories */}
//       <div className="rounded-lg border p-4 bg-white shadow">
//         <h4 className="font-semibold">Categories</h4>
//         <div className="mt-3 flex flex-wrap gap-2">
//           {["SEO","Content","Case Study","Localization","Growth"].map((c) => (
//             <button key={c} className="px-3 py-1 rounded-full bg-gray-100 text-sm">{c}</button>
//           ))}
//         </div>
//       </div>

//       {/* Newsletter CTA */}
//       <div className="rounded-lg border p-4 bg-white shadow">
//         <h4 className="font-semibold">Get new posts by email</h4>
//         <p className="text-sm text-ink-light mt-2">No spam — unsubscribe anytime.</p>
//         <div className="mt-3 flex gap-2">
//           <input className="flex-1 rounded-lg border px-3 py-2 text-sm" placeholder="you@company.com" />
//           <button className="rounded-lg bg-indigo-600 text-white px-3">Join</button>
//         </div>
//       </div>
//     </div>
//   );
// }
