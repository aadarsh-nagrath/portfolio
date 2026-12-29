import { ChevronDown, Palette } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { isTheme, themes, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ThemeMenu({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label="Choose theme"
        className={cn(
          "flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-card px-2.5 text-xs font-medium text-muted-foreground shadow-surface transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden max-sm:size-8 max-sm:px-0",
          className,
        )}
      >
        <Palette aria-hidden="true" className="size-4" />
        <span className="max-sm:hidden">Theme</span>
        <ChevronDown aria-hidden="true" className="size-3 max-sm:hidden" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={6} className="rounded-lg">
        <DropdownMenuRadioGroup
          value={theme}
          onValueChange={(value) => {
            if (isTheme(value)) setTheme(value);
          }}
        >
          {themes.map((item) => (
            <DropdownMenuRadioItem key={item.id} value={item.id}>
              {item.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
