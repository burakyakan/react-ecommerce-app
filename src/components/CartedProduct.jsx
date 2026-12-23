import { useContext, useEffect, useRef, useState } from 'react';
import style from './CartedProduct.module.css';
import { Link } from "react-router-dom";
import { CartContext } from '../context/CartContext.js';
import productPath from '../utils/productPath.js';

function CartedProduct(props) {
  const { addToCart, cartItems, updateQuantity, removeFromCart } = useContext(CartContext);
  const cartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
  const quantity = Math.max(1, Number(props.quantity) || 1);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const copiedTimer = useRef(null);
  const productUrl = productPath(props);

  useEffect(() => () => window.clearTimeout(copiedTimer.current), []);

  async function shareProduct() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API is unavailable');
      }

      await navigator.clipboard.writeText(new URL(productUrl, window.location.origin).toString());
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }

    window.clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 3000);
  }

  function toggleFavorite() {
    if (!props.onToggleFavorite) return;
    const product = { ...props };
    delete product.isFavorite;
    delete product.onToggleFavorite;
    delete product.quantity;
    props.onToggleFavorite(product);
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
      <div>
        <Link to={productUrl}>
          <img src={props.imgUrl} alt={props.title} />
        </Link>

      </div>

      <div className={style.centerContainer}>
        <div className={style.productInfo}>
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
        </div>
        <div className={style.quantityBox}>
          <div className={style.amountChangeBox}>
            <button
              className={style.decreaseAmountButton}
              onClick={() => updateQuantity(props.id, quantity - 1)}
              disabled={quantity <= 1}
              aria-label={`Decrease ${props.title} quantity`}
              title="Adedi azalt"
            ></button>
            <span className={style.amountText} aria-live="polite">{quantity}</span>
            <button
              className={style.increaseAmountButton}
              onClick={() => addToCart(props)}
              disabled={cartQuantity >= 99}
              aria-label={`Increase ${props.title} quantity`}
              title={cartQuantity >= 99 ? "Sepet en fazla 99 ürün içerebilir" : "Adedi artır"}
            ></button>
          </div>
          <button
            className={style.removeItemButton}
            onClick={() => removeFromCart(props.id)}
            aria-label={`Remove ${props.title} from cart`}
            title="Sepetten kaldır"
          ></button>
          <button
            className={`${style.favoriteItemButton}${props.isFavorite ? ` ${style.favoriteActive}` : ""}`}
            onClick={toggleFavorite}
            aria-label={props.isFavorite ? "Favorilerden çıkar" : "Favorilere ekle"}
            aria-pressed={Boolean(props.isFavorite)}
            title={props.isFavorite ? "Favorilerden çıkar" : "Favorilere ekle"}
          ></button>
          <button
            className={style.shareItemButton}
            style={copied ? { backgroundImage: 'none' } : undefined}
            onClick={shareProduct}
            aria-label={copyFailed ? "Ürün bağlantısı kopyalanamadı" : copied ? "Ürün bağlantısı kopyalandı" : "Ürün bağlantısını kopyala"}
            title={copyFailed ? "Ürün bağlantısı kopyalanamadı" : copied ? "Ürün bağlantısı kopyalandı" : "Ürün bağlantısını kopyala"}
            aria-live="polite"
          >
            {copied && (
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#65522d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m20 6-11 11-5-5" />
              </svg>
            )}
          </button>


        </div>
      </div>

      <div className={style.rightContainer}>
        <div className={style.ratingBox}>
          <span className={style.ratingStars}>{addRatingStars()}</span>
          <span className={style.ratingNumber}> {props.rating}</span>
        </div>


        <div>
          <p className={style.price}>{formatPrice()}</p>
        </div>
      </div>



    </div>
  );

}
export default CartedProduct