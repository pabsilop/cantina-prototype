"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Card } from "@/components/ui/card"
import { ArrowLeft, CreditCard, Wallet } from "lucide-react"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart } = useCart()
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    clearCart()
    router.push("/confirmation")
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Carrito vacío</h2>
          <p className="text-muted-foreground mb-6">No hay productos en tu carrito</p>
          <Link href="/">
            <Button size="lg" className="w-full">
              Volver al menú
            </Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Volver al menú</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-balance">Finalizar pedido</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Order Form */}
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Información de contacto</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre completo</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    required
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="600 000 000"
                    required
                    className="h-12 text-base"
                  />
                </div>

                <Separator className="my-6" />

                <div className="space-y-3">
                  <Label>Método de pago</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <label className="relative flex cursor-pointer">
                      <RadioGroupItem value="card" id="card" className="peer sr-only" />
                      <div className="flex-1 flex items-center gap-3 p-4 rounded-xl border-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/50 transition-colors">
                        <CreditCard className="h-5 w-5 text-primary" />
                        <span className="font-medium">Tarjeta de crédito/débito</span>
                      </div>
                    </label>

                    <label className="relative flex cursor-pointer">
                      <RadioGroupItem value="cash" id="cash" className="peer sr-only" />
                      <div className="flex-1 flex items-center gap-3 p-4 rounded-xl border-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/50 transition-colors">
                        <Wallet className="h-5 w-5 text-primary" />
                        <span className="font-medium">Efectivo</span>
                      </div>
                    </label>
                  </RadioGroup>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isProcessing}
                  className="w-full text-lg h-14 bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg mt-6"
                >
                  {isProcessing ? "Procesando..." : `Confirmar pedido • ${total.toFixed(2)}€`}
                </Button>
              </form>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 sticky top-24">
              <h2 className="text-xl font-semibold mb-4">Resumen del pedido</h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2 mb-1">
                        <h3 className="font-medium text-sm leading-tight">{item.name}</h3>
                        <span className="font-semibold text-sm flex-shrink-0">
                          {(item.price * item.quantity).toFixed(2)}€
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">Cantidad: {item.quantity}</p>

                      {item.customizations && (
                        <div className="text-xs text-muted-foreground mt-1 space-y-0.5">
                          {item.customizations.size && <div>{item.customizations.size}</div>}
                          {item.customizations.milk && <div>{item.customizations.milk}</div>}
                          {item.customizations.extras && item.customizations.extras.length > 0 && (
                            <div>{item.customizations.extras.join(", ")}</div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{total.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">IVA (10%)</span>
                  <span className="font-medium">{(total * 0.1).toFixed(2)}€</span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between items-center text-xl">
                <span className="font-semibold">Total</span>
                <span className="font-bold">{(total * 1.1).toFixed(2)}€</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
