import Product from '../components/Products.jsx';
import style from './Favorites.module.css';
import productsData from '../data/products.json';

function Favorites({ favorites = [], onToggleFavorite }) {
  const favoriteProducts = favorites
    .map((favorite) => {
      const favoriteId = typeof favorite === "number" ? favorite : favorite.id;
      return productsData.find((product) => product.id === favoriteId) || (
        typeof favorite === "object" ? favorite : null
      );
    })
    .filter(Boolean);

  return (
    <main className={style.page}>
      <header className={style.heading}>
        <h2 className={style.categoryTitle}>Favorilerim</h2>
        <h3 className={style.productCount}>{favoriteProducts.length} ürün</h3>
      </header>

      {favoriteProducts.length === 0 ? (
        <p className={style.emptyState}>Henüz favori ürününüz bulunmuyor.</p>
      ) : (
        <div className={style.products}>
          {favoriteProducts.map((product) => (
            <Product
              key={product.id}
              {...product}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Favorites;
