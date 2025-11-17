import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "១.តើលោកមានប្រភេទផលិតផលអ្វីខ្លះ?",
      answer: "ស្ថានតាមដូយស្ថាបីទីប័ផ្តល់រួចហើយ ចំនូញមក ១០០%",
    },
    {
      question: "១.តើលោកមានប្រភេទផលិតផលអ្វីខ្លះ?",
      answer: "ស្ថានតាមដូយស្ថាបីទីប័ផ្តល់រួចហើយ ចំនូញមក ១០០%",
    },
    {
      question: "១.តើលោកមានប្រភេទផលិតផលអ្វីខ្លះ?",
      answer: "ស្ថានតាមដូយស្ថាបីទីប័ផ្តល់រួចហើយ ចំនូញមក ១០០%",
    },
    {
      question: "១.តើលោកមានប្រភេទផលិតផលអ្វីខ្លះ?",
      answer: "ស្ថានតាមដូយស្ថាបីទីប័ផ្តល់រួចហើយ ចំនូញមក ១០០%",
    },
  ];

  return (
    <section id="faqs" className="py-16">
      <div className="container px-4">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-foreground">សំណួរដែលគេច្រើនសួរ</h2>
          <p className="mb-12 text-center text-muted-foreground">
            មានសំណួរសម្រាប់ពួកគ្រូអ្នកស្វែងយល់និងយកចិត្តធ្វើសមចារងដើម្បី មានសេចក្តីសំរេចពីចម្លើយនៅកន្លែងនេះ
          </p>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-lg border bg-card px-6"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-12 text-center">
            <p className="mb-4 font-semibold text-foreground">នៅតែមានសំណួរនិងសេចក្តីសមស្រប</p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>📞 +855 96908193</p>
              <p>📞 +855 96908193</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
