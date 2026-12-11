"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useMenu } from "../../../context/MenuContext";
import { useLocale, useTranslations } from "next-intl";
import { useQaTheme } from "@/utils/qaTheme";

export default function MobileNav() {
  const locale = useLocale();
  const t = useTranslations();
  const pathname = usePathname();
  const isQaTheme = useQaTheme();
  const [openCategoryIndex, setOpenCategoryIndex] = useState(null);

  const { categoriesSubCategories, isLoading: isMenuLoading, error } = useMenu();

  const isMenuActive = (menu) => {
    return menu.split("/")[3] == pathname.split("/")[4];
  };
  const isActiveParentMenu = (menu) => {
    return menu.split("/")[2] == pathname.split("/")[3];
  };
  const isActiveExportMenu = (menu) => {
    return menu.split("/")[1] == pathname.split("/")[2];
  };

  useEffect(() => {
    const selectors = {
      mobileMenuActivator: ".mobile-nav-activator",
      mobileMenu: ".header-mobile__navigation",
      mobileMenuActiveClass: "mobile-menu-opened",
      mobileSubNavOpen: ".js-nav-right",
      mobileSubNavClose: ".js-nav-left",
      mobileSubNavHiddenClass: "d-none",
    };

    const mobileMenuActivator = document.querySelector(
      selectors.mobileMenuActivator
    );
    const mobileDropdown = document.querySelector(selectors.mobileMenu);
    let transformLeft = 0;

    const toggleMobileMenu = (event) => {
      if (event) {
        event.preventDefault();
      }

      if (document.body.classList.contains(selectors.mobileMenuActiveClass)) {
        document.body.classList.remove(selectors.mobileMenuActiveClass);
        document.body.style.paddingRight = "";
        if (mobileDropdown) mobileDropdown.style.paddingRight = "";
      } else {
        document.body.classList.add(selectors.mobileMenuActiveClass);
        document.body.style.paddingRight = "scrollWidth";
        if (mobileDropdown) mobileDropdown.style.paddingRight = "scrollWidth";
      }
    };

    if (mobileDropdown) {
      if (mobileMenuActivator) {
        mobileMenuActivator.addEventListener("click", toggleMobileMenu);
      }

      if (isQaTheme) {
        const mobileMenu = mobileDropdown.querySelector(".navigation__list");
        if (mobileMenu) {
          mobileMenu.style.transform = "";
          mobileMenu.style.minHeight = "";
        }
        return () => {
          if (mobileMenuActivator) {
            mobileMenuActivator.removeEventListener("click", toggleMobileMenu);
          }
        };
      }

      const mobileMenu = mobileDropdown.querySelector(".navigation__list");
      let menuMaxHeight = mobileMenu ? mobileMenu.offsetHeight : 0;

      const openSubNav = (event, btn) => {
        event.preventDefault();
        btn.nextElementSibling.classList.remove(
          selectors.mobileSubNavHiddenClass
        );

        transformLeft -= 100;
        if (menuMaxHeight < btn.nextElementSibling.offsetHeight) {
          mobileMenu.style.transform = `translateX(${transformLeft}%)`;
          mobileMenu.style.minHeight = `${btn.nextElementSibling.offsetHeight}px`;
        } else {
          mobileMenu.style.transform = `translateX(${transformLeft}%)`;
          mobileMenu.style.minHeight = `${menuMaxHeight}px`;
        }
      };

      const closeSubNav = (event, btn) => {
        event.preventDefault();
        transformLeft += 100;
        mobileMenu.style.transform = `translateX(${transformLeft}%)`;
        btn.parentElement.classList.add(selectors.mobileSubNavHiddenClass);
        const wrapper = btn.closest(".sub-menu");
        if (wrapper) {
          const minHeight =
            menuMaxHeight < wrapper.offsetHeight
              ? wrapper.offsetHeight
              : menuMaxHeight;
          mobileMenu.style.minHeight = `${minHeight}px`;
        }
      };

      const openHandlers = [];
      const closeHandlers = [];

      if (mobileMenu) {
        Array.from(mobileMenu.querySelectorAll(selectors.mobileSubNavOpen)).forEach(
          (btn) => {
            const handler = (event) => openSubNav(event, btn);
            btn.addEventListener("click", handler);
            openHandlers.push([btn, handler]);
          }
        );

        Array.from(mobileMenu.querySelectorAll(selectors.mobileSubNavClose)).forEach(
          (btn) => {
            const handler = (event) => closeSubNav(event, btn);
            btn.addEventListener("click", handler);
            closeHandlers.push([btn, handler]);
          }
        );
      }

      return () => {
        if (mobileMenuActivator) {
          mobileMenuActivator.removeEventListener("click", toggleMobileMenu);
        }
        openHandlers.forEach(([btn, h]) => btn.removeEventListener("click", h));
        closeHandlers.forEach(([btn, h]) => btn.removeEventListener("click", h));
      };
    }
  }, [isQaTheme, isMenuLoading]);

  useEffect(() => {
    const mobileDropdown = document.querySelector(".header-mobile__navigation");
    if (document.body.classList.contains("mobile-menu-opened")) {
      document.body.classList.remove("mobile-menu-opened");
      document.body.style.paddingRight = "";
      if (mobileDropdown) mobileDropdown.style.paddingRight = "";
    }
  }, [pathname]);

  if (isMenuLoading) {
    return <div></div>;
  }
  if (error) {
    return <div>{error}</div>;
  }

  if (isQaTheme) {
    return (
      <>
        <style jsx>{`
          .sub-menu-accordion {
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.4s ease-in-out;
          }
          .sub-menu-accordion.open {
            max-height: 1000px;
          }
        `}</style>
        {categoriesSubCategories?.map((item, i) => {
          const isOpen = openCategoryIndex === i;
          const isGiftSets = item.name === "Gift Sets";
          const hasSubCategories = item.productSubCategories?.length > 0;
          const categorySlug = !isGiftSets
            ? `/${locale}/product-category/${item.name
                .split(" ")
                .join("-")
                .toLowerCase()}`
            : `/${locale}/product-category/gift-sets`;

          return (
            <li
              key={i}
              className={`navigation__item d-flex flex-column border-bottom${
                isOpen ? " is-expanded" : ""
              }`}
            >
              <div className="d-flex align-items-center w-100 py-2">
                <Link
                  href={categorySlug}
                  className={`navigation__link text-start flex-grow-1 ${
                    isActiveParentMenu(
                      `/product-category/${item.name
                        .split(" ")
                        .join("-")
                        .toLowerCase()}`
                    )
                      ? "menu-active fw-bold"
                      : ""
                  }`}
                  style={{ textAlign: locale === "ar" ? "right" : "left" }}
                >
                  {t(item.name)}
                </Link>
                {hasSubCategories && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setOpenCategoryIndex(isOpen ? null : i);
                    }}
                    className={`toggle-button${isOpen ? " is-open" : ""}`}
                    style={{
                      marginLeft: locale === "ar" ? "0" : "auto",
                      marginRight: locale === "ar" ? "auto" : "0",
                    }}
                    aria-label="Toggle sub-menu"
                  >
                    {isOpen ? "−" : "+"}
                  </button>
                )}
              </div>

              <div
                className={`sub-menu-accordion ${
                  isOpen && hasSubCategories ? "open" : ""
                }`}
              >
                {isOpen && hasSubCategories && (
                  <div className="qa-mobile-submenu-panel">
                    <div className="qa-mobile-submenu-heading">
                      <span
                        className="qa-mobile-submenu-diamond"
                        aria-hidden="true"
                      />
                      <span>{t("PRODUCT TYPES")}</span>
                    </div>
                    <ul className="list-unstyled mb-0 pb-2">
                      {item.productSubCategories?.map((elm, j) => (
                        <li key={j} className="sub-menu__item">
                          <Link
                            href={
                              !isGiftSets
                                ? `/${locale}/product-category/${item.name
                                    .split(" ")
                                    .join("-")
                                    .toLowerCase()}/${elm.name
                                    .split(" ")
                                    .join("-")
                                    .toLowerCase()}`
                                : `/${locale}/product-category/gift-sets`
                            }
                            className={`menu-link d-block py-1 text-secondary ${
                              isMenuActive(
                                `/product-category/${item.name
                                  .split(" ")
                                  .join("-")
                                  .toLowerCase()}/${elm.name
                                  .split(" ")
                                  .join("-")
                                  .toLowerCase()}`
                              )
                                ? "menu-active text-dark fw-medium"
                                : ""
                            }`}
                            style={{
                              textAlign: locale === "ar" ? "right" : "left",
                              fontSize: "0.825rem",
                            }}
                          >
                            {t(elm.name)}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    {(item.icon_image || item.menu_image2) && (
                      <div className="qa-mobile-mega-media">
                        {item.icon_image && (
                          <Link href={categorySlug} className="qa-mobile-mega-card">
                            <Image
                              loading="lazy"
                              src={`${process.env.NEXT_PUBLIC_API_URL}storage/${item.icon_image}`}
                              width={320}
                              height={220}
                              alt={item.name}
                              className="qa-mobile-mega-img"
                            />
                          </Link>
                        )}
                        {item.menu_image2 && (
                          <Link href={categorySlug} className="qa-mobile-mega-card">
                            <Image
                              loading="lazy"
                              src={`${process.env.NEXT_PUBLIC_API_URL}storage/${item.menu_image2}`}
                              width={320}
                              height={220}
                              alt={item.name}
                              className="qa-mobile-mega-img"
                            />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}

        <li key="sale" className="navigation__item d-flex flex-column border-bottom">
          <div className="d-flex align-items-center w-100 py-2">
            <Link
              href={`/${locale}/sale`}
              className={`navigation__link text-start flex-grow-1 ${
                isActiveExportMenu(`/sale`) ? "menu-active fw-bold" : ""
              }`}
              style={{ textAlign: locale === "ar" ? "right" : "left" }}
            >
              {t("Sale")}
            </Link>
          </div>
        </li>
      </>
    );
  }

  let categoriesSubCategoriesBody = categoriesSubCategories?.map((item, i) => {
    return (
      <li key={i} className="navigation__item">
        <Link
          href={
            item.name != "Gift Sets"
              ? `/${locale}/product-category/${item.name
                  .split(" ")
                  .join("-")
                  .toLowerCase()}`
              : `/${locale}/product-category/gift-sets`
          }
          className={`navigation__link js-nav-right d-flex align-items-center ${
            isActiveParentMenu(
              `/product-category/${item.name.split(" ").join("-").toLowerCase()}`
            )
              ? "menu-active"
              : ""
          }`}
        >
          {t(item.name)}
        </Link>
        <div className="sub-menu position-absolute top-0 start-100 w-100 d-none">
          <Link
            href="#"
            className="navigation__link js-nav-left d-flex align-items-center border-bottom mb-2"
          >
            <svg
              className="me-2"
              width="7"
              height="11"
              viewBox="0 0 7 11"
              xmlns="http://www.w3.org/2000/svg"
            >
              <use href="#icon_prev_sm" />
            </svg>
            {t(item.name)}
          </Link>
          <ul className="list-unstyled">
            {item.productSubCategories.map((elm, j) => (
              <li key={j} className="sub-menu__item">
                <Link
                  href={
                    item.name != "Gift Sets"
                      ? `/${locale}/product-category/${item.name
                          .split(" ")
                          .join("-")
                          .toLowerCase()}/${elm.name
                          .split(" ")
                          .join("-")
                          .toLowerCase()}`
                      : `/${locale}/product-category/gift-sets`
                  }
                  className={`menu-link menu-link_us-s ${
                    isMenuActive(
                      `/product-category/${item.name
                        .split(" ")
                        .join("-")
                        .toLowerCase()}/${elm.name
                        .split(" ")
                        .join("-")
                        .toLowerCase()}`
                    )
                      ? "menu-active"
                      : ""
                  }`}
                >
                  {t(elm.name)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </li>
    );
  });

  if (categoriesSubCategoriesBody) {
    categoriesSubCategoriesBody.push(
      <li key="sale" className="navigation__item">
        <Link
          href={`/${locale}/sale`}
          className={`navigation__link ${
            isActiveExportMenu(`/sale`) ? "menu-active" : ""
          }`}
        >
          {t("Sale")}
        </Link>
      </li>
    );
  }

  return <>{categoriesSubCategoriesBody && categoriesSubCategoriesBody}</>;
}
