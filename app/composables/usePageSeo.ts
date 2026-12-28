interface PageSeo {
  // Left out on Home, which keeps the site title
  title?: string;
  description: string;
  // File name in public/images/share
  image: string;
}

const siteName = "Oluwatobiloba Adegbaju";
const siteTitle = `${siteName} — Product Designer & Web Developer`;

// Title, description and the link preview shown when a page is shared
export function usePageSeo(page: MaybeRefOrGetter<PageSeo>) {
  const { siteUrl } = useRuntimeConfig().public;
  const route = useRoute();
  // Full address, the same with or without a slash at the end
  const url = computed(
    () => new URL(route.path.replace(/\/+$/, ""), siteUrl).href,
  );
  const title = computed(() => {
    const name = toValue(page).title;
    return name ? `${name} — ${siteName}` : siteTitle;
  });
  const description = () => toValue(page).description;

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: "website",
    ogSiteName: siteName,
    ogLocale: "en_US",
    ogUrl: url,
    ogImage: () => ({
      url: new URL(`/images/share/${toValue(page).image}.jpg`, siteUrl).href,
      type: "image/jpeg",
      width: 2400,
      height: 1260,
      alt: title.value,
    }),
    twitterCard: "summary_large_image",
  });
  useHead({ link: [{ rel: "canonical", href: url }] });
}
