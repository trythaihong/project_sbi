import { Card, CardContent } from "@/components/ui/card";
import articleImage from "@/assets/article-1.png";

const Articles = () => {
  const articles = [
    {
      id: 1,
      title: "របៀបសាងសុល់និងស្មារតម",
      description: "សារសេង បើកគំនិតរបស់អ្នក",
    },
    {
      id: 2,
      title: "របៀបសាងសុល់និងស្មារតម",
      description: "សារសេង បើកគំនិតរបស់អ្នក",
    },
    {
      id: 3,
      title: "របៀបសាងសុល់និងស្មារតម",
      description: "សារសេង បើកគំនិតរបស់អ្នក",
    },
    {
      id: 4,
      title: "របៀបសាងសុល់និងស្មារតម",
      description: "សារសេង បើកគំនិតរបស់អ្នក",
    },
    {
      id: 5,
      title: "របៀបសាងសុល់និងស្មារតម",
      description: "សារសេង បើកគំនិតរបស់អ្នក",
    },
    {
      id: 6,
      title: "របៀបសាងសុល់និងស្មារតម",
      description: "សារសេង បើកគំនិតរបស់អ្នក",
    },
  ];

  return (
    <section id="portfolio" className="bg-primary py-16">
      <div className="container px-4">
        <h2 className="mb-12 text-center text-3xl font-bold text-primary-foreground">សារដ៏ល្អស្រលាញ់</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Card key={article.id} className="overflow-hidden border-none bg-card transition-all hover:scale-105 hover:shadow-xl">
              <div className="aspect-video overflow-hidden">
                <img
                  src={articleImage}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="mb-2 text-lg font-semibold text-foreground">{article.title}</h3>
                <p className="text-sm text-muted-foreground">{article.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;
