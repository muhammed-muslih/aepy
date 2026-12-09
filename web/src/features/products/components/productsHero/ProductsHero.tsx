import PageHero from "@/components/layout/PageHero";

const ProductsHero = () => {
  return (
    <>
      <PageHero
        variant="standard"
        imageBlend
        eyebrow="Our Collection of Favourites"
        title={
          <>
            A World of Goodness,{" "}
            <span className="text-aepy-orange">Baked with Tradition.</span>
          </>
        }
        description="From everyday bakery favourites to delightful treats for special moments, discover a collection crafted with care and inspired by 
      generations of baking tradition."
        breadcrumbLabel="Our Products"
        image="/images/original/products/products-hero.png"
        imageAlt="Aepy Bakery's collection of cream cake, ghee cake, plum cake, flower-shaped khari and cookies"
      />
    </>
  );
};

export default ProductsHero;
