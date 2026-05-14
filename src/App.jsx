import Cart from "./pages/Cart";
import ProductList from "./pages/ProductList";
import useCartStore from "./features/cart/store";

function App() {
  const totalItems = useCartStore((state) => state.totalItems);

  return (
    <div className="min-h-screen bg-gray-100 p-4 mg:p-6">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-3">
        E-Commerce Cart
        <span className="bg-blue-500 text-white px-2 py-1 rounded text-sm">
        {totalItems}
      </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Products */}
        <div className="lg:col-span-2">
          <ProductList />
        </div>

        {/* Cart */}
        <div className="bg-white p-4 rounded shadow">
          <Cart />
        </div>
      </div>
    </div>
  );
}

export default App;
