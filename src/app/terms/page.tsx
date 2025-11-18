'''
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <div className="flex justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-4xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center">Términos y Condiciones de Lumyn AI</CardTitle>
        </CardHeader>
        <CardContent className="prose max-w-none">
          <p className="text-center font-semibold">Última actualización: [Fecha]</p>

          <h2>1. Aceptación de los Términos</h2>
          <p>
            Al acceder o utilizar Lumyn AI (el "Servicio"), usted acepta estar sujeto a estos Términos y Condiciones ("Términos"). Si no está de acuerdo con alguna parte de los términos, no podrá acceder al Servicio. Nos reservamos el derecho de modificar estos términos en cualquier momento.
          </p>

          <h2>2. Elegibilidad</h2>
          <p>
            Usted debe tener al menos 18 años de edad para utilizar este Servicio. Al aceptar estos Términos, usted declara y garantiza que cumple con este requisito de edad.
          </p>

          <h2>3. Uso Aceptable y Contenido del Usuario</h2>
          <p>
            Usted es el único responsable del contenido que genera ("Contenido de Usuario"). Se prohíbe estrictamente el uso de Lumyn AI para crear, subir o compartir cualquier contenido que sea ilegal, viole derechos de terceros o sea perjudicial de alguna manera, incluyendo, entre otros, contenido que:
          </p>
          <ul>
            <li>Sea difamatorio, obsceno, pornográfico, o que incite al odio o a la violencia.</li>
            <li>Infrinja derechos de autor, marcas registradas, patentes o secretos comerciales de terceros.</li>
            <li>Viole el derecho a la privacidad o a la propia imagen de una persona, incluyendo la creación de imágenes no consensuadas.</li>
            <li>Promueva actividades ilegales, el terrorismo o la autolesión.</li>
            <li>Constituya desinformación, suplantación de identidad o "fake news" con intención maliciosa.</li>
          </ul>
          <p>
            Nos reservamos el derecho, pero no tenemos la obligación, de monitorear, eliminar contenido y suspender o cancelar su cuenta si viola estas políticas.
          </p>

          <h2>4. Propiedad del Contenido</h2>
          <p>
            Usted conserva la propiedad de los textos que ingresa. Sujeto a su cumplimiento de estos Términos, le otorgamos una licencia para usar las imágenes que genera con fines comerciales y no comerciales. Usted es responsable de garantizar que tanto sus textos de entrada como las imágenes generadas no infrinjan las leyes ni los derechos de terceros.
          </p>

          <h2>5. Planes de Suscripción y Pagos</h2>
          <p>
            Ofrecemos varios niveles de suscripción. Las características, límites y precios se describen en nuestra página de precios. Nos reservamos el derecho de cambiar los precios de las suscripciones con un aviso previo razonable.
          </p>

          <h2>6. Terminación</h2>
          <p>
            Podemos suspender o cancelar su acceso al Servicio por cualquier motivo, incluido el incumplimiento de estos Términos.
          </p>
          
          <h2 className="font-bold text-red-600">7. Responsabilidad y Riesgo del Usuario</h2>
          <p>
            Usted comprende y acepta que utiliza el Servicio bajo su propio riesgo. Lumyn AI es una herramienta que genera contenido basado en sus instrucciones. <strong>La responsabilidad absoluta por el Contenido de Usuario generado y cualquier consecuencia derivada de su uso (incluyendo cualquier daño, reclamación legal o pérdida) recae exclusivamente en usted, el usuario.</strong> Lumyn AI, sus desarrolladores, empleados, directores y afiliados no tendrán ninguna responsabilidad por el contenido que usted cree o las acciones que realice con dicho contenido.
          </p>

          <h2 className="font-bold text-red-600">8. Indemnización</h2>
          <p>
            Usted acepta indemnizar, defender y mantener indemne a Lumyn AI y a su personal (incluidos directores, empleados y desarrolladores) de y contra todas y cada una de las reclamaciones, responsabilidades, daños, pérdidas, costos y gastos (incluidos los honorarios razonables de abogados) que surjan de o estén relacionados de alguna manera con:
          </p>
          <ol type="a">
            <li>Su acceso o uso del Servicio;</li>
            <li>Su Contenido de Usuario;</li>
            <li>Su incumplimiento de estos Términos.</li>
          </ol>

          <h2>9. Limitación de Responsabilidad (Descargo de Responsabilidad)</h2>
          <p>
            El Servicio se proporciona "TAL CUAL" y "SEGÚN DISPONIBILIDAD", sin garantías de ningún tipo. EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY, LUMYN AI, SUS DESARROLLADORES Y AFILIADOS RENUNCIAN A TODA RESPONSABILIDAD POR CUALQUIER DAÑO INDIRECTO, INCIDENTAL, ESPECIAL, CONSECUENTE O PUNITIVO, O CUALQUIER PÉRDIDA DE BENEFICIOS O INGRESOS, INCURRIDOS DIRECTA O INDIRECTAMENTE, O CUALQUIER PÉRDIDA DE DATOS, USO, BUENA VOLUNTAD U OTRAS PÉRDIDAS INTANGIBLES, RESULTANTES DE (i) SU USO DEL SERVICIO; (ii) CUALQUIER CONTENIDO GENERADO A TRAVÉS DEL SERVICIO; (iii) CUALQUIER CONDUCTA O CONTENIDO DE TERCEROS EN EL SERVICIO.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
'''