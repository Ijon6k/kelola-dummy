"use client";

import Link from "next/link";
import { Ellipsis, LogOut } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { logoutSession } from "@/lib/auth";
import { getMenuList } from "@/lib/menu-list";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CollapseMenuButton } from "@/components/layout/dashboard/collapse-menu-button";
import {
    Tooltip,
    TooltipTrigger,
    TooltipContent,
    TooltipProvider,
} from "@/components/ui/tooltip";

interface MenuProps {
    isOpen: boolean | undefined;
}

export function Menu({ isOpen }: MenuProps) {
    const pathname = usePathname();
    const router = useRouter();
    const menuList = getMenuList();

    return (
        <div className="flex flex-col w-full flex-1 min-h-0">
            <ScrollArea className="flex-1 w-full [&>div>div[style]]:!block">
                <nav className="w-full pb-12">
                    <ul className="flex flex-col items-start space-y-1 px-2">
                        {menuList.map(({ groupLabel, menus }, index) => (
                            <li className="w-full" key={index}>
                                {(isOpen && groupLabel) ||
                                isOpen === undefined ? (
                                    <p className="text-sm font-medium text-[#94A3B8] px-4 pt-2 pb-3 max-w-[248px] truncate">
                                        {groupLabel}
                                    </p>
                                ) : !isOpen &&
                                  isOpen !== undefined &&
                                  groupLabel ? (
                                    <TooltipProvider>
                                        <Tooltip delayDuration={100}>
                                            <TooltipTrigger className="w-full">
                                                <div className="w-full flex justify-start items-center px-3 py-2">
                                                    <Ellipsis className="h-5 w-5 text-[#94A3B8] ml-1" />
                                                </div>
                                            </TooltipTrigger>
                                            <TooltipContent side="right">
                                                <p>{groupLabel}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                ) : (
                                    <p className="pb-2"></p>
                                )}

                                {menus.map(
                                    (
                                        {
                                            href,
                                            label,
                                            icon: Icon,
                                            active,
                                            submenus,
                                        },
                                        menuIndex,
                                    ) =>
                                        !submenus || submenus.length === 0 ? (
                                            <div
                                                className="w-full"
                                                key={menuIndex}
                                            >
                                                <TooltipProvider
                                                    disableHoverableContent
                                                >
                                                    <Tooltip
                                                        delayDuration={100}
                                                    >
                                                        <TooltipTrigger asChild>
                                                            <Button
                                                                variant={
                                                                    (active ===
                                                                        undefined &&
                                                                        pathname.startsWith(
                                                                            href,
                                                                        )) ||
                                                                    active
                                                                        ? "secondary"
                                                                        : "ghost"
                                                                }
                                                                // PERBAIKAN: Selalu gunakan justify-start dan px-3
                                                                className="w-full justify-start h-11 mb-1 text-black dark:text-white px-3"
                                                                asChild
                                                            >
                                                                <Link
                                                                    href={href}
                                                                >
                                                                    <span
                                                                        className={cn(
                                                                            "ml-1",
                                                                            isOpen ===
                                                                                false
                                                                                ? ""
                                                                                : "mr-4",
                                                                        )}
                                                                    >
                                                                        <Icon
                                                                            size={
                                                                                20
                                                                            }
                                                                        />
                                                                    </span>
                                                                    <p
                                                                        className={cn(
                                                                            "max-w-[200px] truncate font-medium",
                                                                            isOpen ===
                                                                                false
                                                                                ? "opacity-0 hidden"
                                                                                : "opacity-100",
                                                                        )}
                                                                    >
                                                                        {label}
                                                                    </p>
                                                                </Link>
                                                            </Button>
                                                        </TooltipTrigger>
                                                        {isOpen === false && (
                                                            <TooltipContent side="right">
                                                                 {label}
                                                            </TooltipContent>
                                                        )}
                                                    </Tooltip>
                                                </TooltipProvider>
                                            </div>
                                        ) : (
                                            <div
                                                className="w-full"
                                                key={menuIndex}
                                            >
                                                <CollapseMenuButton
                                                    icon={Icon}
                                                    label={label}
                                                    active={
                                                        active === undefined
                                                            ? pathname.startsWith(
                                                                  href,
                                                              )
                                                            : active
                                                    }
                                                    submenus={submenus}
                                                    isOpen={isOpen}
                                                />
                                            </div>
                                        ),
                                )}

                                {index < menuList.length - 1 && (
                                    <hr className="my-3 border-border mx-2" />
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </ScrollArea>

            <div className="w-full px-2 mt-auto pt-4 pb-8 border-t border-[var(--neutral-5)]">
                <TooltipProvider disableHoverableContent>
                    <Tooltip delayDuration={100}>
                        <TooltipTrigger asChild>
                            <Button
                                onClick={() => {
                                    logoutSession();
                                    router.push("/login");
                                }}
                                variant="ghost"
                                className="w-full justify-start h-11 text-red-500 border border-red-500 bg-transparent hover:bg-red-50 hover:text-red-600 shadow-none px-3"
                            >
                                <span
                                    className={cn(
                                        "ml-1",
                                        isOpen === false ? "" : "mr-4",
                                    )}
                                >
                                    <LogOut size={20} />
                                </span>
                                <p
                                    className={cn(
                                        "whitespace-nowrap font-medium",
                                        isOpen === false
                                            ? "opacity-0 hidden"
                                            : "opacity-100",
                                    )}
                                >
                                    Sign out
                                </p>
                            </Button>
                        </TooltipTrigger>
                        {isOpen === false && (
                            <TooltipContent side="right">
                                Sign out
                            </TooltipContent>
                        )}
                    </Tooltip>
                </TooltipProvider>
            </div>
        </div>
    );
}
