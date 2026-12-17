import Blog3 from "@/components/blogs/Blog3";
import BlogDetails from "@/components/blogs/BlogDetails";
import Footer14 from "@/components/footers/Footer14";

import Header14 from "@/components/headers/Header14";
import { allBlogs } from "@/data/blogs";
import React from "react";
import MobileFooter2 from "@/components/footers/MobileFooter2";

// export const metadata = {
//   title: "Perfumes | Buy Best Perfumes Online | Ahmed Perfume",
//   description: "Buy Best Perfumes Online Ahmed Perfume",
//   icons: {
//     icon: 'https://www.ahmedalmaghribi.com/wp-content/uploads/2021/08/Ahmed-Logo-e1631552829722-100x100.png',
//   },
// };

async function getBlog(blogName) {
  // console.log(`${process.env.NEXT_PUBLIC_API_URL}api/getBlogDetails?blog=${blogName.split("-").join(" ").toUpperCase()}`);
  const origin = process.env.NEXT_PUBLIC_DEFAULT_ORIGIN || "https://qa.ahmedalmaghribi.com";
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}api/getBlogDetails`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Origin': origin,
    },
    body: JSON.stringify({
      // blog: blogName.split("-").join(" ").toUpperCase(),
      blog: blogName,
    }),
    next: {
      tags: ["blogs"],
      revalidate: 604800 // 7 days
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
}

async function getBlogSEO(blogName) {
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
      `${process.env.NEXT_PUBLIC_API_URL}api/blogSEO`,
      {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
              "Origin": origin,
          },
          body: JSON.stringify({
            blog: blogName,
          }),
          next: {
            tags: ["blogSEO"],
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
    const { blogName, locale } = params;

    const baseUrl = process.env.NEXT_PUBLIC_DEFAULT_ORIGIN;

    const canonicalUrl = `${baseUrl}/${locale}/blog/${blogName}`;

    try {
        const data = await getBlogSEO(blogName);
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
                  en: `${baseUrl}/en/blog/${blogName}`,
                  ar: `${baseUrl}/ar/blog/${blogName}`,
                  "x-default": `${baseUrl}/en/blog/${blogName}`,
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


const BlogDetailsPage = async({ params }) => {
  const { blogName } = params;
  // console.log(blogName);
  try {
    const data = await getBlog(blogName);
    // console.log(data);
    return (
      <>
        <Header14 />
        <main className="page-wrapper">
          <div className="mb-4 pb-4"></div>
          <BlogDetails blog={data} />
        </main>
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
    return <p>Failed to load data.</p>;
  }
}

export default BlogDetailsPage;
