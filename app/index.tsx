import { useState } from 'react';
import { Linking, Platform } from 'react-native';
import {
  AlertTriangle,
  Battery,
  Bell,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Map,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  XStack,
  YStack,
  ScrollView,
  Card,
  Button,
  H1,
  H2,
  H3,
  Paragraph,
  SizableText,
  Badge,
  Separator,
} from '@blinkdotnew/mobile-ui';

const steps = [
  {
    number: '01',
    title: 'Prepara tu Nova Y90',
    icon: <Smartphone size={22} />,
    body: 'Actualiza HarmonyOS/EMUI desde Ajustes > Sistema y actualizaciones. Haz una copia de seguridad y deja al menos 3 GB libres. Este método no necesita desbloquear el bootloader ni root.',
  },
  {
    number: '02',
    title: 'Instala un contenedor confiable',
    icon: <ShieldCheck size={22} />,
    body: 'Busca GBox en AppGallery. Si no aparece en tu región, usa GSpace desde AppGallery o su web oficial. Evita APK modificados, “packs GMS” y enlaces de Telegram: pueden incluir publicidad agresiva o malware.',
  },
  {
    number: '03',
    title: 'Activa Google dentro del contenedor',
    icon: <Play size={22} />,
    body: 'Abre el contenedor, concede solo los permisos necesarios y ejecuta su asistente de Google Services. En la Play Store virtual, inicia sesión con tu cuenta de Google y deja que el entorno termine sus actualizaciones.',
  },
  {
    number: '04',
    title: 'Instala tus aplicaciones',
    icon: <Sparkles size={22} />,
    body: 'Instala YouTube, Gmail, Maps y las demás apps desde la Play Store que vive dentro de GBox/GSpace. No mezcles paquetes de Google descargados de sitios aleatorios con los del contenedor.',
  },
  {
    number: '05',
    title: 'Corrige batería y notificaciones',
    icon: <Bell size={22} />,
    body: 'En Ajustes > Batería > Inicio de aplicaciones, permite el inicio manual y automático del contenedor. Bloquéalo en aplicaciones recientes y permite notificaciones. Las notificaciones push pueden llegar con retraso porque Huawei no tiene GMS nativo.',
  },
];

const troubleshooting = [
  ['No llega una notificación', 'Abre la app dentro del contenedor una vez, permite sus notificaciones, quita la optimización de batería y mantén GBox/GSpace bloqueado en recientes. Algunas apps dependen de FCM y no serán instantáneas.'],
  ['Maps muestra ubicación incorrecta', 'Activa Ubicación para el contenedor y para Maps, concede “precisa” y comprueba que el modo de ubicación esté en alta precisión. En algunos modelos el GPS en segundo plano sigue siendo limitado.'],
  ['Una app dice “Google Play Services no compatible”', 'Actualiza el contenedor y Google Play Services desde su Play Store virtual. Si exige certificación Play Integrity, DRM o SafetyNet, la virtualización puede no ser suficiente: prueba la versión web o una alternativa.'],
  ['GBox se cierra o consume mucha batería', 'Actualiza desde AppGallery, reinicia el teléfono, limpia solo la caché y revisa el espacio libre. No borres datos si aún necesitas recuperar la sesión. Desactiva la ejecución automática de apps que no uses.'],
  ['No puedo iniciar sesión', 'Usa fecha y hora automáticas, una red estable y la versión oficial del contenedor. No introduzcas tu contraseña en ventanas que no sean el inicio de sesión de Google. Si Google bloquea el intento, espera y vuelve a probar desde la Play Store virtual.'],
];

