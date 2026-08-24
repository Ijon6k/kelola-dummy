"use client";

import * as React from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

export interface DropdownItem {
  id?: string;
  label: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  items?: DropdownItem[]; // Nested sub-items
  separatorBefore?: boolean;
}

interface ReusableDropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: "start" | "end" | "center";
  className?: string;
}

import { cn } from "@/lib/utils";

const DropdownItemRenderer = ({ item }: { item: DropdownItem }) => {
  const hasSubItems = item.items && item.items.length > 0;

  if (hasSubItems) {
    return (
      <DropdownMenuSub>
        <DropdownMenuSubTrigger 
          className={cn("cursor-pointer text-black", item.className)} 
          disabled={item.disabled}
        >
          {item.icon && <span className="mr-2 flex items-center">{item.icon}</span>}
          <span>{item.label}</span>
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent className="bg-white">
          {item.items!.map((subItem, index) => (
            <React.Fragment key={subItem.id || `${subItem.label}-${index}`}>
              {subItem.separatorBefore && <DropdownMenuSeparator />}
              <DropdownItemRenderer item={subItem} />
            </React.Fragment>
          ))}
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    );
  }

  return (
    <DropdownMenuItem
      onClick={item.onClick}
      disabled={item.disabled}
      className={cn("cursor-pointer text-black", item.className)}
    >
      {item.icon && <span className="mr-2 flex items-center">{item.icon}</span>}
      <span className="w-full">{item.label}</span>
    </DropdownMenuItem>
  );
};

export function ReusableDropdown({
  trigger,
  items,
  align = "end",
  className,
}: ReusableDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {trigger}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className={className}>
        {items.map((item, index) => (
          <React.Fragment key={item.id || `${item.label}-${index}`}>
            {item.separatorBefore && <DropdownMenuSeparator />}
            <DropdownItemRenderer item={item} />
          </React.Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
