import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import useThemeStore from '../store/useThemeStore'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar() {
  const cartCount = useSelector((state) => state.cart.cartItems.length)
  const { theme, toggleTheme } = useThemeStore()
  const { language, toggleLanguage } = useLanguage()

  return (
    <nav className="navbar bg-base-100 border-b border-base-300 px-8 py-4">
      <div className="flex-1">
        <Link to="/" className="text-xl font-bold text-base-content">Shop</Link>
      </div>
      <div className="flex-none flex items-center gap-6">
        <ul className="menu menu-horizontal px-0 gap-4">
          <li><Link to="/" className="text-base-content/70 hover:text-base-content">Home</Link></li>
          <li><Link to="/cart" className="text-base-content/70 hover:text-base-content">Cart ({cartCount})</Link></li>
        </ul>
        <div className="flex items-center gap-2">
          <button className="btn btn-soft btn-sm" onClick={toggleLanguage}>
            {language === 'en' ? 'AR' : 'EN'}
          </button>
          <button className="btn btn-soft btn-sm" onClick={toggleTheme}>
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <span className="text-sm text-base-content/60 ml-2">
            {language === 'en' ? 'Welcome' : 'مرحباً'}
          </span>
        </div>
      </div>
    </nav>
  )
}
