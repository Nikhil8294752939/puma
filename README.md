# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

.hero {
  position: relative;

  /* BREAK OUT OF CENTERED CONTAINER */
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;

  min-height: calc(100vh - 104px);

  background-image: url("/images/neymar.jpg");
  background-size: cover;
  background-repeat: no-repeat;
  background-position: 55% center;

  display: flex;
  align-items: center;
  justify-content: space-between;

  overflow: hidden;
  color: #fff;
}








puma/
│
├── public/
│   ├── images/                # Static images (banners, logos)
│   └── favicon.ico
│
├── src/
│   ├── assets/                # Imported assets (icons, svgs, fonts)
│   │   ├── logos/
│   │   ├── icons/
│   │   └── images/
│   │
│   ├── components/            # Reusable UI components
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.css
│   │   ├── Button/
│   │   │   ├── Button.jsx
│   │   │   └── Button.css
│   │   └── Loader/
│   │
│   ├── pages/                 # Website pages
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   └── Home.css
│   │   ├── Men/
│   │   ├── Women/
│   │   ├── Kids/
│   │   ├── Product/
│   │   ├── Cart/
│   │   ├── Login/
│   │   └── Register/
│   │
│   ├── layouts/               # Layout wrappers
│   │   └── MainLayout.jsx
│   │
│   ├── routes/                # All routing logic
│   │   └── AppRoutes.jsx
│   │
│   ├── context/               # Context API (cart, auth)
│   │   ├── CartContext.jsx
│   │   └── AuthContext.jsx
│   │
│   ├── services/              # API calls
│   │   ├── api.js
│   │   └── productService.js
│   │
│   ├── hooks/                 # Custom hooks
│   │   └── useFetch.js
│   │
│   ├── utils/                 # Helpers
│   │   └── formatPrice.js
│   │
│   ├── styles/                # Global styles
│   │   ├── variables.css
│   │   └── global.css
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│
├── .env
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md




import "./Hero.css";

export default function Hero({
  backgroundImage = "/images/neymar.jpg",
  logoText = "PUMA",
  title = "END OF\nSEASON",
  subtitle = "SALE",
  offer = "FLAT 40% OFF",
  note = "+ EXTRA 5% OFF ON ONLINE PAYMENTS",
  primaryBtn = "FOR HIM",
  secondaryBtn = "FOR HER",
}) {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* LEFT CONTENT */}
      <div className="hero-left">
        {logoText && <div className="hero-logo">{logoText}</div>}

        <h1 className="hero-title">
          {title.split("\n").map((line, index) => (
            <span key={index}>
              {line}
              <br />
            </span>
          ))}
        </h1>

        {subtitle && <h2 className="hero-subtitle">{subtitle}</h2>}
      </div>

      {/* RIGHT CONTENT */}
      <div className="hero-right">
        {offer && <h2 className="hero-offer">{offer}</h2>}

        {note && <p className="hero-note">{note}</p>}

        <div className="hero-buttons">
          {primaryBtn && (
            <button className="hero-btn">{primaryBtn}</button>
          )}
          {secondaryBtn && (
            <button className="hero-btn">{secondaryBtn}</button>
          )}
        </div>
      </div>
    </section>
  );
}
