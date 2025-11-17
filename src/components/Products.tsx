import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import productNet1 from "@/assets/product-net-1.png";
import productNet2 from "@/assets/product-net-2.png";

const Products = () => {
  const products = [
    {
      id: 1,
      image: productNet1,
      name: "ខ្នាត 3 (ពណ៌បៃតង)",
      availability: "មានរួចហើយ 90%",
      inStock: true,
    },
    {
      id: 2,
      image: productNet1,
      name: "ខ្នាត 3 (ពណ៌បៃតង)",
      availability: "មានរួចហើយ 90%",
      inStock: true,
    },
    {
      id: 3,
      image: productNet2,
      name: "ខ្នាត 3 (ពណ៌ខ្មៅ)",
      availability: "មានរួចហើយ 90%",
      inStock: true,
    },
  ];

  return (
    <section id="product" className="py-16">
      <div className="container px-4">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground">ផលិតផលសម្រាប់</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden transition-all hover:shadow-lg">
              <div className="aspect-square overflow-hidden bg-secondary/20">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <Badge variant={product.inStock ? "default" : "secondary"} className="mb-3">
                  {product.inStock ? "ថ្មីៗ ទេ" : "អស់ស្តុក"}
                </Badge>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.availability}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button className="w-full" variant="default">
                  ទិញឥឡូវ
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
