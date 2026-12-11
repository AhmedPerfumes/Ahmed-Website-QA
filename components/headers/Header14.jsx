"use client";
import Link from "next/link";
import CartLength from "./components/CartLength";
import Nav from "./components/Nav";
import { openCart } from "@/utlis/openCart";
import { currencyOptions, languageOptions2 } from "@/data/footer";
import { slideData1000 } from "@/data/heroslides";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useRef, useState, useEffect } from "react";
import { IoLocationOutline } from "react-icons/io5";
import { useMenu } from "../../context/MenuContext";
import { useUser } from "../../context/UserContext";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "../../i18n/routing";
import { useQaTheme } from "@/utils/qaTheme";
import { QaFlagMiniIcon } from "@/components/common/QaThemeDecor";
import "./Header14.css";

export default function Header14() {
    const [scrollDirection, setScrollDirection] = useState("down");
    const locale = useLocale();
    const t = useTranslations();
    const isQaTheme = useQaTheme();

    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const containerRef = useRef(null);
    const headerSearchRef = useRef(null);
    const router = useRouter();
    const pathname = usePathname();
    const [searchKeyWord, setSearchKeyWord] = useState("");

    const { isLoggedIn } = useUser();
    const {
        categoriesSubCategories,
        isLoading: isMenuLoading,
        error,
    } = useMenu();

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > 250) {
                if (currentScrollY > lastScrollY.current) {
                    setScrollDirection("down");
                } else {
                    setScrollDirection("up");
                }
            } else {
                setScrollDirection("down");
            }

            lastScrollY.current = currentScrollY;
        };
        const lastScrollY = { current: window.scrollY };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            const isOutsidePopup =
                containerRef.current && !containerRef.current.contains(event.target);
            const isOutsideHeaderSearch =
                headerSearchRef.current && !headerSearchRef.current.contains(event.target);

            if (isOutsidePopup && isOutsideHeaderSearch) {
                setIsPopupOpen(false);
            }
        };

        const handleKeyEvents = (event) => {
            if (event.key === "Escape") {
                setIsPopupOpen(false);
            }
        };

        if (isPopupOpen) {
            document.addEventListener("mousedown", handleClickOutside);
            document.addEventListener("keydown", handleKeyEvents);
            document.addEventListener("focusin", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyEvents);
            document.removeEventListener("focusin", handleClickOutside);
        };
    }, [isPopupOpen]);

    const handleChange = (event) => {
        setSearchKeyWord(event.target.value);
    };

    const handleLangChange = (e) => {
        router.push(pathname, { locale: e.target.value });
    };

    if (isMenuLoading) {
        return <div></div>;
    }
    if (error) {
        return <div>{error}</div>;
    }

    const swiperOptions = {
        autoplay: {
            delay: 5000,
        },
        modules: [Autoplay, Navigation, EffectFade],
        pagination: false,
        slidesPerView: 1,
        effect: "fade",
        loop: true,
    };

    const onSearch = (event) => {
        event.preventDefault();
        window.location.href = `/${locale}/shop?q=${removeSpecialCharactersAndAmp(
            searchKeyWord
        )
            .split(" ")
            .join("-")}`;
    };

    // "WARNING: If you change this logic, update the corresponding PHP/JS file."
    function removeSpecialCharactersAndAmp(str) {
        let cleanedStr = str.replace(/&amp;/g, "");
        cleanedStr = cleanedStr.replace(/[^\w\s-]/g, "");
        cleanedStr = cleanedStr.replace(/\s+/g, " ").trim();
        return cleanedStr;
    }

    const qaMarqueeItems = [
        {
            text: `${t("Happy Qatar National Day")} — ${t("Celebrating the State of Qatar")}`,
            href: `/${locale}/shop`,
            highlight: true,
        },
        ...slideData1000.map((elm) => ({
            text: t(elm.description.split(" ").slice(0, 13).join(" ")),
            href: `/${locale}/shop`,
            highlight: false,
        })),
    ];

    const baseHeaderClass =
        pathname == "/"
            ? `header header_sticky bg-white ${
                  scrollDirection == "up" ? "header_sticky-active" : ""
              }`
            : "header header_sticky position-sticky w-100 bg-white";

    return (
        <>
            <header
                id="header"
                className={`${baseHeaderClass}${isQaTheme ? " header--qa-theme" : ""}`}
            >
                <div className={isQaTheme ? "qa-header-canvas" : undefined}>
                    {isQaTheme && (
                        <img
                            src="/assets/images/header/qa-header-flag.png"
                            alt=""
                            aria-hidden="true"
                            className="qa-header-flag-bg"
                        />
                    )}

                    {/* Top Bar: Dynamic Qatar National Day ivory-gold marquee when active, else original black Swiper */}
                    {isQaTheme ? (
                        <div className="qa-top-bar" style={{ overflow: "hidden" }}>
                            <div className="container-fluid px-4 px-xl-5 h-100 d-flex align-items-center gap-3">
                                <div className="qa-top-bar__flag-badge d-flex align-items-center flex-shrink-0">
                                    <QaFlagMiniIcon />
                                </div>
                                <div
                                    className="qa-marquee-container d-flex align-items-center"
                                    dir="ltr"
                                >
                                    <div
                                        className="qa-marquee-track"
                                        style={{
                                            animation:
                                                locale === "ar"
                                                    ? "qa-marquee-rtl 90s linear infinite"
                                                    : "qa-marquee-ltr 90s linear infinite",
                                            height: "100%",
                                        }}
                                    >
                                        {[...Array(14)].map((_, idx) =>
                                            qaMarqueeItems.map((item, i) => (
                                                <span
                                                    key={`${idx}-${i}`}
                                                    className="d-flex align-items-center"
                                                >
                                                    <Link
                                                        href={item.href}
                                                        className={`text-decoration-none mx-4 qa-marquee-link${
                                                            item.highlight
                                                                ? " qa-marquee-link--highlight"
                                                                : ""
                                                        }`}
                                                        style={{ whiteSpace: "nowrap" }}
                                                    >
                                                        {item.text}
                                                    </Link>
                                                    <span
                                                        className="qa-top-bar__sep"
                                                        aria-hidden="true"
                                                    >
                                                        |
                                                    </span>
                                                </span>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <Swiper
                            key={locale}
                            dir={locale === "ar" ? "rtl" : "ltr"}
                            className="swiper-container js-swiper-slider slideshow type4 slideshow-navigation-white-sm swiper-container-fade swiper-container-initialized swiper-container-horizontal swiper-container-pointer-events bg-black"
                            {...swiperOptions}
                            style={{ height: "3rem" }}
                        >
                            {slideData1000.map((elm, i) => (
                                <SwiperSlide
                                    key={i}
                                    style={{
                                        textTransform: "uppercase",
                                        fontSize: "12px",
                                    }}
                                    className="swiper-slide text-center"
                                >
                                    <div className="slideshow-text container position-absolute start-50 top-50 translate-middle">
                                        <Link
                                            href="#"
                                            className="animate animate_fade animate_btt animate_delay-5 lh-2rem text-white"
                                        >
                                            {t(
                                                elm.description
                                                    .split(" ")
                                                    .slice(0, 13)
                                                    .join(" ")
                                            )}
                                        </Link>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    )}

                    <div
                        ref={containerRef}
                        className={`header-tools__item hover-container ${
                            isPopupOpen ? "js-content_visible" : ""
                        }`}
                    >
                        <div className="search-popup js-hidden-content">
                            <form
                                onSubmit={onSearch}
                                className="search-field container"
                            >
                                <p className="text-uppercase text-secondary fw-medium mb-4">
                                    {t("title")}
                                </p>
                                <div className="position-relative">
                                    <input
                                        className="search-field__input search-popup__input w-100 fw-medium"
                                        type="text"
                                        name="search-keyword"
                                        placeholder={t("Search Products")}
                                        value={searchKeyWord}
                                        onChange={handleChange}
                                    />
                                    <button
                                        className="btn-icon search-popup__submit"
                                        type="submit"
                                    >
                                        <svg
                                            className="d-block"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 20 20"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <use href="#icon_search" />
                                        </svg>
                                    </button>
                                    <button
                                        className="btn-icon btn-close-lg search-popup__reset"
                                        type="reset"
                                    ></button>
                                </div>

                                <div className="search-popup__results">
                                    <div className="sub-menu search-suggestion">
                                        <h6 className="sub-menu__title fs-base">
                                            {t("Quicklinks")}
                                        </h6>
                                        <ul className="sub-menu__list list-unstyled">
                                            <li className="sub-menu__item">
                                                <Link
                                                    href={`/${locale}/shop/perfumes/oriental-fragrance/zumar`}
                                                    className="menu-link menu-link_us-s"
                                                >
                                                    {t("Zumar")}
                                                </Link>
                                            </li>
                                            <li className="sub-menu__item">
                                                <Link
                                                    href={`/${locale}/shop/perfumes/oriental-fragrance/marj`}
                                                    className="menu-link menu-link_us-s"
                                                >
                                                    {t("Marj")}
                                                </Link>
                                            </li>
                                            <li className="sub-menu__item">
                                                <Link
                                                    href={`/${locale}/shop/perfumes/occidental-fragrance/oud-roses`}
                                                    className="menu-link menu-link_us-s"
                                                >
                                                    {t("Oud & Roses")}
                                                </Link>
                                            </li>
                                            <li className="sub-menu__item">
                                                <Link
                                                    href={`/${locale}/shop/perfumes/oriental-fragrance/bin-shaikh`}
                                                    className="menu-link menu-link_us-s"
                                                >
                                                    {t("Bin Shaikh")}
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="header-desk_type_8">
                        <div className="header-middle">
                            {isQaTheme && (
                                <img
                                    src="/assets/images/header/qa-header-skyline-desktop.png"
                                    alt=""
                                    aria-hidden="true"
                                    className="qa-header-skyline-bg"
                                />
                            )}
                            <div
                                className={
                                    isQaTheme
                                        ? "container-fluid d-flex align-items-center px-4 px-xl-5 position-relative qa-middle-inner"
                                        : "container-fluid d-flex align-items-center my-2 px-5"
                                }
                            >
                                <div className="flex-1 d-flex align-items-center gap-3">
                                    <div className="heeader-top__right flex-1 d-flex gap-1 align-items-center">
                                        <select
                                            className="form-select form-select-sm bg-transparent color-black"
                                            name="store-currency"
                                            onChange={(e) =>
                                                window.open(
                                                    e.target.value,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            {currencyOptions.map(
                                                (option, index) => (
                                                    <option
                                                        key={index}
                                                        className="footer-select__option"
                                                        value={option.link}
                                                    >
                                                        {option.text}
                                                    </option>
                                                )
                                            )}
                                        </select>

                                        {isQaTheme && (
                                            <span
                                                className="qa-select-divider"
                                                aria-hidden="true"
                                            />
                                        )}

                                        <select
                                            className="form-select form-select-sm bg-transparent color-black"
                                            name="store-language"
                                            value={locale}
                                            onChange={handleLangChange}
                                        >
                                            {languageOptions2.map(
                                                (option, index) => (
                                                    <option
                                                        key={index}
                                                        value={option.value}
                                                    >
                                                        {option.text}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>
                                </div>

                                <div className="logo">
                                    <a href="/">
                                        <img
                                            src={
                                                isQaTheme
                                                    ? "/assets/images/logo/Desktop.svg"
                                                    : "/assets/images/logo/Logo.png"
                                            }
                                            width={isQaTheme ? "112px" : "100px"}
                                            alt="Ahmed"
                                        />
                                    </a>
                                </div>

                                <div className="header-tools d-flex align-items-center flex-1 justify-content-end me-2">
                                    <div
                                        ref={headerSearchRef}
                                        className={`header-search search-field d-none d-lg-flex ${
                                            isQaTheme
                                                ? "qa-search-pill me-2 me-xl-3"
                                                : "mx-4"
                                        }`}
                                    >
                                        <form onSubmit={onSearch}>
                                            <input
                                                className="header-search__input w-100"
                                                type="text"
                                                name="search-keyword"
                                                placeholder={t("Search Products")}
                                                onFocus={() => setIsPopupOpen(true)}
                                                onClick={() =>
                                                    setIsPopupOpen((pre) =>
                                                        isQaTheme ? true : !pre
                                                    )
                                                }
                                                value={searchKeyWord}
                                                onChange={handleChange}
                                            />
                                            {isQaTheme && (
                                                <span
                                                    className="qa-search-icon"
                                                    aria-hidden="true"
                                                >
                                                    <svg
                                                        width="16"
                                                        height="16"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <circle
                                                            cx="11"
                                                            cy="11"
                                                            r="6.5"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="1.6"
                                                        />
                                                        <line
                                                            x1="16"
                                                            y1="16"
                                                            x2="21"
                                                            y2="21"
                                                            stroke="currentColor"
                                                            strokeWidth="1.6"
                                                            strokeLinecap="round"
                                                        />
                                                    </svg>
                                                </span>
                                            )}
                                        </form>
                                    </div>

                                    <Link
                                        className="header-tools__item"
                                        href={`/${locale}/store-locator`}
                                        aria-label={t("Find a store")}
                                    >
                                        <IoLocationOutline size={20} />
                                    </Link>

                                    <a
                                        onClick={() => openCart()}
                                        className="header-tools__item header-tools__cart js-open-aside"
                                        aria-label="Cart"
                                    >
                                        <svg
                                            className="d-block"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 20 20"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <use href="#icon_cart" />
                                        </svg>
                                        <span className="cart-amount d-block position-absolute js-cart-items-count">
                                            <CartLength />
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="header-desk_type_8">
                    <div
                        className={`header-bottom${
                            isQaTheme ? " header-bottom--qa-theme" : ""
                        }`}
                    >
                        <div className="container">
                            <nav className="navigation w-100 d-flex align-items-center justify-content-center py-2">
                                <ul className="navigation__list list-unstyled d-flex justify-content-center my-1">
                                    <Nav
                                        categoriesSubCategories={
                                            categoriesSubCategories
                                        }
                                    />
                                </ul>
                            </nav>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}
