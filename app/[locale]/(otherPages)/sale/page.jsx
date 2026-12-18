import Footer14 from "@/components/footers/Footer14";
import MobileFooter2 from "@/components/footers/MobileFooter2";


import Header14 from "@/components/headers/Header14";


import React from "react";
// import Loader from "@/components/loader/Loader";
import CityWalk from "@/components/campagin/Citywalk";

export async function generateMetadata({ params }) {
  const { locale } = params;
  const isAr = locale === "ar";
  const baseUrl =
    process.env.NEXT_PUBLIC_DEFAULT_ORIGIN || "https://qa.ahmedalmaghribi.com";
  const canonicalUrl = `${baseUrl}/${locale}/sale`;

  return {
    metadataBase: new URL(baseUrl),
    title: isAr
      ? "تخفيضات | اشترِ أفضل العطور العربية أونلاين | عطور في قطر"
      : "Sale | Buy Best Arabic Perfumes Online | Perfumes in Qatar",
    description: isAr
      ? "تسوق عطور أحمد المغربي والعود والبخور والزيوت العطرية المركزة. اشترِ العطور عبر الإنترنت في قطر بعروض حصرية. الكمية محدودة، اطلب الآن!"
      : "Shop Ahmed Al Maghribi perfumes, oud, bakhoor & concentrated oil. Buy perfume online in Qatar with exclusive offers. Limited stock, order now!",
    icons: {
      icon: "/assets/images/ahmed-favicons.png",
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${baseUrl}/en/sale`,
        ar: `${baseUrl}/ar/sale`,
        "x-default": `${baseUrl}/en/sale`,
      },
    },
  };
}

const Citywalk = () => {
  return (
    <>
      {/* <Loader/> */}
      <Header14 />
      <CityWalk/>
    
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
}

export default Citywalk;
