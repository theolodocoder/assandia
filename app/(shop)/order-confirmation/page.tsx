"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Home, Package } from "lucide-react";

const OrderConfirmation = () => {
  const orderNumber = `ASS-${Date.now().toString().slice(-6)}`;

  return (
    <div className="min-h-screen flex items-center justify-center py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="text-center shadow-premium">
          <CardContent className="p-12">
            <div className="mb-8">
              <CheckCircle className="h-20 w-20 text-primary mx-auto mb-6" />
              <h1 className="text-4xl font-bold text-foreground mb-4">
                Order Confirmed!
              </h1>
              <p className="text-xl text-muted-foreground">
                Thank you for choosing Assandia. Your premium sanitary wares are
                on their way!
              </p>
            </div>
            <div className="bg-accent p-6 rounded-lg mb-8">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold">Order Number</p>
                  <p className="text-primary font-mono">{orderNumber}</p>
                </div>
                <div>
                  <p className="font-semibold">Estimated Delivery</p>
                  <p className="text-foreground">
                    {new Date(
                      Date.now() + 5 * 24 * 60 * 60 * 1000
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <Package className="h-5 w-5" />
                <span>A confirmation email has been sent to your inbox</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <CheckCircle className="h-5 w-5" />
                <span>
                  You'll receive tracking information once your order ships
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/">
                  <Home className="mr-2 h-5 w-5" />
                  Back to Home
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/products">Continue Shopping</Link>
              </Button>
            </div>
            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Need help? Contact our support team at{" "}
                <span className="text-primary font-medium">
                  support@assandia.com
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OrderConfirmation;
