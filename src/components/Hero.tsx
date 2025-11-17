import { Button } from "@/components/ui/button";
import { Download, MessageSquare } from "lucide-react";
import heroImage from "@/assets/hero-shade-net.png";

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-primary py-16 md:py-24">
      <div className="container px-4">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-block rounded-full bg-primary-foreground/20 px-4 py-1.5 text-sm text-primary-foreground">
              ស្វាគមន៍
            </div>
            <h1 className="text-4xl font-bold text-primary-foreground md:text-5xl lg:text-6xl">
              ស្បៃម្លប់
            </h1>
            <p className="text-lg text-primary-foreground/90 md:text-xl">
              ដំណោះស្រាយល្អបំផុតសម្រាប់ការការពារដំណាំរបស់អ្នក នឹងផ្តល់ទីម្លប់ដ៏ល្អអស្ចារ្យ
            </p>
            <div className="space-y-2 text-primary-foreground/80">
              <p>✓ គុណភាព ធានា</p>
              <p>✓ ទំនុកចិត្ត ដែលជឿលឿន</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" variant="secondary" className="gap-2">
                <MessageSquare className="h-5 w-5" />
                Get Quote
              </Button>
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
                <Download className="h-5 w-5" />
                Download File
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl"></div>
            <img
              src={heroImage}
              alt="Shade Net Product"
              className="relative z-10 w-full rounded-2xl object-contain drop-shadow-2xl"
            />
            <div className="absolute -bottom-4 right-4 rounded-lg bg-destructive px-6 py-3 text-sm font-bold text-destructive-foreground shadow-lg">
              NEW
              <div className="text-xs font-normal">ថ្មីៗទេ</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
