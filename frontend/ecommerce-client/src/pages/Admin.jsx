import { useEffect, useState } from "react";

import axios from "axios";

export default function Admin() {
  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
  });

  const token = localStorage.getItem("token");

  const fetchProducts = async () => {
    const response = await axios.get(
      "/api/products"
    );

    setProducts(response.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const createProduct = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "/api/products",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product created");

      fetchProducts();
    } catch (error) {
      console.error(error);

      alert("Unauthorized");
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(
        `/api/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchProducts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <form
        onSubmit={createProduct}
        className="flex flex-col gap-4 mb-10 max-w-md"
      >
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <button
          type="submit"
          className="bg-black text-white py-3 rounded"
        >
          Create Product
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow p-6 rounded-xl"
          >
            <h2 className="text-2xl font-bold">
              {product.name}
            </h2>

            <p className="text-gray-600 my-4">
              {product.description}
            </p>

            <p className="font-bold mb-4">
              ₹ {product.price}
            </p>

            <button
              onClick={() =>
                deleteProduct(product.id)
              }
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}