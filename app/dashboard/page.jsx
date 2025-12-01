import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Package, Clock } from "lucide-react";

export default function DashboardPage() {
    const recentProducts = [
        { id: 1, name: "iPhone 15", price: "₹75,000", date: "2 mins ago" },
        { id: 2, name: "Samsung S23", price: "₹60,000", date: "1 hour ago" },
        { id: 3, name: "Vivo Y21", price: "₹12,000", date: "3 hours ago" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-900">Product Management Dashboard</h1>
                <Link href="/products/add">
                    <Button className="flex items-center gap-2">
                        <PlusCircle size={16} />
                        Add Product
                    </Button>
                </Link>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                        <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">124</div>
                        <p className="text-xs text-muted-foreground">+4 from last month</p>
                    </CardContent>
                </Card>
                {/* You could add more stats cards here if needed */}
            </div>

            {/* Recently Added Section */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Clock size={20} />
                    Recently Added
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {recentProducts.map((product) => (
                        <Card key={product.id}>
                            <CardHeader>
                                <CardTitle className="text-lg">{product.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-blue-600">{product.price}</span>
                                    <span className="text-xs text-slate-500">{product.date}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
