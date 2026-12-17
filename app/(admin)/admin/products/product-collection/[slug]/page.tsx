import { AdminProductCollectionPage as AdminProductCollectionPageView } from "@/_pages/admin-product-collection";
import { Metadata } from "next";
import startCase from "lodash/startCase";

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

const AdminProductCollectionRoute = async (props: { params: TParams }) => {
  const { slug } = await props.params;

  return (
    <AdminProductCollectionPageView productCollectionSlug={slug} />
  );
};

export default AdminProductCollectionRoute;
