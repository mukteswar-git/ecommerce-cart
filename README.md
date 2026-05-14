# 🛒 E-Commerce Cart (React + Zustand)

## 🚀 Overview

A production-ready shopping cart application built with React and Zustand.
This project focuses on clean state management, performance optimization, and scalable frontend architecture.

It demonstrates how to manage global state efficiently without prop drilling, while keeping logic simple and maintainable.

---

## ✨ Features

* Add items to cart
* Remove items from cart
* Update product quantity
* Prevent duplicate entries (auto-increment quantity)
* Real-time total price calculation
* Persistent cart using localStorage
* Responsive UI with Tailwind CSS
* Optimized rendering using Zustand selectors

---

## 🧠 Tech Stack

* **React** – UI library (functional components + hooks)
* **Zustand** – Lightweight global state management
* **Tailwind CSS** – Utility-first styling

---

## 📸 Demo

![Demo](./public/demo.png)

---

## 🔗 Live Demo

👉 [View Live App](https://ecommerce-cart.vercel.app/)

---

## ⚙️ Installation & Setup

```bash
# Clone the repository
git clone <your-repo-link>

# Navigate to project
cd ecommerce-cart

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 📂 Project Structure

```bash
ecommerce-cart/
│
├── public/                    # Static assets
│
├── src/
│   ├── assets/                # Images, icons, etc.
│
│   ├── components/            # Reusable UI components
│   │   ├── CartItem.jsx
│   │   ├── CartSummary.jsx
│   │   ├── ProductCard.jsx
│   │
│   ├── pages/                 # Page-level components
│   │   ├── Cart.jsx
│   │   ├── ProductList.jsx
│   │
│   ├── hooks/                 # Custom hooks (state abstraction)
│   │   ├── useCart.js
│   │   ├── useCartSummary.js
│   │
│   ├── features/              # Feature-based logic (scalable structure)
│   │   └── cart/
│   │       ├── store.js       # Zustand store
│   │       ├── utils.js       # Cart-specific helpers
│   │
│   ├── data/                  # Static/mock data
│   │   ├── products.js
│   │
│   ├── utils/                 # Global utility functions
│   │   ├── format.js
│   │   ├── storage.js
│   │
│   ├── App.jsx                # Root component
│   ├── main.jsx               # Entry point
│   └── index.css             # Global styles
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```


---

## 🧩 State Management (Zustand)

This project uses Zustand for managing global cart state.

### Why Zustand?

* No Provider wrapping required
* Minimal boilerplate
* Fine-grained re-render control
* Easy persistence support

---

### Store Responsibilities

* Maintain cart items
* Add/remove/update products
* Compute derived values (total price, total items)

---

### Example Store

```javascript
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const existing = get().items.find(i => i.id === product.id);

        if (existing) {
          set({
            items: get().items.map(i =>
              i.id === product.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          });
        } else {
          set({
            items: [...get().items, { ...product, quantity: 1 }],
          });
        }
      },

      removeItem: (id) => {
        set({
          items: get().items.filter(item => item.id !== id),
        });
      },

      updateQuantity: (id, quantity) => {
        if (quantity < 1) return;

        set({
          items: get().items.map(item =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },
    }),
    {
      name: "cart-storage",
    }
  )
);

export default useCartStore;
```

---

## ⚡ Key Concepts Demonstrated

### 1. Global State Management

* Zustand replaces prop drilling
* Centralized cart logic

### 2. Derived State

* Total price and item count calculated dynamically
* No redundant state storage

### 3. Performance Optimization

* Components subscribe only to required state
* Avoid unnecessary re-renders

### 4. Persistence

* Cart stored in localStorage using Zustand middleware
* Data survives page reloads

### 5. Component Architecture

* Separation of UI and logic
* Reusable components

---

## 🧪 Edge Cases Handled

* Prevent quantity going below 1
* Avoid duplicate product entries
* Handle empty cart state
* Maintain state after refresh
* Safe updates using immutable patterns

---

## 🎯 Learning Outcomes

By building this project, you understand:

* When to use Zustand over Context
* How to structure scalable React apps
* How to manage complex state cleanly
* How to optimize rendering performance
* How to persist application state

---

## 📈 Possible Enhancements

* Product filtering and search
* Category-based browsing
* Checkout flow (multi-step)
* Authentication system
* Backend/API integration
* Animations (Framer Motion)
* Order history

---

## 🏁 Conclusion

This project demonstrates a clean and scalable approach to state management in React using Zustand.
It balances simplicity with performance, making it suitable for real-world frontend applications.

---

## 🧑‍💻 Author

**Mukteswar**

- GitHub: https://github.com/mukteswar-git
- LinkedIn: https://www.linkedin.com/in/mukteswar-dev/