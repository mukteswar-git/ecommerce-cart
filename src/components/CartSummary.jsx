import useCartStore from "../features/cart/store";

function CartSummary() {
  const totalPrice = useCartStore((state) => state.totalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  const handleClear = () => {
    if (confirm("Are you sure you wnat to clear the cart?")) {
      clearCart();
    }
  }

  return (
    <div className="mt-4 border-t pt-4">
      <h3 className="font-bold text-lg mb-2">Total: ₹{totalPrice.toLocaleString("en-IN")}</h3>

      <button
        onClick={handleClear}
        className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded cursor-pointer transition-all duration-200"
      >
        Clear Cart
      </button>
    </div>
  );
}

export default CartSummary;
