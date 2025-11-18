'''
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <div className="flex justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-4xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center">Política de Privacidad de Lumyn AI</CardTitle>
        </CardHeader>
        <CardContent className="prose max-w-none">
          <p className="text-center font-semibold">Última actualización: [Fecha]</p>

          <h2>1. Introducción</h2>
          <p>
            Esta Política de Privacidad describe cómo Lumyn AI ("nosotros", "nuestro") recopila, usa y comparte información sobre usted cuando utiliza nuestro Servicio. Al usar el Servicio, usted acepta la recopilación y el uso de información de acuerdo con esta política.
          </p>

          <h2>2. Información que Recopilamos</h2>
          <p>
            Podemos recopilar varios tipos de información, que incluyen:
          </p>
          <ul>
            <li><strong>Información de la Cuenta:</strong> Cuando se registra, recopilamos información como su nombre, dirección de correo electrónico y el identificador único proporcionado por su proveedor de autenticación (por ejemplo, Google).</li>
            <li><strong>Contenido del Usuario:</strong> Recopilamos los textos ("prompts") que usted ingresa y las imágenes que genera. No utilizamos este contenido para entrenar nuestros modelos sin su consentimiento explícito.</li>
            <li><strong>Información de Pago:</strong> Si se suscribe a un plan premium, nuestro procesador de pagos externo (por ejemplo, Stripe, PayPal) recopilará su información de pago. No almacenamos la información completa de su tarjeta de crédito.</li>
            <li><strong>Datos de Uso:</strong> Recopilamos información sobre cómo utiliza el Servicio, como las funciones que utiliza y la frecuencia de uso, para mejorar el servicio.</li>
          </ul>

          <h2>3. Cómo Usamos su Información</h2>
          <p>
            Utilizamos la información que recopilamos para:
          </p>
          <ul>
            <li>Proveer, operar y mantener nuestro Servicio.</li>
            <li>Procesar sus transacciones y gestionar sus suscripciones.</li>
            <li>Mejorar y personalizar su experiencia.</li>
            <li>Comunicarnos con usted, incluso para enviarle actualizaciones del servicio y ofertas promocionales.</li>
            <li>Prevenir el fraude y hacer cumplir nuestros Términos y Condiciones.</li>
          </ul>

          <h2>4. Cómo Compartimos su Información</h2>
          <p>
            No vendemos sus datos personales. Podemos compartir su información con:
          </p>
          <ul>
            <li><strong>Proveedores de Servicios:</strong> Terceros que nos ayudan a operar nuestro servicio, como proveedores de hosting (Firebase) y procesadores de pago.</li>
            <li><strong>Cumplimiento Legal:</strong> Si así lo exige la ley o en respuesta a solicitudes válidas de las autoridades públicas.</li>
          </ul>

          <h2>5. Seguridad de los Datos</h2>
          <p>
            Tomamos medidas razonables para proteger su información. Sin embargo, ningún método de transmisión por Internet o de almacenamiento electrónico es 100% seguro. Si bien nos esforzamos por utilizar medios comercialmente aceptables para proteger sus datos personales, no podemos garantizar su seguridad absoluta.
          </p>

          <h2>6. Sus Derechos</h2>
          <p>
            Dependiendo de su ubicación, puede tener ciertos derechos con respecto a su información personal, como el derecho a acceder, corregir o eliminar sus datos. Puede ejercer estos derechos poniéndose en contacto con nosotros.
          </p>

          <h2>7. Cambios a esta Política</h2>
          <p>
            Podemos actualizar nuestra Política de Privacidad de vez en cuando. Le notificaremos cualquier cambio publicando la nueva Política de Privacidad en esta página.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
'''