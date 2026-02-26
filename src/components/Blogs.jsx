export default function Blogs() {
    const blogs = [
        {
            id: 1,
            date: "May 21, 2022",
            title: "Auto Detailing tricks",
            description:
                "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
            imageUrl:
                "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=400&q=80", // Replace with actual image URL if needed
            link: "#",
        },
        {
            id: 2,
            date: "May 21, 2022",
            title: "Keep car engine efficience",
            description:
                "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
            imageUrl:
                "https://images.unsplash.com/photo-1518655048521-f130df041f66?auto=format&fit=crop&w=400&q=80", // Replace with actual image URL if needed
            link: "#",
        },
    ];
    return (
        <section className="max-w-7xl mx-auto px-6 py-16">
            <h2 className="text-4xl font-bold mb-10 text-gray-900">
                Our Latest Blogs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {blogs.map(({ id, date, title, description, imageUrl, link }) => (
                    <div key={id} className="flex gap-6">
                        <img
                            src={imageUrl}
                            alt={title}
                            className="w-40 h-28 object-cover rounded-md"
                        />
                        <div>
                            <p className="text-sm text-blue-600 font-semibold">{date}</p>
                            <h3 className="font-semibold text-gray-900 mt-1">{title}</h3>
                            <p className="text-gray-600 mt-2 text-sm">{description}</p>
                            <a href={link} className="text-blue-600 font-semibold mt-3 block">
                                Read More
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}