import Footer14 from "@/components/footers/Footer14";
import Header14 from "@/components/headers/Header14";
import MobileFooter2 from "@/components/footers/MobileFooter2";

// import Loader from "@/components/loader/Loader";
import Shop10 from "@/components/shoplist/shop10/Shop10";
import React from "react";

import Shop5 from "@/components/shoplist/Shop5";

import RelatedSlider from "@/components/singleProduct/RelatedSlider";

import QuickView from "@/components/modals/QuickView";
import CollapsibleDescription from "@/components/shoplist/CollapsibleDescription";

// export const metadata = {
//   title: "Gift Sets | Buy Best Perfumes Online | Ahmed Al Maghribi Perfumes",
//   description: "Buy Best Perfumes Online Ahmed Al Maghribi Perfumes.",
//   icons: {
//     icon: "/assets/images/ahmed-favicons.png",
//   },
// };

export async function generateMetadata({ params }) {
  const { locale } = params;

  const baseUrl = process.env.NEXT_PUBLIC_DEFAULT_ORIGIN || "https://qa.ahmedalmaghribi.com";

  const canonicalUrl = `${baseUrl}/${locale}/product-category/gift-sets`;

  return {
    metadataBase: new URL(baseUrl),

    title: "Gift Sets | Buy Best Perfumes Online | Ahmed Al Maghribi Perfumes",

    description:
      "Buy Best Perfumes Online Ahmed Al Maghribi Perfumes.",

    icons: {
      icon: "/assets/images/ahmed-favicons.png",
    },

    alternates: {
      canonical: canonicalUrl,

      languages: {
        en: `${baseUrl}/en/product-category/gift-sets`,
        ar: `${baseUrl}/ar/product-category/gift-sets`,
        "x-default": `${baseUrl}/en/product-category/gift-sets`,
      },
    },
  };
}

async function getCategorySubCategory(categoryName) {
  const origin = process.env.NEXT_PUBLIC_DEFAULT_ORIGIN || "https://qa.ahmedalmaghribi.com";
  const slug = categoryName.toLowerCase();
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}api/products`, { 
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Origin': origin,
    },
    body: JSON.stringify({
      category: categoryName.split("-").join(" ").toUpperCase(),
    }),
    next: {
      tags: ["categories", `category-${slug}`],
      revalidate: 604800 // 7 days
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
}

// export default function ShopPage5() {
  const ShopPage5 = async ({params}) => {
    const category = 'gift-sets';
    const {locale} = params
    // console.log(category);
    try {
      const data = await getCategorySubCategory(category);
      const activeDescription = locale === 'ar' ? data.description_ar : data.description
      // console.log(data);
      return data && (
      <>
        {/* <QuickView /> */}
        <Header14 />
        <main>
          <Shop5 />
          <Shop10 products={ data.products }/>
          <CollapsibleDescription description={activeDescription}  locale={locale} />
        </main>

        <section className=" d-none d-lg-block" style={{ height: "100%" }}>
          <Footer14 />
        </section>
        <section className=" d-sm-block d-md-none bg-dark pt-5  ">
        <div className="MobileFooter">
          <MobileFooter2/>
        </div>
      </section>
        {/* <Footer1 /> */}
      </>
    );
  } catch (error) {
    console.error(error);
    return <><Header14 />
            <main className="page-wrapper">
              <h2 className="h4 text-center text-uppercase mb-4 pb-xl-2 mb-xl-4">No Category Found</h2>
              <RelatedSlider relatedProds={ null }/>
            </main>
            <section className="d-none d-lg-block" style={{ height: "100%" }}>
              <Footer14 />
            </section>
            <section className="d-sm-block d-md-none bg-dark pt-5  ">
              <div className="MobileFooter">
                <MobileFooter2/>
              </div>
            </section></>;
  }
}

export default ShopPage5;
