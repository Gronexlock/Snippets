import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { AlertCircle } from 'lucide-react'

export default function ErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8">
          <div className="inline-block robot-container">
            {/* Antenas */}
            <div className="flex justify-center gap-16 mb-2">
              <div className="antenna">
                <div className="antenna-ball" />
              </div>
              <div className="antenna">
                <div className="antenna-ball" />
              </div>
            </div>
            
            {/* Cabeza del robot */}
            <div className="robot-head">
              {/* Ojos */}
              <div className="flex justify-center gap-8 mb-6">
                <div className="eye">
                  <div className="pupil" />
                </div>
                <div className="eye">
                  <div className="pupil" />
                </div>
              </div>
              
              {/* Boca triste */}
              <div className="mouth-sad" />
              
              {/* Detalles decorativos */}
              <div className="robot-detail robot-detail-left" />
              <div className="robot-detail robot-detail-right" />
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground text-balance">
            Algo salió mal
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto text-pretty">
            Lo sentimos, ha ocurrido un error inesperado. 
            Por favor, intenta nuevamente o contacta con nuestro equipo de soporte.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg">
            <Link href="/">
              Volver al inicio
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">
              Contactar soporte
            </Link>
          </Button>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Si el problema persiste, por favor contacta con soporte
          </p>
        </div>
      </div>
    </div>
  )
}
