"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Pencil, Trash2, Search, Plus } from "lucide-react";
import Link from "next/link";

export default function ProductsPage() {
    const products = [
        { id: 1, name: "iPhone 15", price: "₹75,000", image: "placeholder" },
        { id: 2, name: "Samsung S23", price: "₹60,000", image: "placeholder" },
        { id: 3, name: "Vivo Y21", price: "₹12,000", image: "placeholder" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-900">Products</h1>
                <Link href="/products/add">
                    <Button className="gap-2">
                        <Plus size={16} /> Add Product
                    </Button>
                </Link>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-sm">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                <Input
                    type="search"
                    placeholder="Search products..."
                    className="pl-9"
                />
            </div>

            {/* Products Table */}
            <div className="border rounded-lg bg-white shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">ID</TableHead>
                            <TableHead>Product Name</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.map((product) => (
                            <TableRow key={product.id}>
                                <TableCell className="font-medium">{product.id}</TableCell>
                                <TableCell>{product.name}</TableCell>
                                <TableCell>{product.price}</TableCell>
                                <TableCell className="text-right space-x-2">
                                    <Button variant="outline" size="icon" title="Edit">
                                        <Pencil size={16} className="text-blue-600" />
                                    </Button>
                                    <Button variant="outline" size="icon" title="Delete">
                                        <Trash2 size={16} className="text-red-600" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
