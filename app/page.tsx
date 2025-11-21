"use client"

import { useState } from "react"
import Image from "next/image"
import { categories, products } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import { CartSidebar } from "@/components/cart-sidebar"
import { Button } from "@/components/ui/button"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useMobile } from "@/hooks/use-mobile"

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("cafes")
  const { itemCount } = useCart()
  const isMobile = useMobile()

  const filteredProducts = products.filter((p) => p.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <Image src="/images/logo-20cantina.jpg" alt="Cantina DXT10" fill className="object-contain" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-foreground">Cantina DXT10</h1>
              <p className="text-xs md:text-sm text-muted-foreground hidden sm:block">
                Productos elaborados con cariño
              </p>
            </div>
          </div>

          {isMobile && (
            <Sheet>
              <SheetTrigger asChild>
                <Button size="lg" className="relative bg-primary hover:bg-primary/90">
                  <ShoppingCart className="h-5 w-5" />
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-secondary text-secondary-foreground rounded-full text-xs font-bold flex items-center justify-center">
                      {itemCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[85vh] p-0">
                <CartSidebar />
              </SheetContent>
            </Sheet>
          )}
        </div>
      </header>

      <div className="flex">
        {/* Main Content */}
        <main className="flex-1">
          <div className="container mx-auto px-4 py-6 md:py-8">
            {/* Categories */}
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-balance">¿Qué te apetece hoy?</h2>

              <ScrollArea className="w-full">
                <div className="flex gap-3 pb-4">
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "outline"}
                      size="lg"
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex-shrink-0 text-base md:text-lg px-6 h-14 ${
                        selectedCategory === category.id
                          ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-md"
                          : "hover:bg-accent"
                      }`}
                    >
                      <span className="mr-2 text-xl">{category.icon}</span>
                      {category.name}
                    </Button>
                  ))}
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </main>

        {/* Desktop Cart Sidebar */}
        {!isMobile && (
          <aside className="hidden lg:block w-96 border-l bg-card sticky top-[73px] h-[calc(100vh-73px)]">
            <CartSidebar />
          </aside>
        )}
      </div>
    </div>
  )
}
