import { Card, CardContent } from "@/components/ui/card";

const Features = () => {
  const features = [
    {
      title: "គុណភាព",
      description: "ផលិតផលប្រកបដោយគុណភាពខ្ពស់ ចាប់ផ្តើមពី",
      value: "១ ខែ",
    },
    {
      title: "ជំនួយ",
      description: "សេវាជំនួយរហ័ស",
    },
    {
      title: "អាទ្ធ័យ",
      description: "ការបង់ប្រាក់សមរម្យតាមការទិញ",
    },
  ];

  return (
    <section className="py-16">
      <div className="container px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">ពេញចិត្ត-ពិតប្រាកដ</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            ជ្រើសរើសផលិតផលសំណាញ់ស្លឹករបស់យើង សម្រាប់ស្រស់ថ្លា ការពារកូនត្រីមាន ផ្តល់និងចិត្រសាស្រ្តល្អបំផុតប្រើប្រាស់ ដោយអនុញ្ញាតតម្រុយសិន្ធាលើការជ្រើសរើសអ្នកអតិថិជនរបស់យើង
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/40 transition-shadow hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <h3 className="mb-2 text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
                {feature.value && (
                  <p className="mt-2 text-lg font-bold text-primary">{feature.value}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
