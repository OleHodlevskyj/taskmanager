import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

type DropdownFilterProps = {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
};

export function DropdownFilter({ value, onChange, options }: DropdownFilterProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          {options.find(opt => opt.value === value)?.label || "Оберіть фільтр"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="start">
        <DropdownMenuGroup>
          {options.map(opt => (
            <DropdownMenuItem 
              key={opt.value} 
              onSelect={() => onChange(opt.value)}
              className={value === opt.value ? 'font-bold' : ''}
            >
              {opt.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
