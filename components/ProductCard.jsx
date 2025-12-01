import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ProductCard = ({ product }) => {
    return (
        <Card className="overflow-hidden">
            <div className="h-48 bg-slate-200 flex items-center justify-center text-slate-400">
                {/* Placeholder for image */}
                <span>Image Placeholder</span>
            </div>
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    <span>{product.name}</span>
                    <span className="text-lg font-bold text-blue-600">${product.price}</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-slate-500 text-sm">Product ID: {product.id}</p>
            </CardContent>
            <CardFooter>
                <Button className="w-full">View Details</Button>
            </CardFooter>
        </Card>
    );
};

export default ProductCard;
