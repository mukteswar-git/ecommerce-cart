import useCartStore from "../features/cart/store";

function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCartStore();

  return (
    <div className="flex justify-between items-center border-b py-3">
      <div>
        <h4 className="font-medium">{item.title}</h4>
        <p className="text-sm text-gray-600">
          ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          disabled={item.quantity === 1}
          className="px-2 bg-gray-200 hover:bg-gray-300 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:hover:bg-gray-200 disabled:cursor-not-allowed"
        >
          -
        </button>

        <input
          type="number"
          className="w-16 px-2 py-1 border rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={item.quantity}
          min={1}
          onChange={(e) => {
            const value = Number(e.target.value);

            if (isNaN(value)) return;
            updateQuantity(item.id, value);
          }}
        />

        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="px-2 bg-gray-200 hover:bg-gray-300 transition-all duration-200 cursor-pointer "
        >
          +
        </button>

        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-500 ml-2 hover:text-red-600 cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default CartItem;
