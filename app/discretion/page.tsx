import Link from 'next/link';
import { Lock, Package, Fingerprint, ShieldCheck, ArrowRight } from 'lucide-react';

export default function DiscretionPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-14 md:py-24 space-y-16">
      <div className="max-w-2xl space-y-4">
        <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
          Estándar de confianza inviolable
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-on-surface">
          El protocolo de discreción de ÉLAN
        </h1>
        <p className="text-base sm:text-[17px] leading-7 text-on-surface-variant font-light">
          El bienestar sensual nunca debe comprometer la privacidad personal. Cada paquete físico, descriptor bancario y registro digital está diseñado para garantizar el anonimato completo desde el estudio hasta tu mesita de noche.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        <div className="p-8 rounded-xl bg-surface-container-low border border-outline-variant/40 space-y-4">
          <Package className="w-6 h-6 text-secondary dark:text-primary" />
          <h2 className="font-display text-2xl text-on-surface">Paquete de doble ciego</h2>
          <p className="text-[14px] leading-6 text-on-surface-variant">
            Cada envío viaja en cajas de kraft corrugado mate de alta resistencia, selladas con cinta de seguridad sin marcas. Las etiquetas de devolución muestran únicamente &laquo;Fulfillment Studio C&raquo;.
          </p>
        </div>

        <div className="p-8 rounded-xl bg-surface-container-low border border-outline-variant/40 space-y-4">
          <Lock className="w-6 h-6 text-secondary dark:text-primary" />
          <h2 className="font-display text-2xl text-on-surface">Descriptor de facturación neutro</h2>
          <p className="text-[14px] leading-6 text-on-surface-variant">
            Los registros de tarjeta y transferencia aparecen exclusivamente como &laquo;EL-STUDIO SERVICES&raquo; o &laquo;EA STUDIO HOLDINGS&raquo;, sin ninguna mención a dispositivos íntimos ni botánicos.
          </p>
        </div>

        <div className="p-8 rounded-xl bg-surface-container-low border border-outline-variant/40 space-y-4">
          <Fingerprint className="w-6 h-6 text-secondary dark:text-primary" />
          <h2 className="font-display text-2xl text-on-surface">Purga de datos en 14 días</h2>
          <p className="text-[14px] leading-6 text-on-surface-variant">
            Las direcciones de envío y los tokens de seguimiento cifrados se eliminan automáticamente 14 días después de la entrega certificada por el mensajero, salvo que se conserven en tu Cámara de miembro.
          </p>
        </div>
      </div>

      <div className="p-8 md:p-12 rounded-xl bg-surface-container-lowest dark:bg-surface-container border border-outline-variant/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2 text-secondary dark:text-primary text-[11px] uppercase tracking-[0.16em] font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Solicitudes de entrega a medida</span>
          </div>
          <h3 className="font-display text-2xl text-on-surface">
            ¿Necesitas retención en mensajería o indicaciones para usar un seudónimo?
          </h3>
          <p className="text-sm text-on-surface-variant">
            Nuestros asesores de concierge privado organizan retenciones en hoteles, entregas en taquillas sin firma y envoltorios de regalo a medida bajo petición.
          </p>
        </div>
        <Link
          href="/concierge"
          className="px-7 py-3.5 bg-primary-container text-on-primary rounded text-xs uppercase tracking-[0.15em] font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          <span>Contactar con concierge privado</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
