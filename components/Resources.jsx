import Image from "next/image";

export default function Resources() {
  const resources = [
    {
      title: "75% of our blogs rank on Google",
      desc: "We adhere to Google’s E-E-A-T guidelines and always curate user-centric content, which helps us rank on Google, every time!",
      titleColor: "text-purple-900",
      bgColor: "bg-purple-50",
    },
    {
      title: "Case studies designed to celebrate success",
      desc: "Easy-to-understand and thoughtfully designed case studies to understand the importance of content writing.",
      titleColor: "text-orange-300",
      bgColor: "bg-orange-50",
    },
    {
      title: "Content writing samples to showcase our expertise",
      desc: "100+ content samples to go through, curated in different tonalities, styles, and voices, using various content writing practices.",
      titleColor: "text-blue-600",
      bgColor: "bg-blue-50",
    },
  ];

  return (
    <section className="py-16">
      <div className="container container-max mx-auto px-4">
        <h2 className="text-center text-2xl md:text-3xl font-semibold">
          Check Out Our Resources
        </h2>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {resources.map((r) => (
            <article
              key={r.title}
              className={`rounded-2xl border border-gray-100 p-6 shadow-card ${r.bgColor}`}
            >
              <div className="h-10 w-10">
                <Image
                  src="/file.svg"
                  alt="Resource Icon"
                  width={40}
                  height={40}
                />
              </div>
              <h3 className={`mt-3 font-semibold ${r.titleColor}`}>{r.title}</h3>
              <p className="mt-2 text-sm text-ink-light">{r.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
