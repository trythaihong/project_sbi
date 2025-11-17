import { Award, Clock, Truck, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Benefits = () => {
  const benefits = [
    {
      icon: Clock,
      title: "ស្រស់តាមការណែន",
      description: "ផ្តល់ថ្នាំលឿន",
    },
    {
      icon: Clock,
      title: "សេវាកម្ម 24/7",
      description: "",
    },
    {
      icon: Truck,
      title: "ការដឹកជញ្ជូនឥតគិតថ្លៃ",
      description: "ភ្ញាក់ផ្លាស់ប្តូរ",
    },
    {
      icon: Trophy,
      title: "គុណភាពខ្ពស់ល្អថ្នាក់",
      description: "",
    },
  ];

  return (
    <section className="bg-secondary/30 py-16">
      <div className="container px-4">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground">អត្ថប្រយោជន៍</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-none bg-card transition-all hover:scale-105 hover:shadow-md">
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
                  <benefit.icon className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="mb-2 text-sm font-semibold text-foreground">{benefit.title}</h3>
                {benefit.description && (
                  <p className="text-xs text-muted-foreground">{benefit.description}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
