import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Linkedin, FileText } from "lucide-react";

const HeroSection = () => {
  const { toast } = useToast();

  const copyEmail = () => {
    navigator.clipboard.writeText('baohuy.nguyen@stud.h-da.de');
    toast({
      description: "Email address copied to clipboard!"
    });
  };

  return (
    <section className="px-10 sm:px-12 lg:px-20 pt-6 sm:pt-10 lg:pt-14 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto w-full">
        {/* Left-aligned Content */}
        <div className="mt-6 sm:mt-8 lg:mt-10">
          <p className="font-inter font-medium text-sm md:text-base tracking-[0.02em] text-[#6b6b6b] mb-4">
            Huy Nguyen · Product Designer at auxmoney
          </p>
          <h1 className="font-inter font-bold tracking-tight text-[clamp(40px,6vw,72px)] leading-[1.1] text-left">
            <span className="block text-[#111111] [text-wrap:balance]">I design fintech products</span>
            <span className="block text-[#8a8a8a] animate-pulse [text-wrap:balance]">grounded in human behavior.</span>
          </h1>
          <p className="mt-6 font-inter font-normal text-base md:text-xl leading-[1.5] max-w-[640px] text-[#555555]">
            Business Psychology graduate-to-be (h-da). I combine psychology and data to design products people trust.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button
              className="h-11 md:h-10 bg-primary text-primary-foreground rounded-full px-6 sm:px-8 lg:px-10 py-3 sm:py-4 text-sm sm:text-base font-inter font-medium hover:opacity-90 transition-all duration-200 shadow-sm hover:shadow-md w-full sm:w-auto"
              onClick={copyEmail}
            >
              Write me an email
            </Button>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <Button
                asChild
                variant="outline"
                size="icon"
                className="rounded-full w-11 h-11 md:w-10 md:h-10 border-muted-foreground/20 hover:border-primary hover:bg-primary/5"
              >
                <a href="https://www.linkedin.com/in/huy-bao-nguyen/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="icon"
                className="rounded-full w-11 h-11 md:w-10 md:h-10 border-muted-foreground/20 hover:border-primary hover:bg-primary/5"
              >
                <a href="https://drive.google.com/file/d/1PGcZcun864ewZrESfM49jZ9CDqsoTxGk/view?usp=sharing" target="_blank" rel="noopener noreferrer" aria-label="Download CV">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
