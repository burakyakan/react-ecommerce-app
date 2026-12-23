import { useEffect, useState } from "react";
import { CartContext } from "./CartContext";

function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('userCart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('userCart', JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(product) {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) => {
          return item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item;
        });
      }
      else {
        return [...prevItems, { ...product, quantity: 1 }];
      }

    });
  }

  function removeFromCart(productId) {
    setCartItems((prevItems) => {
      return prevItems.filter((item) => item.id !== productId);
    });
  }

  function clearCart() {
    setCartItems([]);
  }




  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );

}

export default CartProvider