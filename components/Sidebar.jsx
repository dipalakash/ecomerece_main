"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShoppingBag, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const Sidebar = () => {
    const pathname = usePathname();

    const menuItems = [
        {
            name: "Dashboard",
            href: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            name: "Products",
            href: "/products",
            icon: ShoppingBag,
        },
        {
            name: "Add Product",
            href: "/products/add",
            icon: PlusCircle,
        },
    ];

    return (
        <div className="h-screen w-64 bg-slate-900 text-white p-4 fixed left-0 top-0 border-r border-slate-800">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-center">My Store</h1>
            </div>
            <nav className="space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            )}
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
};

export default Sidebar;
