import { useContext, useEffect, useRef, useState } from 'react';
import style from './Products.module.css'
import { Link } from "react-router-dom";
import { CartContext } from '../context/CartContext.js';
import productPath from '../utils/productPath.js';

function Product(props) {
  const { addToCart, cartItems } = useContext(CartContext);
  const cartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartLimitReached = cartQuantity >= 99;
  const [addedToCart, setAddedToCart] = useState(false);
  const addedTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(addedTimer.current), []);

  function addToBasket() {
    const product = { ...props };
    delete product.isFavorite;
    delete product.onToggleFavorite;
    addToCart(product);
    setAddedToCart(true);
    window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => setAddedToCart(false), 2200);
  }

  function addToFavorites() {
    if (props.onToggleFavorite) {
      props.onToggleFavorite(props);
    }
  }

  function addRatingStars() {
    const r = props.rating;

    if (r >= 5.0) return "★★★★★";
    if (r >= 4.5) return "★★★★⯪";
    if (r >= 4.0) return "★★★★☆";
    if (r >= 3.5) return "★★⯪☆☆";
    if (r >= 3.0) return "★★★☆☆";
    if (r >= 2.5) return "★★⯪☆☆";
    if (r >= 2.0) return "★★☆☆☆";
    if (r >= 1.5) return "★⯪☆☆☆";
    if (r >= 1.0) return "★☆☆☆☆";
    if (r >= 0.5) return "⯪☆☆☆☆";

    return "☆☆☆☆☆";

  }

  function formatPrice() {
    const formattedPrice = props.price.toLocaleString('tr-TR', {
      style: 'decimal',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
    return formattedPrice + " TL";
  }

  return (
    <div className={style.container}>
      <Link to={productPath(props)}>
        <img src={props.imgUrl} alt={props.title} />
      </Link>

      <p className={style.brand}>{props.brand}</p>
      <p className={style.title}>{props.title}</p>
      <div className={style.specs}>
        {props.layout && <span>{props.layout}</span>}
        {props.accessories && <span>{props.accessories}</span>}
        {props.screenSize && <span>{props.screenSize} {props.category === "Akıllı Saat" ? " mm" : "\""}</span>}
        {props.ram && <span>{props.ram} GB</span>}
        {props.rom && <span>{props.rom} {props.rom >= 1 && props.rom <= 4 ? "TB" : "GB"}</span>}
        {props.connectivity && <span>{props.connectivity}</span>}
        {props.platform && <span>{props.platform}</span>}
        {props.age && <span>{props.category === "Oyun" ? "PEGI " : "+"} {props.age}</span>}
        {props.genre && <span>{props.genre}</span>}
        {props.screenResolution && <span>{props.screenResolution}</span>}
        {props.screenRefreshRate && <span>{props.screenRefreshRate} Hz</span>}
        {props.anc && <span>{props.anc ? "ANC" : null}</span>}
        {props.connectionType && <span>{props.connectionType}</span>}
        {props.screenTechnology && <span>{props.screenTechnology}</span>}
        {props.color && <span>{props.color}</span>}
      </div>
      <div>
        <span className={style.ratingStars}>{addRatingStars()}</span>
        <span> {props.rating}</span>
      </div>

      <p className={style.price}>{formatPrice()}</p>
      <div className={style.buttonBox}>
        <button
          className={`${style.addToBasketButton}${addedToCart ? ` ${style.addedToCart}` : ""}`}
          onClick={addToBasket}
          disabled={cartLimitReached}
          title={cartLimitReached ? "Sepet en fazla 99 ürün içerebilir" : undefined}
          aria-live="polite"
        >
          {addedToCart ? (
            <>
              Sepete Eklendi
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m20 6-11 11-5-5" />
              </svg>
            </>
          ) : 'Sepete Ekle'}
        </button>
        <button
          className={`${style.addToFavoritesButton}${props.isFavorite ? ` ${style.isFavorite}` : ""}`}
          onClick={addToFavorites}
          aria-label={props.isFavorite ? "Favorilerden kaldır" : "Favorilere ekle"}
          title={props.isFavorite ? "Favorilerden kaldır" : "Favorilere ekle"}
        ></button>
      </div>

    </div>
  );

}
export default Product