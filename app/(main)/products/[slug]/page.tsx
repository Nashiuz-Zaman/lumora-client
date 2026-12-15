import type { Metadata } from "next";
import { ProductDetailsPage } from "@/_pages/product-details";
import { fetchProductForCustomer } from "@/_pages/product-details/server";

type TParams = Promise<{ slug: string }>;

// Generate dynamic SEO metadata
export async function generateMetadata(props: {
  params: TParams;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const result = await fetchProductForCustomer(slug, {
    limitFields: [
      "title",
      "seoTitle",
      "seoDescription",
      "canonicalUrl",
      "subtitle",
      "metaKeywords",
    ],
    reviewStats: false,
  });

  if (!result || "isError" in result) {
    return {
      title: "Product Not Found - Lumora",
      description: "The product you are looking for could not be found.",
    };
  }

  const { product } = result;

  return {
    title: product.seoTitle || product.title,
    description: product.seoDescription || product.subtitle || "",
    keywords: product.metaKeywords || "",
    alternates: {
      canonical: product.canonicalUrl || undefined,
    },
    openGraph: {
      title: product.seoTitle || product.title,
      description: product.seoDescription || product.subtitle || "",
      url: product.canonicalUrl || undefined,
    },
  };
}

const ProductPagePublic = async (props: { params: TParams }) => {
  const { slug } = await props.params;
  return <ProductDetailsPage slug={slug} />;
};

export default ProductPagePublic;
