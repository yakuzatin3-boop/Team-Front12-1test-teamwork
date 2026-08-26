import React from 'react'

function Herosection() {
  return (
    <section className="bg-gray-100">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-16 md:grid-cols-2 lg:px-8">

        {/* Left Content */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            New Collection
          </p>

          <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            Discover Your
            <span className="block text-blue-600">
              Perfect Style
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Shop the latest products at amazing prices. Find everything
            you need in one place.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
              Shop Now
            </button>

            <button className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50">
              Explore Products
            </button>
          </div>

          {/* Small Info */}
          <div className="mt-10 flex gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">10K+</h3>
              <p className="text-sm text-gray-500">Products</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900">5K+</h3>
              <p className="text-sm text-gray-500">Customers</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900">4.9</h3>
              <p className="text-sm text-gray-500">Rating</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
            alt="Ecommerce collection"
            className="h-[400px] w-full max-w-xl rounded-2xl object-cover shadow-xl"
          />
        </div>

      </div>
    </section>
  )
}

export default Herosection