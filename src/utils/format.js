export const formatPrice = (price) => {
  return `₹${price.toFixed(2)}`;
};

export const formatTitle = (title) => {
  return title.length > 20 ? title.slice(0, 20) + "..." : title;
};