import { createElement } from "react";
import type { Metadata } from "next";
import { fetchProductForCustomer } from "./api/fetchProductForCustomer";
import { fetchRelatedProductsForCustomer } from "./api/fetchRelatedProductsForCustomer";
import { ProductDetailsPage } from "./ui/ProductDetailsPage";

type TParams = Promise<{ slug: string }>;

export { fetchProductForCustomer, fetchRelatedProductsForCustomer };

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

export const ProductDetailsRoutePage = async (props: { params: TParams }) => {
  const { slug } = await props.params;
  return createElement(ProductDetailsPage, { slug });
};
