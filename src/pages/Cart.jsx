import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import useCartStore from "../features/cart/store";

function Cart() {
  const items = useCartStore((state) => state.items);
  const totalItems = useCartStore((state) => state.totalItems);

  return (
    <div>
      <h2 className="text-xl mt-6 mb-2">
        Cart ({totalItems} items)
      </h2>
      
      {items.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p className="text-lg">🛒 Your cart is empty</p>
          <p className="text-sm">Add some products to get started</p>
        </div>
      ) : (
        <>
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          <CartSummary />
        </>
      )}
    </div>
  );
}

export default Cart;
