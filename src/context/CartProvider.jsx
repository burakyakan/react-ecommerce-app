import { useEffect, useState } from "react";
import { CartContext } from "./CartContext";

const MAX_CART_QUANTITY = 99;

function loadCartItems() {
  try {
    const savedCart = localStorage.getItem('userCart');
    const parsedCart = savedCart ? JSON.parse(savedCart) : [];
    if (!Array.isArray(parsedCart)) return [];

    return parsedCart.reduce((items, item) => {
      if (!item || item.id == null) return items;
      const totalQuantity = items.reduce((total, cartItem) => total + cartItem.quantity, 0);
      if (totalQuantity >= MAX_CART_QUANTITY) return items;

      const requestedQuantity = Math.max(1, Math.floor(Number(item.quantity) || 1));
      const existingIndex = items.findIndex((cartItem) => cartItem.id === item.id);
      if (existingIndex >= 0) {
        const quantity = Math.min(requestedQuantity, MAX_CART_QUANTITY - totalQuantity);
        return items.map((cartItem, index) =>
          index === existingIndex
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        );
      }

      const quantity = Math.min(requestedQuantity, MAX_CART_QUANTITY - totalQuantity);
      return [...items, { ...item, quantity }];
    }, []);
  } catch {
    return [];
  }
}

function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCartItems);

  useEffect(() => {
    localStorage.setItem('userCart', JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(product) {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      const totalQuantity = prevItems.reduce((total, item) => total + item.quantity, 0);
      if (totalQuantity >= MAX_CART_QUANTITY) return prevItems;

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (Number(item.quantity) || 1) + 1 }
            : item
        );
      }

      return [...prevItems, { ...product, quantity: 1 }];
    });
  }

  function updateQuantity(productId, quantity) {
    const nextQuantity = Math.min(MAX_CART_QUANTITY, Math.max(1, Math.floor(Number(quantity) || 1)));
    setCartItems((prevItems) => {
      const otherQuantity = prevItems.reduce(
        (total, item) => total + (item.id === productId ? 0 : item.quantity),
        0
      );
      const cappedQuantity = Math.min(nextQuantity, MAX_CART_QUANTITY - otherQuantity);
      return prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: Math.max(1, cappedQuantity) } : item
      );
    });
  }

  function removeFromCart(productId) {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setCartItems([]);
  }




  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );

}

export default CartProvider