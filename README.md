# 🛒 E-Commerce Storefront

A modern, responsive, and feature-rich e-commerce storefront built with React, JavaScript, and CSS Modules. Designed to showcase product browsing, advanced filtering, favorites, shopping cart management, and a complete collection of customer and legal pages.

🔗 **Live Site:** [biraziburada.yakan.dev](https://biraziburada.yakan.dev)

![E-Commerce Storefront Preview](./preview.png)

## ✨ Features

- **Responsive E-Commerce UI:** Clean and practical storefront interface optimized for desktop and mobile devices.
- **Product Categories:** Browse products across phones, tablets, laptops, televisions, monitors, smartwatches, headphones, audio products, consoles, games, and accessories.
- **Advanced Filtering:** Filter products by brand, color, rating, category, and search term.
- **Flexible Sorting:** Sort products by price, rating, alphabetical order, ID, or random order.
- **Detailed Product Pages:** View product specifications, ratings, pricing, images, and descriptions.
- **Shopping Cart:** Add products, update quantities, remove items, and persist the cart using `localStorage`.
- **Favorites:** Save preferred products and access them from a dedicated favorites page.
- **Demo Account Pages:** Includes interactive sign-in and account creation screens with demo disclaimers.
- **Persistent State:** Cart and favorite selections are preserved between visits.
- **Customer Pages:** Includes FAQ, about, customer service, privacy policy, KVKK, terms, and distance sales agreement pages.

## 🛠️ Tech Stack

- **Framework:** React
- **Language:** JavaScript
- **Build Tool:** Vite
- **Routing:** React Router
- **Styling:** CSS Modules
- **State Management:** React Context API
- **State Persistence:** `localStorage`
- **Icons:** Custom SVG assets
- **Deployment:** Vercel

## 📁 Project Structure

```text
ecommerce-storefront/
├── public/
│   └── product_images/                 # Product preview images
├── src/
│   ├── assets/                         # Icons and shared image assets
│   ├── components/
│   │   ├── AnnouncementBar.jsx         # Promotional announcement bar
│   │   ├── CartedProduct.jsx           # Cart item component
│   │   ├── Filter.jsx                  # Product category navigation
│   │   ├── Footer.jsx                  # Site footer
│   │   ├── Header.jsx                  # Navigation and search header
│   │   ├── Products.jsx                # Product card component
│   │   └── ScrollToTop.jsx             # Scroll reset on route changes
│   ├── context/
│   │   ├── CartContext.js              # Cart context definition
│   │   └── CartProvider.jsx            # Cart state and actions
│   ├── data/
│   │   └── products.json               # Product catalog data
│   ├── pages/
│   │   ├── About.jsx                   # About page
│   │   ├── Account.jsx                 # Demo login and account creation
│   │   ├── Cart.jsx                    # Shopping cart page
│   │   ├── CustomerServices.jsx        # Customer service page
│   │   ├── DistanceSalesAgreement.jsx  # Distance sales agreement
│   │   ├── Favorites.jsx               # Favorite products page
│   │   ├── Faq.jsx                     # Frequently asked questions
│   │   ├── Home.jsx                    # Product listing and filtering
│   │   ├── KVKK.jsx                    # KVKK disclosure page
│   │   ├── PrivacyPolicy.jsx           # Privacy policy
│   │   ├── ProductsDetailed.jsx        # Product details page
│   │   └── TermsAndConditions.jsx      # Terms and conditions
│   ├── utils/
│   │   └── productPath.js              # Product route helper
│   ├── App.jsx                         # Application routes and shared state
│   ├── index.css                       # Global styles
│   └── main.jsx                        # Application entry point
├── .gitignore
├── eslint.config.js                    # ESLint configuration
├── index.html                          # HTML entry document
├── LICENSE                             # MIT License
├── og-image.png                        # Social sharing image
├── package.json                        # Dependencies and scripts
├── package-lock.json                   # Locked dependency versions
├── preview.png                         # GitHub preview image
├── README.md                           # Project documentation
└── vite.config.js                      # Vite configuration
```

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/burakyakan/ecommerce-storefront.git
   cd ecommerce-storefront
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview the production build**

   ```bash
   npm run preview
   ```

## 📄 License

[MIT License](./LICENSE), © 2026 Burak Yakan - [yakan.dev](https://yakan.dev)

## 🌐 Check Out My Other Projects

- **Personal Portfolio** *(Next.js, TypeScript & Tailwind CSS)* · [GitHub](https://github.com/burakyakan/yakan.dev) | [Live Site](https://yakan.dev/)
- **Kanban Board** *(React, TypeScript & Tailwind CSS)* · [GitHub](https://github.com/burakyakan/kanban-board) | [Live Site](https://kanban.yakan.dev/)
- **Typing Test** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/typing-test) | [Live Site](https://typingtest.yakan.dev/)
- **Currency Converter** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/currency-converter) | [Live Site](https://currency.yakan.dev/)
- **Weather Forecast** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/weather-app) | [Live Site](https://weather.yakan.dev/)

## 🤝 Let's Connect

**[yakan.dev](https://yakan.dev)** • **[GitHub](https://github.com/burakyakan)** • **[LinkedIn](https://linkedin.com/in/burakyakan)** • **[burak@yakan.dev](mailto:burak@yakan.dev)**
