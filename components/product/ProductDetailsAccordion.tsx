import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown } from "lucide-react";
import { ProductDetails } from "@/data/products";

interface ProductDetailsAccordionProps {
  details: ProductDetails;
  expandedSections: { [key: string]: boolean };
  onToggleSection: (section: string) => void;
}

const ProductDetailsAccordion = ({
  details,
  expandedSections,
  onToggleSection,
}: ProductDetailsAccordionProps) => {
  const sections = [
    { key: "overview", title: "Product Overview", content: details?.overview },
    {
      key: "specifications",
      title: "Technical Specifications",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(details.specifications).map(([key, value]) => (
            <div
              key={key}
              className="flex justify-between py-2 border-b border-border/50"
            >
              <span className="font-medium text-muted-foreground">{key}:</span>
              <span className="text-foreground">{value}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      key: "installation",
      title: "Installation Guide",
      content: details.installation,
    },
    { key: "warranty", title: "Warranty & Returns", content: details.warranty },
  ];

  return (
    <div className="space-y-4 mt-8">
      <h3 className="text-xl font-semibold mb-4">Product Information</h3>

      {sections.map((section) => (
        <Card key={section.key} className="overflow-hidden">
          <Collapsible
            open={expandedSections[section.key]}
            onOpenChange={() => onToggleSection(section.key)}
          >
            <CollapsibleTrigger className="w-full">
              <div className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                <h4 className="text-lg font-medium text-left">
                  {section.title}
                </h4>
                <ChevronDown
                  className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${
                    expandedSections[section.key] ? "rotate-180" : ""
                  }`}
                />
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="pt-0 pb-4">
                {typeof section.content === "string" ? (
                  <p className="text-muted-foreground leading-relaxed">
                    {section.content}
                  </p>
                ) : (
                  section.content
                )}
              </CardContent>
            </CollapsibleContent>
          </Collapsible>
        </Card>
      ))}
    </div>
  );
};

export default ProductDetailsAccordion;
