import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Testimonials = () => {
  const testimonials = [
    { name: "LIM DARA", role: "ម្ចាស់គ្រួសារ", rating: 5, comment: "ស្ថានតាមតាមស្លឹកត្រូវបានគេប្រើប្រាស់ល្អបំផុត រយៈពេលយូរអង្វែរគិត" },
    { name: "NOP VORN", role: "ម្ចាស់គ្រួសារ", rating: 5, comment: "ស្ថានតាមតាមស្លឹកត្រូវបានគេប្រើប្រាស់ល្អបំផុត រយៈពេលយូរអង្វែរគិត" },
    { name: "SAM PHAN", role: "ម្ចាស់គ្រួសារ", rating: 5, comment: "ស្ថានតាមតាមស្លឹកត្រូវបានគេប្រើប្រាស់ល្អបំផុត រយៈពេលយូរអង្វែរគិត" },
    { name: "VET RATHA", role: "ម្ចាស់គ្រួសារ", rating: 5, comment: "ស្ថានតាមតាមស្លឹកត្រូវបានគេប្រើប្រាស់ល្អបំផុត រយៈពេលយូរអង្វែរគិត" },
    { name: "LIM DARA", role: "ម្ចាស់គ្រួសារ", rating: 5, comment: "ស្ថានតាមតាមស្លឹកត្រូវបានគេប្រើប្រាស់ល្អបំផុត រយៈពេលយូរអង្វែរគិត" },
    { name: "VET RATHA", role: "ម្ចាស់គ្រួសារ", rating: 5, comment: "ស្ថានតាមតាមស្លឹកត្រូវបានគេប្រើប្រាស់ល្អបំផុត រយៈពេលយូរអង្វែរគិត" },
  ];

  return (
    <section className="bg-secondary/20 py-16">
      <div className="container px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">បទពិសោធន៍អំពីការប្រើប្រាស់អតិថិជន</h2>
          <p className="text-muted-foreground">
            អតិថិជនរបស់ពួកយើងខ្ញុំដើម្បីគោរពចិត្តរបស់បម្រើឈប់បីដុំសមស្រប សូមប្រមូលគ្នាជាមួយគ្នារវាងគ្រូអ្នកត្រើយនូន និងធម្មជាតិតម្រង់សុជាតិ
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="text-4xl font-bold text-foreground">4.6/5</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-accent text-accent" />
              ))}
            </div>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">ផ្អែកលើការវាយតម្លៃអតិថិជន 124+ ពាក្យវិចារ</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/40">
              <CardContent className="p-6">
                <div className="mb-4 flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mb-4 text-sm text-muted-foreground">{testimonial.comment}</p>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 bg-primary">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.name.substring(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
