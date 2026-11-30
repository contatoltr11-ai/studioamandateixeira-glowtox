import { createFileRoute, Link } from "@tanstack/react-router";
import { CNPJ, ADDRESS } from "@/lib/site";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade | Studio Amanda Teixeira" },
      { name: "description", content: "Como o Studio Amanda Teixeira trata seus dados, cookies e o Pixel da Meta, conforme a LGPD." },
      { property: "og:title", content: "Política de Privacidade | Studio Amanda Teixeira" },
      { property: "og:description", content: "Uso de dados, cookies e Pixel da Meta conforme a LGPD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 text-foreground">
      <Link to="/" className="text-sm text-gold">← Voltar</Link>
      <h1 className="mt-6 text-4xl">Política de Privacidade</h1>
      <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-muted-foreground">
        <p>O Studio Amanda Teixeira (CNPJ {CNPJ}), com sede na {ADDRESS}, respeita a sua privacidade e trata dados pessoais conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
        <h2 className="pt-4 text-2xl text-foreground">Dados coletados</h2>
        <p>Esta página não possui formulários. Quando você clica no botão de WhatsApp, a conversa acontece diretamente no aplicativo, e usamos seu nome e telefone apenas para agendar e acompanhar seu atendimento.</p>
        <h2 className="pt-4 text-2xl text-foreground">Cookies e Pixel da Meta</h2>
        <p>Utilizamos cookies e o Pixel da Meta (Facebook/Instagram) para medir visitas, entender quais anúncios trazem clientes e exibir anúncios mais relevantes. O Pixel registra informações como páginas visitadas, cliques no botão de WhatsApp e a origem da visita (parâmetros de campanha). Esses dados são tratados pela Meta conforme a política de privacidade dela.</p>
        <p>Também usamos o Microsoft Clarity para entender como as visitantes navegam pela página (mapas de calor e gravações anônimas de sessão), com o objetivo de melhorar a experiência. Os dados são tratados pela Microsoft conforme a política de privacidade dela.</p>
        <p>Você pode bloquear cookies nas configurações do seu navegador e gerenciar anúncios nas configurações de privacidade da sua conta Meta.</p>
        <h2 className="pt-4 text-2xl text-foreground">Seus direitos</h2>
        <p>Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento pelo nosso WhatsApp ou Instagram.</p>
      </div>
    </main>
  );
}
