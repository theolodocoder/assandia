import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductSpecification } from "@/data/products";

interface ProductSpecificationsProps {
  specifications: ProductSpecification[];
  selectedSpecs: { [key: string]: string };
  onSpecChange: (specName: string, value: string) => void;
}

const ProductSpecifications = ({
  specifications,
  selectedSpecs,
  onSpecChange,
}: ProductSpecificationsProps) => {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold mb-4">Specifications</h3>

      {specifications.map((spec) => {
        const selectedOption = spec.options.find(
          (opt) => opt.value === selectedSpecs[spec.name]
        );
        const priceModifier = selectedOption?.priceModifier;

        return (
          <div key={spec.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-foreground">
                {spec.name}
              </label>
              {priceModifier && (
                <span
                  className={`text-sm font-medium ${
                    priceModifier > 0 ? "text-primary" : "text-green-600"
                  }`}
                >
                  {priceModifier > 0 ? "+" : ""}${priceModifier.toFixed(2)}
                </span>
              )}
            </div>

            <Select
              value={selectedSpecs[spec.name]}
              onValueChange={(value) => onSpecChange(spec.name, value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {spec.options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex justify-between items-center w-full">
                      <span>{option.label}</span>
                      {option.priceModifier && (
                        <span
                          className={`ml-2 text-sm ${
                            option.priceModifier > 0
                              ? "text-primary"
                              : "text-green-600"
                          }`}
                        >
                          {option.priceModifier > 0 ? "+" : ""}$
                          {option.priceModifier.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );
      })}
    </div>
  );
};

export default ProductSpecifications;
