import Footer14 from "@/components/footers/Footer14";
import Header14 from "@/components/headers/Header14";
import Categories from "@/components/shoplist/Categories";
// import Categories from "@/components/homes/home-3/Categories";
import Shop10 from "@/components/shoplist/shop10/Shop10";
import Banner5 from "@/components/shoplist/Banner5";
import React from "react";
import MobileFooter2 from "@/components/footers/MobileFooter2";
// import Loader from "@/components/loader/Loader";
import RelatedSlider from "@/components/singleProduct/RelatedSlider";
// import Link from "next/link";
import QuickView from "@/components/modals/QuickView";
import CollapsibleDescription from "@/components/shoplist/CollapsibleDescription";

// export const metadata = {
//   title: "Perfumes | Buy Best Perfumes Online | Ahmed Perfume",
//   description: "Buy Best Perfumes Online Ahmed Perfume",
//   icons: {
//     icon: "https://www.ahmedalmaghribi.com/wp-content/uploads/2021/08/Ahmed-Logo-e1631552829722-100x100.png",
//   },
// };

async function getCategorySubCategory(categoryName) {
  // console.log(`${process.env.NEXT_PUBLIC_API_URL}api/products`, { 
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     category: categoryName.split("-").join(" ").toUpperCase(),
  //   })
  // });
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

async function getProductCategorySEO(categoryName) {
  // console.log(`${process.env.NEXT_PUBLIC_API_URL}api/products`, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     category: categoryName.split("-").join(" ").toUpperCase(),
  //     subCategory: subCategoryName.split("-").join(" ").toUpperCase(),
  //     product: product.split("-").join(" ").toUpperCase(),
  //   })
  // });
  const origin = process.env.NEXT_PUBLIC_DEFAULT_ORIGIN || "https://qa.ahmedalmaghribi.com";
  const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}api/productCategorySEO`,
      {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
              "Origin": origin,
          },
          body: JSON.stringify({
              category: categoryName.split("-").join(" ").toUpperCase(),
              // subCategory: subCategoryName.split("-").join(" ").toUpperCase(),
              // product: product.split("-").join(" ").toUpperCase(),
          }),
          next: {
            tags: ["categorySEO"],
            revalidate: 604800 // 7 days
          },
      }
  );
  
  if (!response.ok) {
      const errorMessage = await response.text(); // Get the error message from the server
      console.error("SEO API Error:", errorMessage);
      throw new Error(`SEO API Error: ${errorMessage}`);
  }
  return response.json();
}

export async function generateMetadata({ params }) {
    const { category, locale } = params;

    const baseUrl = process.env.NEXT_PUBLIC_DEFAULT_ORIGIN;

    const canonicalUrl = `${baseUrl}/${locale}/product-category/${category}`;

    try {
        const data = await getProductCategorySEO(category);
        // console.log(JSON.parse(data.meta_value)[0]);
        const meta = JSON.parse(data.meta_value)[0] || {};

        // Select Arabic SEO fields only if locale is ar and values exist
        const seoTitle =
            locale === "ar" && meta.seo_title_ar
                ? meta.seo_title_ar
                : meta.seo_title;

        const seoDescription =
            locale === "ar" && meta.seo_description_ar
                ? meta.seo_description_ar
                : meta.seo_description;

        return {
            metadataBase: new URL(baseUrl),
            title: seoTitle ? `${seoTitle}` : "Buy Best Perfumes Online | Ahmed Al Maghribi Perfumes",
            description: seoDescription ? seoDescription.replace(/<\/?[^>]+(>|$)/g, "").trim() : "Buy Best Perfumes Online Ahmed Al Maghribi Perfumes.",
            icons: {
              icon: "/assets/images/ahmed-favicons.png",
            },
            alternates: {
                canonical: canonicalUrl,
                languages: {
                  en: `${baseUrl}/en/product-category/${category}`,
                  ar: `${baseUrl}/ar/product-category/${category}`,
                  "x-default": `${baseUrl}/en/product-category/${category}`,
                },
            },
            // openGraph: {
            //     // title: data.product_name,
            //     // description: data.description.replace(/<\/?[^>]+(>|$)/g, "").trim(),
            //     // url: `https://ae.ahmedalmaghribi.com/en/shop/${categoryName}/${subCategoryName}/${data.product_name
            //     //     .split(" ")
            //     //     .join("-")
            //     //     .toLowerCase()}`,
            //     images: `${process.env.NEXT_PUBLIC_API_URL}storage/${JSON.parse(data.meta_value)[0]?.seo_image}`,
            //     // type: "product.item",
            // }
        };
    } catch (error) {
        console.error("Error generating metadata:", error);
        return {
            title: "Buy Best Perfumes Online | Ahmed Al Maghribi Perfumes",
            description: "Buy Best Perfumes Online Ahmed Al Maghribi Perfumes."
        };
    }
}
// export default function ShopPage8() {
const ShopPage8 = async ({ params }) => {
  const { category,locale } = params;
  // console.log(category);
  
  try {
    const data = await getCategorySubCategory(category);
      const activeDescription= locale==='ar'?data.description_ar:data.description
    // console.log(data);
    
    
    return data && (
      <>
        {/* <QuickView /> */}
        <Header14 />
        <Banner5 image={ data.image } mobile_image={data.mobile_image}/>
        <main className="page-wrapper pt-0">
          <Categories description={ data.description } subCategories={ data.productSubCategories }/>
          <div className="mb-4 pb-lg-3"></div>
          <Shop10 subCategories={ data.productSubCategories } products={ data.products }/>
          <div className="mb-4 pb-lg-3"></div>
          <CollapsibleDescription description={activeDescription}locale={locale} />
        </main>
        <div className="mb-5 pb-xl-5"></div>
        <section className="d-none d-lg-block" style={{ height: "100%" }}>
          <Footer14 />
        </section>
        <section className="d-sm-block d-md-none bg-dark pt-5  ">
        <div className="MobileFooter">
          <MobileFooter2/>
        </div>
      </section>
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

export default ShopPage8;
