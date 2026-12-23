import { useContext, useEffect, useState } from 'react'
import ScrollToTop from './components/ScrollToTop.jsx'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Footer from './components/Footer.jsx'
import AnnouncementBar from './components/AnnouncementBar.jsx';
import ProductsDetailed from './pages/ProductsDetailed.jsx'
import FAQ from './pages/Faq.jsx'
import About from './pages/About.jsx'
import KVKK from './pages/KVKK.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import TermsAndConditions from './pages/TermsAndConditions.jsx'
import DistanceSalesAgreement from './pages/DistanceSalesAgreement.jsx'
import CustomerServices from './pages/CustomerServices.jsx'
import Cart from './pages/Cart.jsx'
import { Routes, Route } from 'react-router-dom'
import Favorites from './pages/Favorites.jsx'
import Account from './pages/Account.jsx'
import { CartContext } from './context/CartContext.js'


function App() {
  const { cartItems } = useContext(CartContext);
  const [globalSearchTerm, setGlobalSearchTerm] = useState("");
  const cartCount = cartItems.reduce((count, item) => count + (Number(item.quantity) || 0), 0);

  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem("favorites");
      const parsedFavorites = savedFavorites ? JSON.parse(savedFavorites) : [];
      return Array.isArray(parsedFavorites) ? parsedFavorites : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleToggleFavorite = (product) => {
    const productId = typeof product === "number" ? product : product.id;

    setFavorites(prevFavorites => {
      const isAlreadyFavorite = prevFavorites.some(item =>
        (typeof item === "number" ? item : item.id) === productId
      );
      const nextFavorites = isAlreadyFavorite
        ? prevFavorites.filter(item => (typeof item === "number" ? item : item.id) !== productId)
        : [...prevFavorites, typeof product === "object" ? product : productId];

      localStorage.setItem("favorites", JSON.stringify(nextFavorites));
      return nextFavorites;
    });
  }

  return (
    <div>
      <ScrollToTop></ScrollToTop>
      <AnnouncementBar></AnnouncementBar>
      <Header globalSearchTerm={globalSearchTerm} setGlobalSearchTerm={setGlobalSearchTerm} cartCount={cartCount}></Header>
      <Routes>
        <Route path='/' element={<Home globalSearchTerm={globalSearchTerm} setGlobalSearchTerm={setGlobalSearchTerm} favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
        <Route path="/urun/:category/:brand/:title/:id" element={<ProductsDetailed globalSearchTerm={globalSearchTerm} setGlobalSearchTerm={setGlobalSearchTerm} favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
        <Route path='/sepet' element={<Cart favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
        <Route path='/favorilerim' element={<Favorites favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
        <Route path='/hesabim' element={<Account />} />
        <Route path="/sss" element={<FAQ />} />
        <Route path="/hakkimizda" element={<About />} />
        <Route path="/kvkk-aydinlatma-metni" element={<KVKK />} />
        <Route path="/gizlilik-sozlesmesi" element={<PrivacyPolicy />} />
        <Route path="/kullanim-kosullari" element={<TermsAndConditions />} />
        <Route path="/mesafeli-satis-sozlesmesi" element={<DistanceSalesAgreement />} />
        <Route path="/musteri-hizmetleri" element={<CustomerServices />} />


      </Routes>
      <Footer></Footer>
    </div>


  )
}

export default App