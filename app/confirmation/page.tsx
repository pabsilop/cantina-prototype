import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export default function ConfirmationPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
          <CheckCircle className="w-12 h-12 text-primary" />
        </div>

        <h1 className="text-3xl font-bold mb-4 text-balance">¡Pedido confirmado!</h1>

        <p className="text-muted-foreground mb-2">Tu número de pedido es</p>
        <p className="text-4xl font-bold text-primary mb-6">
          #
          {Math.floor(Math.random() * 1000)
            .toString()
            .padStart(3, "0")}
        </p>

        <p className="text-muted-foreground mb-8">
          Recibirás una notificación cuando tu pedido esté listo para recoger. Tiempo estimado:{" "}
          <span className="font-semibold text-foreground">10-15 minutos</span>
        </p>

        <Link href="/" className="block">
          <Button size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
            Hacer otro pedido
          </Button>
        </Link>
      </Card>
    </div>
  )
}
