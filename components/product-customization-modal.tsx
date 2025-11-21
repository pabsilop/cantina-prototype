"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import type { Product } from "@/lib/products"
import { useCart } from "@/lib/cart-context"
import { Minus, Plus, ShoppingCart } from "lucide-react"

interface ProductCustomizationModalProps {
  product: Product
  open: boolean
  onClose: () => void
}

export function ProductCustomizationModal({ product, open, onClose }: ProductCustomizationModalProps) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(product.options?.sizes?.[0]?.name || "")
  const [selectedMilk, setSelectedMilk] = useState(product.options?.milk?.[0] || "")
  const [selectedExtras, setSelectedExtras] = useState<string[]>([])

  const calculatePrice = () => {
    let price = product.price

    if (selectedSize && product.options?.sizes) {
      const size = product.options.sizes.find((s) => s.name === selectedSize)
      if (size) price += size.priceModifier
    }

    if (product.options?.extras) {
      selectedExtras.forEach((extraName) => {
        const extra = product.options.extras?.find((e) => e.name === extraName)
        if (extra) price += extra.price
      })
    }

    return price * quantity
  }

  const handleAddToCart = () => {
    addItem({
      id: `${product.id}-${Date.now()}`,
      name: product.name,
      price: calculatePrice() / quantity,
      quantity,
      image: product.image,
      customizations: {
        size: selectedSize || undefined,
        milk: selectedMilk || undefined,
        extras: selectedExtras.length > 0 ? selectedExtras : undefined,
      },
    })
    onClose()
    setQuantity(1)
    setSelectedExtras([])
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Personaliza tu pedido</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Product Image */}
          <div className="relative aspect-video w-full rounded-xl overflow-hidden">
            <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
          </div>

          {/* Product Info */}
          <div>
            <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
            <p className="text-muted-foreground">{product.description}</p>
          </div>

          {/* Size Selection */}
          {product.options?.sizes && (
            <div className="space-y-3">
              <Label className="text-lg font-semibold">Tamaño</Label>
              <RadioGroup value={selectedSize} onValueChange={setSelectedSize}>
                <div className="grid grid-cols-2 gap-3">
                  {product.options.sizes.map((size) => (
                    <label key={size.name} className="relative flex cursor-pointer">
                      <RadioGroupItem value={size.name} id={size.name} className="peer sr-only" />
                      <div className="flex-1 flex items-center justify-between p-4 rounded-xl border-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/50 transition-colors">
                        <span className="font-medium">{size.name}</span>
                        {size.priceModifier > 0 && (
                          <span className="text-sm text-muted-foreground">+{size.priceModifier.toFixed(2)}€</span>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Milk Selection */}
          {product.options?.milk && (
            <div className="space-y-3">
              <Label className="text-lg font-semibold">Tipo de leche</Label>
              <RadioGroup value={selectedMilk} onValueChange={setSelectedMilk}>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {product.options.milk.map((milk) => (
                    <label key={milk} className="relative flex cursor-pointer">
                      <RadioGroupItem value={milk} id={milk} className="peer sr-only" />
                      <div className="flex-1 p-4 text-center rounded-xl border-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/50 transition-colors">
                        <span className="font-medium">{milk}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Extras Selection */}
          {product.options?.extras && (
            <div className="space-y-3">
              <Label className="text-lg font-semibold">Extras</Label>
              <div className="space-y-2">
                {product.options.extras.map((extra) => (
                  <label
                    key={extra.name}
                    className="flex items-center justify-between p-4 rounded-xl border-2 hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={selectedExtras.includes(extra.name)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedExtras([...selectedExtras, extra.name])
                          } else {
                            setSelectedExtras(selectedExtras.filter((e) => e !== extra.name))
                          }
                        }}
                      />
                      <span className="font-medium">{extra.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">+{extra.price.toFixed(2)}€</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart */}
          <div className="space-y-4 pt-4 border-t">
            <div className="flex items-center justify-between">
              <Label className="text-lg font-semibold">Cantidad</Label>
              <div className="flex items-center gap-3 bg-muted rounded-xl p-2">
                <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full text-lg h-14 bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Añadir al carrito • {calculatePrice().toFixed(2)}€
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
