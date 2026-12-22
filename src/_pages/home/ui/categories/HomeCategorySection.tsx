import { CenterContainer } from "@/shared/ui/containers/CenterContainer";
import { ProductCategoryCard } from "@/shared/ui/ProductCategoryCard";
import { fetchCategoryTree } from "@/entities/category/index.server";

export const HomeCategorySection = async () => {
  const categoryResult = await fetchCategoryTree();

  const categoryTree =
    categoryResult !== undefined && !("isError" in categoryResult)
      ? categoryResult.categoryTree
      : [];

  return (
    <CenterContainer
      id="all-product-categories"
      className="bg-linear-to-b from-zinc-200 to-zinc-100 py-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categoryTree?.map((category, i) => (
          <ProductCategoryCard
            id={"homepage-category-card-" + i}
            key={`key-${i}`}
            heading={category.topCategory.title}
            linkText={"View Products"}
            linkUrl={`#${category.topCategory.slug}`}
            images={
              category.topCategory?.categoryImages?.map((el) => ({
                src: el,
                alt: "Category Image",
              })) ?? []
            }
          />
        ))}
      </div>
    </CenterContainer>
  );
};