function openExternal(url: string) {
  if (Platform.OS !== 'web') {
    Linking.openURL(url);
  } else if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

function StepCard({ step, index }: { step: typeof steps[number]; index: number }) {
  return (
    <Card bordered backgroundColor="$color3" borderColor="$color5" padding="$4" animation="quick">
      <XStack gap="$3" alignItems="flex-start">
        <YStack backgroundColor="$orange9" borderRadius="$3" width={42} height={42} alignItems="center" justifyContent="center">
          <SizableText color="white" fontWeight="800" size="$3">{step.number}</SizableText>
        </YStack>
        <YStack flex={1} gap="$2">
          <XStack alignItems="center" gap="$2">
            <YStack>{step.icon}</YStack>
            <H3 size="$5">{step.title}</H3>
          </XStack>
          <Paragraph color="$color10" lineHeight={22}>{step.body}</Paragraph>
        </YStack>
      </XStack>
    </Card>
  );
}

export default function Home() {
  const [method, setMethod] = useState<'gbox' | 'gspace'>('gbox');
  const [openIssue, setOpenIssue] = useState<number | null>(null);

  return (
    <YStack flex={1} backgroundColor="$color2">
      <ScrollView contentContainerStyle={{ paddingBottom: 48 }}>
        <YStack width="100%" maxWidth={760} alignSelf="center" paddingHorizontal="$4" paddingTop="$5" gap="$5">
          <XStack justifyContent="space-between" alignItems="center">
            <XStack alignItems="center" gap="$2">
              <YStack backgroundColor="$orange9" borderRadius="$3" padding="$2">
                <ShieldCheck size={20} color="white" />
              </YStack>
              <SizableText size="$4" fontWeight="800" color="$color12">NOVA / GMS</SizableText>
            </XStack>
            <Badge variant="warning">Sin root</Badge>
          </XStack>

          <YStack backgroundColor="$color3" borderRadius="$5" borderColor="$color5" borderWidth={1} padding="$5" gap="$4">
            <XStack alignSelf="flex-start"><Badge variant="warning">GUÍA ACTUALIZADA · 2026</Badge></XStack>
            <YStack gap="$2">
              <H1 size="$9" lineHeight={46}>Google Play en tu Huawei Nova Y90</H1>
              <Paragraph size="$5" color="$color10" lineHeight={25}>
                La ruta más práctica para usar Play Store, Gmail, YouTube, Maps y apps que dependen de Google sin modificar el sistema.
              </Paragraph>
            </YStack>
            <XStack gap="$2" flexWrap="wrap">
              <XStack alignItems="center" gap="$2"><CheckCircle2 size={17} color="$green10" /><SizableText color="$color10">Sin desbloquear</SizableText></XStack>
              <XStack alignItems="center" gap="$2"><CheckCircle2 size={17} color="$green10" /><SizableText color="$color10">Reversible</SizableText></XStack>
              <XStack alignItems="center" gap="$2"><CheckCircle2 size={17} color="$green10" /><SizableText color="$color10">Paso a paso</SizableText></XStack>
            </XStack>
          </YStack>

          <Card backgroundColor="$orange4" borderColor="$orange7" bordered padding="$4">
            <XStack gap="$3" alignItems="flex-start">
              <AlertTriangle size={22} color="$orange10" />
              <YStack flex={1} gap="$2">
                <H3 size="$5">Antes de empezar: expectativas reales</H3>
                <Paragraph color="$color11" lineHeight={21}>
                  Un contenedor virtual no convierte el Nova Y90 en un teléfono certificado por Google. La compatibilidad depende de cada app; pagos, banca, Android Auto, DRM y notificaciones críticas pueden fallar o llegar tarde.
                </Paragraph>
              </YStack>
            </XStack>
          </Card>

          <YStack gap="$3">
            <XStack justifyContent="space-between" alignItems="flex-end">
              <YStack gap="$1">
                <SizableText size="$2" color="$orange10" fontWeight="800" letterSpacing={1}>MÉTODO RECOMENDADO</SizableText>
                <H2 size="$7">Contenedor + Google integrado</H2>
              </YStack>
              <Badge variant="success">Más sencillo</Badge>
            </XStack>
            <XStack gap="$2">
              <Button flex={1} height={52} theme={method === 'gbox' ? 'active' : undefined} onPress={() => setMethod('gbox')}>
                GBox
              </Button>
              <Button flex={1} height={52} theme={method === 'gspace' ? 'active' : undefined} chromeless={method !== 'gspace'} onPress={() => setMethod('gspace')}>
                GSpace
              </Button>
            </XStack>
            <Card bordered backgroundColor="$color3" borderColor="$color5" padding="$4">
              <XStack gap="$3" alignItems="flex-start">
                <YStack backgroundColor="$green9" borderRadius="$3" padding="$2"><CheckCircle2 size={20} color="white" /></YStack>
                <YStack flex={1} gap="$2">
                  <H3 size="$5">{method === 'gbox' ? 'Por qué elegir GBox' : 'Cuándo usar GSpace'}</H3>
                  <Paragraph color="$color10" lineHeight={21}>
                    {method === 'gbox'
                      ? 'Suele ser la primera opción en Huawei porque se distribuye mediante AppGallery en muchas regiones, integra Play Store y permite crear accesos directos a tus apps.'
                      : 'Es una alternativa si GBox no aparece o no funciona bien en tu región. Tiene un enfoque similar, pero puede mostrar más anuncios y consumir más recursos según la versión.'}
                  </Paragraph>
                  <Button size="$3" alignSelf="flex-start" icon={<ExternalLink size={16} />} onPress={() => openExternal(method === 'gbox' ? 'https://appgallery.huawei.com/#/search/GBox' : 'https://appgallery.huawei.com/#/search/GSpace')}>
                    Buscar en AppGallery
                  </Button>
                </YStack>
              </XStack>
            </Card>
          </YStack>

          <YStack gap="$3">
            <H2 size="$7">Instalación completa</H2>
            <Paragraph color="$color10">Sigue el orden para evitar sesiones duplicadas y errores de certificados.</Paragraph>
            {steps.map((step, index) => <StepCard key={step.number} step={step} index={index} />)}
          </YStack>

          <Card bordered backgroundColor="$color3" borderColor="$color5" padding="$4">
            <XStack gap="$3" alignItems="flex-start">
              <Battery size={24} color="$orange10" />
              <YStack flex={1} gap="$2">
                <H3 size="$5">Ajustes imprescindibles en Huawei</H3>
                <Paragraph color="$color10" lineHeight={22}>
                  Ajustes → Aplicaciones → GBox/GSpace → Batería: selecciona “Sin restricciones” si está disponible. En Inicio de aplicaciones, activa la gestión manual y permite inicio automático, inicio secundario y ejecución en segundo plano. Repite para Gmail, Maps y la app de mensajería que necesite avisos.
                </Paragraph>
              </YStack>
            </XStack>
          </Card>

          <YStack gap="$3">
            <XStack alignItems="center" gap="$2"><AlertTriangle size={22} color="$orange10" /><H2 size="$7">Solución de problemas</H2></XStack>
            {troubleshooting.map(([title, body], index) => {
              const isOpen = openIssue === index;
              return (
                <Card key={title} bordered backgroundColor="$color3" borderColor="$color5" padding="$4" onPress={() => setOpenIssue(isOpen ? null : index)} pressStyle={{ opacity: 0.82, scale: 0.99 }}>
                  <XStack alignItems="center" gap="$3">
                    <YStack flex={1}><H3 size="$4">{title}</H3></YStack>
                    <ChevronDown size={20} color="$color10" style={{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }} />
                  </XStack>
                  {isOpen && <Paragraph color="$color10" lineHeight={21} marginTop="$3">{body}</Paragraph>}
                </Card>
              );
            })}
          </YStack>

          <YStack gap="$3">
            <H2 size="$7">Comparación rápida</H2>
            <Card bordered backgroundColor="$color3" borderColor="$color5" padding="$4" gap="$3">
              <XStack justifyContent="space-between"><SizableText fontWeight="800" flex={1}>Contenedor virtual</SizableText><SizableText color="$green10" width={150}>Recomendado</SizableText></XStack>
              <Separator />
              <XStack justifyContent="space-between"><SizableText flex={1}>Instalación</SizableText><SizableText color="$color10" width={150}>Fácil, sin root</SizableText></XStack>
              <XStack justifyContent="space-between"><SizableText flex={1}>Compatibilidad</SizableText><SizableText color="$color10" width={150}>Media-alta</SizableText></XStack>
              <XStack justifyContent="space-between"><SizableText flex={1}>Batería</SizableText><SizableText color="$color10" width={150}>Más consumo</SizableText></XStack>
              <Separator />
              <XStack justifyContent="space-between"><SizableText fontWeight="800" flex={1}>MicroG nativo</SizableText><SizableText color="$color10" width={150}>Más técnico</SizableText></XStack>
              <XStack justifyContent="space-between"><SizableText flex={1}>Ventaja</SizableText><SizableText color="$color10" width={150}>Menos duplicación</SizableText></XStack>
              <XStack justifyContent="space-between"><SizableText flex={1}>Riesgo</SizableText><SizableText color="$color10" width={150}>Apps incompatibles</SizableText></XStack>
              <XStack justifyContent="space-between"><SizableText fontWeight="800" flex={1}>VMOS / VM completa</SizableText><SizableText color="$red10" width={150}>No recomendada</SizableText></XStack>
              <XStack justifyContent="space-between"><SizableText flex={1}>Motivo</SizableText><SizableText color="$color10" width={150}>Pesada e inestable</SizableText></XStack>
            </Card>
          </YStack>

          <Card backgroundColor="$orange9" borderRadius="$5" padding="$5" gap="$3">
            <H2 size="$7" color="white">Recomendación final</H2>
            <Paragraph color="white" lineHeight={22}>
              Empieza con GBox desde AppGallery. Es la opción con mejor equilibrio entre facilidad, reversibilidad y acceso a Play Store en el Nova Y90. Usa GSpace como plan B. No recomiendo VMOS/Virtual Android para el uso diario: consume demasiada RAM y batería, y suele empeorar las notificaciones.
            </Paragraph>
            <XStack gap="$2" alignItems="center"><Map size={18} color="white" /><SizableText color="white" fontWeight="700">Para Maps y YouTube funcionará mejor que para banca, pagos o Android Auto.</SizableText></XStack>
          </Card>

          <YStack alignItems="center" gap="$2" paddingVertical="$3">
            <SizableText size="$2" color="$color9" textAlign="center">Seguridad: descarga solo desde AppGallery o la web oficial del proveedor.</SizableText>
            <SizableText size="$2" color="$color9" textAlign="center">Las funciones de Google pueden cambiar con actualizaciones de Huawei, Android o del contenedor.</SizableText>
          </YStack>
        </YStack>
      </ScrollView>
    </YStack>
  );
}
