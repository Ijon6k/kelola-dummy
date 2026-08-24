import React from "react";
import "@flaticon/flaticon-uicons/css/all/all.css";

type MenuIconProps = {
    size?: number;
    className?: string;
};

type Submenu = {
    href: string;
    label: string;
    active?: boolean;
};

type Menu = {
    href: string;
    label: string;
    active?: boolean;
    icon: React.ComponentType<MenuIconProps>;
    submenus?: Submenu[];
};

type Group = {
    groupLabel: string;
    menus: Menu[];
};

// Helper untuk bungkus UIcons supaya bisa dipanggil seperti komponen Lucide
const UIcon = (iconName: string) => {
    const Icon = () => (
        <i
            className={`fi ${iconName}`}
            style={{ fontSize: "18px", display: "flex", alignItems: "center" }}
        />
    );

    Icon.displayName = `UIcon(${iconName})`;
    return Icon;
};

export function getMenuList(): Group[] {
    return [
        {
            groupLabel: "Dashboard",
            menus: [
                {
                    href: "/dashboard/waste-overview",
                    label: "Waste Overview",
                    icon: UIcon("fi-rr-apps"),
                    submenus: [],
                },
                {
                    href: "/dashboard/sludge-waste-dashboard",
                    label: "Sludge Waste",
                    icon: UIcon("fi-rr-stats"),
                    submenus: [],
                },
                {
                    href: "/dashboard/domestic-waste",
                    label: "Domestic Waste",
                    icon: UIcon("fi-rr-layers"),
                    submenus: [],
                },
            ],
        },
        {
            groupLabel: "Operations",
            menus: [
                {
                    href: "/operations/facilities",
                    label: "Facilities",
                    icon: UIcon("fi-rr-building"),
                    submenus: [],
                },
                {
                    href: "/operations/activity-log",
                    label: "Activity Log",
                    icon: UIcon("fi-rr-time-fast"),
                    submenus: [],
                },
                {
                    href: "/operations/ai-reporting",
                    label: "AI Reporting",
                    icon: UIcon("fi-rr-document"),
                    submenus: [],
                },
                {
                    href: "/operations/inbox",
                    label: "Inbox",
                    icon: UIcon("fi-rr-inbox"),
                    submenus: [],
                },
            ],
        },
        {
            groupLabel: "Account",
            menus: [
                {
                    href: "/account/profile",
                    label: "My Profile",
                    icon: UIcon("fi-rr-user"),
                    submenus: [],
                },
                {
                    href: "/account/subscription",
                    label: "Subscription",
                    icon: UIcon("fi-rr-credit-card"),
                    submenus: [],
                },
            ],
        },
        {
            groupLabel: "Help Center",
            menus: [
                {
                    href: "/help/guide",
                    label: "Product Guide",
                    icon: UIcon("fi-rr-info"),
                    submenus: [],
                },
                {
                    href: "/help/contact",
                    label: "Contact Team",
                    icon: UIcon("fi-rr-headphones"),
                    submenus: [],
                },
            ],
        },
    ];
}
