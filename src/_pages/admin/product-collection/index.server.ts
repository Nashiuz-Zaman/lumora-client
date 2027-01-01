import { createElement } from "react";
import type { Metadata } from "next";
import startCase from "lodash/startCase";
import { AdminProductCollectionPage } from "./ui/AdminProductCollectionPage";

type TParams = Promise<{ slug: string }>;

export async function generateMetadata(props: {
  params: TParams;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const pageTitle = startCase(slug);
  return {
    title: `${pageTitle} Collection | Admin Panel`,
  };
}

export const AdminProductCollectionRoutePage = async (props: {
  params: TParams;
}) => {
  const { slug } = await props.params;

  return createElement(AdminProductCollectionPage, {
    productCollectionSlug: slug,
  });
};
