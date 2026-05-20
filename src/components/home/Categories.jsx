export default function Categories() {
  const categories = ["Nike", "Adidas", "Converse", "Vans", "New Balance"];

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold">Popular Brands</h2>

      <div className="flex gap-4 mt-6 flex-wrap">
        {categories.map((item) => (
          <div
            key={item}
            className="
px-6
py-3
rounded-full
bg-zinc-900"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
