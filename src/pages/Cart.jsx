import { useContext } from 'react';
import style from './Cart.module.css';
import CartedProduct from '../components/CartedProduct';
import { CartContext } from '../context/CartContext.js';

function Cart({ favorites = [], onToggleFavorite }) {
  const { cartItems } = useContext(CartContext);
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const freeShipping = subtotal >= 5000;
  const formatPrice = (price) => `${price.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })} TL`;

  return (
    <div className={style.mainBox}>
      <h2>Sepet</h2>

      <div className={style.contentBox}>
        <div className={style.itemsBox}>
          {cartItems.length ? cartItems.map((item) => (
            <CartedProduct
              key={item.id}
              {...item}
              isFavorite={favorites.some((favorite) => (typeof favorite === 'number' ? favorite : favorite?.id) === item.id)}
              onToggleFavorite={onToggleFavorite}
            />
          )) : <p className={style.emptyCart}>Sepetiniz boş.</p>}
        </div>

        <div className={style.cartInfoBox}>
          <div className={style.summaryHeading}>
            <h3>Sepet Özeti</h3>
            <span>{itemCount} ürün</span>
          </div>
          <div className={style.summaryRows}>
            <div className={style.summaryRow}>
              <span>Ara toplam</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div className={style.summaryRow}>
              <span>Kargo</span>
              <strong className={freeShipping ? style.freeShipping : ""}>
                {freeShipping ? "Ücretsiz" : "5000 TL üzeri alışverişte ücretsiz"}
              </strong>
            </div>
            <div className={style.summaryTotal}>
              <span>Ürünler toplamı</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
          </div>
          <p className={style.shippingNote}>
            {freeShipping
              ? "Siparişiniz ücretsiz kargo avantajından yararlanıyor."
              : "Kargo ücreti ödeme adımında hesaplanır. 5000 TL ve üzeri alışverişlerde kargo ücretsizdir."}
          </p>
          {itemCount >= 99 && <p className={style.cartLimitNote}>Sepetiniz 99 ürün sınırına ulaştı.</p>}
          <div className={style.promoCodeBox}>
            <label htmlFor="cart-promo-code">İndirim kodu</label>
            <div className={style.promoInputRow}>
              <input id="cart-promo-code" maxLength={15} type="text" placeholder="Kupon kodu" />
              <button type="button">Uygula</button>
            </div>
          </div>
          <button className={style.toCheckOutButton} type="button">Sepeti Onayla</button>
        </div>

      </div>

    </div>
  );

}

export default Cart