// import Loader from "@/components/loader/Loader";
import HomePage8 from "./(homes)/home-8/page";
import {useTranslations} from 'next-intl';

// export const metadata = {
//   title: "Buy Best Perfumes Online | Ahmed Al Maghribi Perfumes",
//   description: "Buy Best Perfumes Online Ahmed Al Maghribi Perfumes.",
//   icons: {
//       icon: "/assets/images/ahmed-favicons.png",
//   },
// };

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale || "en";
  const isAr = locale === "ar";

  const defaultTitle = isAr
    ? "اشترِ أفضل العطور عبر الإنترنت في قطر | أحمد المغربي"
    : "Buy Best Perfumes Online Qatar | Ahmed Al Maghribi";

  const defaultDesc = isAr
    ? "اشترِ العطور عبر الإنترنت في قطر من أحمد المغربي. تسوّق العطور الشرقية والغربية، وعطور العود، ومجموعات الهدايا الأنيقة. اعثر على عطرك المميّز اليوم."
    : "Buy perfume online in Qatar from Ahmed Al Maghribi. Shop oud, oriental, occidental and elegant gift sets. Find your signature scent today.";

  return {
    title: defaultTitle,
    description: defaultDesc,
    icons: {
      icon: "/assets/images/ahmed-favicons.png",
    },
  };
}
export default function Home() {
  const t = useTranslations();
  return (
    <>
    {/* <Loader/> */}
      {/* <h1>{t('title')}</h1> */}
      <HomePage8 />
    </>
  );
}
