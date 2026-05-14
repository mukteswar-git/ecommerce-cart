import { useState } from "react";
import useCartStore from "../features/cart/store";
import toast from "react-hot-toast";

function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [loading, setLoading] = useState(false);

  const handleAdd = () => {
    setLoading(true);
    addToCart(product);
    toast.success("Item added to cart");

    setTimeout(() => setLoading(false), 300);
  };

  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-cover object-center rounded"
      />

      <h3 className="font-semibold text-lg">{product.title}</h3>
      <p className="text-gray-600 mb-2">₹{product.price}</p>

      <button
        onClick={handleAdd}
        disabled={loading}
        className="mt-auto bg-blue-500 hover:bg-blue-600 text-white py-1 rounded transition-all duration-200  disabled:opacity-50 cursor-pointer"
      >
        {loading ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;
