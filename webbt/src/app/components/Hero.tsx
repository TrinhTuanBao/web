export function Hero() {
  return (
    <section className="bg-gradient-to-br from-orange-50 to-yellow-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
            Delicious Food Delivered to Your Door
          </h1>
          <p className="text-lg sm:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Order from our wide selection of fresh meals, snacks, and beverages. Fast delivery, great taste!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition-opacity">
              Order Now
            </button>
            <button className="bg-white text-foreground px-8 py-3 rounded-lg hover:bg-accent transition-colors border border-border">
              View Menu
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
