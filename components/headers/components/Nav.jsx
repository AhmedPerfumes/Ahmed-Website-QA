"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useQaTheme } from "@/utils/qaTheme";

export default function Nav({ categoriesSubCategories }) {
  const locale = useLocale();
  const t = useTranslations();
  const pathname = usePathname();
  const isQaTheme = useQaTheme();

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
    function setBoxMenuPosition(menu) {
      const scrollBarWidth = 17;
      const limitR = window.innerWidth - menu.offsetWidth - scrollBarWidth;
      const limitL = 0;
      const menuPaddingLeft = parseInt(
        window.getComputedStyle(menu, null).getPropertyValue("padding-left")
      );
      const parentPaddingLeft = parseInt(
        window
          .getComputedStyle(menu.previousElementSibling, null)
          .getPropertyValue("padding-left")
      );
      const centerPos =
        menu.previousElementSibling.offsetLeft -
        menuPaddingLeft +
        parentPaddingLeft;

      let menuPos = centerPos;
      if (centerPos < limitL) {
        menuPos = limitL;
      } else if (centerPos > limitR) {
        menuPos = limitR;
      }

      menu.style.left = `${menuPos}px`;
    }
    document.querySelectorAll(".box-menu").forEach((el) => {
      setBoxMenuPosition(el);
    });
  }, []);

  // "WARNING: If you change this logic, update the corresponding PHP/JS file."
  function removeSpecialCharactersAndAmp(str) {
    let cleanedStr = str.replace(/&amp;/g, "");
    cleanedStr = cleanedStr.replace(/[^\w\s-]/g, "");
    cleanedStr = cleanedStr.replace(/\s+/g, " ").trim();
    return cleanedStr;
  }

  let categoriesSubCategoriesBody = categoriesSubCategories?.map((item, i) => {
    return (
      <li className="navigation__item" key={i}>
        <Link
          href={
            item.name != "Gift Sets"
              ? `/${locale}/product-category/${removeSpecialCharactersAndAmp(item.name)
                  .split(" ")
                  .join("-")
                  .toLowerCase()}`
              : `/${locale}/product-category/gift-sets`
          }
          className={`navigation__link ${
            isActiveParentMenu(
              `/product-category/${removeSpecialCharactersAndAmp(item.name)
                .split(" ")
                .join("-")
                .toLowerCase()}`
            )
              ? "menu-active"
              : ""
          }`}
        >
          {t(item.name)}
        </Link>
        {item.productSubCategories.length > 0 ? (
          <div className={`mega-menu${isQaTheme ? " mega-menu--qa-theme" : ""}`}>
            {isQaTheme && (
              <div className="qa-mega-decor" aria-hidden="true">
                <img
                  src="/assets/images/header/qa-megamenu-heritage.png"
                  alt=""
                  loading="lazy"
                  className="qa-mega-decor__skyline"
                />
                <img
                  src="/assets/images/header/qa-megamenu-ornament.png"
                  alt=""
                  loading="lazy"
                  className="qa-mega-decor__flag"
                />
              </div>
            )}
            <div
              className={
                isQaTheme
                  ? "container d-flex justify-content-center position-relative qa-mega-content"
                  : "container d-flex"
              }
            >
              <div className="col pe-4">
                <p href="#" className="sub-menu__title">
                  {t("PRODUCT TYPES")}
                </p>
                <ul className="sub-menu__list list-unstyled">
                  {item.productSubCategories.map((elm, ind) => (
                    <li key={ind} className="sub-menu__item">
                      <Link
                        href={
                          item.name != "Gift Sets"
                            ? `/${locale}/product-category/${removeSpecialCharactersAndAmp(
                                item.name
                              )
                                .split(" ")
                                .join("-")
                                .toLowerCase()}/${removeSpecialCharactersAndAmp(elm.name)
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

              <div className="mega-menu__media col pe-4">
                <div className="position-relative">
                  <Link
                    href={
                      item.name != "Gift Sets"
                        ? `/${locale}/product-category/${removeSpecialCharactersAndAmp(
                            item.name
                          )
                            .split(" ")
                            .join("-")
                            .toLowerCase()}`
                        : `/${locale}/product-category/gift-sets`
                    }
                  >
                    <Image
                      loading="lazy"
                      className="mega-menu__img"
                      src={`${process.env.NEXT_PUBLIC_API_URL}storage/${item.icon_image}`}
                      width={902}
                      height={990}
                      style={{ height: "fit-content" }}
                      alt="New Horizons"
                    />
                  </Link>
                </div>
              </div>

              <div className="mega-menu__media col pe-4">
                <div className="position-relative">
                  <Link
                    href={
                      item.name != "Gift Sets"
                        ? `/${locale}/product-category/${removeSpecialCharactersAndAmp(
                            item.name
                          )
                            .split(" ")
                            .join("-")
                            .toLowerCase()}`
                        : `/${locale}/product-category/gift-sets`
                    }
                  >
                    <Image
                      loading="lazy"
                      className="mega-menu__img"
                      src={`${process.env.NEXT_PUBLIC_API_URL}storage/${item.menu_image2}`}
                      width={902}
                      height={990}
                      style={{ height: "fit-content" }}
                      alt="New Horizons"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : null}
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
