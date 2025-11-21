"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Product } from "@/lib/products"
import { ProductCustomizationModal } from "./product-customization-modal"
import { useCart } from "@/lib/cart-context"
import { Plus } from "lucide-react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [showCustomization, setShowCustomization] = useState(false)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    if (product.customizable) {
      setShowCustomization(true)
    } else {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
      })
    }
  }

  return (
    <>
      <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-semibold text-lg leading-tight mb-1">{product.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-2xl font-bold text-primary">{product.price.toFixed(2)}€</span>

            <Button
              size="lg"
              onClick={handleAddToCart}
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold shadow-md"
            >
              <Plus className="mr-2 h-5 w-5" />
              Añadir
            </Button>
          </div>
        </div>
      </Card>

      <ProductCustomizationModal
        product={product}
        open={showCustomization}
        onClose={() => setShowCustomization(false)}
      />
    </>
  )
}
