# Hiury Samuel Brandão — Landing/Portfolio

Landing page premium em Next.js para posicionamento pessoal em marketing, IA, automação, dados, vendas e sistemas SaaS.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- shadcn/ui style components
- Lucide React

## Rodar localmente

```bash
npm install
npm run dev
```

Depois acesse:

```text
http://localhost:3000
```

## Variáveis de ambiente

Crie um arquivo `.env.local` com base em `.env.example`.

```bash
NEXT_PUBLIC_CAL_BOOKING_URL=
CAL_EMBED_URL=
CAL_API_KEY=
NEXT_PUBLIC_WHATSAPP_URL=
```

- `NEXT_PUBLIC_CAL_BOOKING_URL`: link público de agendamento usado nos botões.
- `CAL_EMBED_URL`: URL completa do embed do Cal.com, renderizada na seção final de agendamento.
- `CAL_API_KEY`: chave server-side reservada para integrações futuras. Não é exposta no front-end.
- `NEXT_PUBLIC_WHATSAPP_URL`: link opcional para o botão "Falar comigo".

## Imagens

Coloque os assets reais em `public/images`:

```text
public/images/hiury-portrait.png
public/images/growthos-showcase.png
public/images/ehs-showcase.png
public/images/salonpilot-showcase.png
```

Enquanto os arquivos reais não existem, a landing usa fallbacks visuais para preservar a direção de arte e o layout.

## Estrutura principal

```text
src/app/page.tsx
src/app/layout.tsx
src/components/sections/header.tsx
src/components/sections/hero-section.tsx
src/components/sections/about-section.tsx
src/components/sections/expertise-section.tsx
src/components/sections/projects-section.tsx
src/components/sections/experience-section.tsx
src/components/sections/automation-section.tsx
src/components/sections/contact-section.tsx
src/components/CalBookingSection.tsx
src/components/sections/footer.tsx
```
