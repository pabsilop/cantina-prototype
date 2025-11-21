"use client"

import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Minus, Plus, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function CartSidebar() {
  const { items, updateQuantity, removeItem, total, itemCount } = useCart()

  if (items.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
          <ShoppingCart className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium mb-2">Tu carrito está vacío</h3>
        <p className="text-sm text-muted-foreground">Añade productos para comenzar tu pedido</p>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Tu Pedido</h2>
          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
            {itemCount}
          </div>
        </div>
      </div>

      <Separator />

      <ScrollArea className="flex-1 px-6">
        <div className="space-y-4 py-4">
          {items.map((item) => (
            <div key={item.id} className="bg-card rounded-xl p-4 shadow-sm border">
              <div className="flex gap-4">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-medium text-sm leading-tight">{item.name}</h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 flex-shrink-0"
                      onClick={() => removeItem(item.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  {item.customizations && (
                    <div className="text-xs text-muted-foreground mb-2 space-y-1">
                      {item.customizations.size && <div>Tamaño: {item.customizations.size}</div>}
                      {item.customizations.milk && <div>Leche: {item.customizations.milk}</div>}
                      {item.customizations.extras && item.customizations.extras.length > 0 && (
                        <div>Extras: {item.customizations.extras.join(", ")}</div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>

                    <span className="font-semibold">{(item.price * item.quantity).toFixed(2)}€</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="border-t p-6 space-y-4 bg-card">
        <div className="flex items-center justify-between text-lg">
          <span className="font-medium">Total</span>
          <span className="font-bold text-2xl">{total.toFixed(2)}€</span>
        </div>

        <Link href="/checkout" className="block">
          <Button
            size="lg"
            className="w-full text-lg h-14 bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg"
          >
            Finalizar Pedido
          </Button>
        </Link>
      </div>
    </div>
  )
}
