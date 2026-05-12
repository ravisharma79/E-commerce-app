import { useEffect, useState } from "react";

import axios from "axios";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <section className="bg-black text-white py-20 px-10">
        <h1 className="text-5xl font-bold mb-4">
          DevOps E-Commerce Platform
        </h1>

        <p className="text-xl text-gray-300">
          Full Stack + Docker + CI/CD +
          Nginx + Apache + Jenkins
        </p>
      </section>

      <section className="p-10">
        <h2 className="text-3xl font-bold mb-8">
          Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white p-6 rounded-xl shadow"
            >
              <h3 className="text-2xl font-semibold mb-2">
                {product.name}
              </h3>

              <p className="text-gray-600 mb-4">
                {product.description}
              </p>

              <p className="text-xl font-bold">
                ₹ {product.price}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}