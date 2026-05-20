export default function FeaturedShoes() {
  const shoes = [1, 2, 3, 4];

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold">Featured Shoes</h2>

      <div className="grid md:grid-cols-4 gap-6 mt-6">
        {shoes.map((item) => (
          <div
            key={item}
            className="
bg-zinc-900
rounded-2xl
overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              className="h-52 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="font-bold">Nike Air Max</h3>

              <p className="text-zinc-400">Rp 450.000</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
