export const calculateCartTotal = (items) => {
  return items.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
};

export const calculateCartCount = (items) => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

export const findCartItem = (items, id) => {
  return items.find(item => item.id === id);
};

export const updateItemQuantity = (items, id, quantity) => {
  return items.map(item =>
    item.id === id ? { ...item, quantity } : item
  );
};

export const getItemSubtotal = (item) => {
  return item.price * item.quantity;
};