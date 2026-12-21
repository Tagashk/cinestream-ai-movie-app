import { useState,useEffect} from "react";
import { Link } from "react-router";
import Logo from "../Logo/Logo";
import { Search, Bell, User, ChevronDown, Sparkles } from "lucide-react";
import styles from "./Header.module.css";
function Header({ onAskAI }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
// For scroll purpose
  const [isScrolled,setIsScrolled]=useState(false);


useEffect(()=>{
    const handlScroll=()=>{
        if(window.scrollY >50){
            setIsScrolled(true)
        }else{
            setIsScrolled(false)
        }
    }
    window.addEventListener('scroll',handlScroll);
    return()=>window.removeEventListener('scroll',handlScroll)
},[])







  return (
    <header className={`${styles["header"]} ${isScrolled ? styles["scrolled"] : ""}`}>
      <div className={styles["container"]}>
        {/* logo */}
        <Link to="/" aria-label="Home">
          <Logo />
        </Link>

        {/* links */}
        <nav className={styles["nav"]}>
          <Link className={styles["nav-link"]} to="/">
            Home
          </Link>
          <Link className={styles["nav-link"]} to="/">
            TV Shows
          </Link>
          <Link className={styles["nav-link"]} to="/">
            Movies
          </Link>
          <Link className={styles["nav-link"]} to="/">
            New & Popular
          </Link>
          <Link className={styles["nav-link"]} to="/">
            My List
          </Link>
          <Link className={styles["nav-link"]} to="/">
            Browse by Language
          </Link>
        </nav>
        {/* right side  */}
        <div className={styles["right-side-section"]}>
          {/* AI movie finder */}
          <button type="button" onClick={onAskAI} className={styles["ask-ai"]}>
            <Sparkles size={16} aria-hidden="true" />
            <span>Ask AI</span>
          </button>
          {/* search */}

          <div className={styles["search-container"]}>
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={styles["search-button"]}
            >
              <Search size={20} />
            </button>

            {isSearchOpen && (
              <input
                type="text"
                placeholder="movie title"
                autoFocus
                className={styles["search-input"]}
              />
            )}
          </div>
          {/* notification */}
          <button className={styles["notification-icon"]}>
            <Bell size={20} />
            <span className={styles["notification-number"]}>4</span>
          </button>

          {/* user profile */}
          <div className={styles["profile-container"]}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={styles["profile-button"]}
            >
              {/* user icon */}

              <div className={styles["user-profile"]}>
                <User size={20} />
              </div>

              {/* dropdown */}
              <ChevronDown size={20} />
            </button>
            {isProfileOpen && (
              <div className={styles["profile-menu"]}>
                <Link to="/" className={styles["profile-menu-item"]}>Account</Link>
                <Link to="/" className={styles["profile-menu-item"]}>Help Center</Link>
                <hr className={styles["profile-menu-divider"]} />
                <button className={styles["profile-menu-item"]}>
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
