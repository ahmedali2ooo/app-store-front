import NavigationList from "@/components/NavigationList";
import ProductsList from "@/components/ProductsList";
import { fetchCategory } from "@/lib/actions/categoryAction";
import { fetchProducts } from "@/lib/actions/productAction";

export default async function Home() {
  const categories = await fetchCategory();
  const products = await fetchProducts();

  return (
    <>
      <NavigationList categories={categories?.data} />

      <ProductsList
        title="Trend Products"
        products={products.data}
        containerClassName="mt-28"
      />

      <ProductsList
        title="Most popular"
        products={products.data}
        containerClassName="mt-0"
      />
    </>
  );
}
