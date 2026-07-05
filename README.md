# Instituto Pessoa - Landing Page Institucional

Landing page institucional premium, responsiva e pronta para publicação do Instituto Pessoa.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- ESLint

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois, acesse:

```text
http://localhost:3000
```

Se preferir pnpm:

```bash
pnpm install
pnpm dev
```

## Como publicar na Vercel

1. Crie um repositório com este projeto.
2. Acesse a Vercel e escolha `Add New Project`.
3. Importe o repositório.
4. Mantenha as configurações padrão:
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Publique.

## Onde alterar textos e dados

O conteúdo principal está centralizado em:

```text
data/content.ts
```

Nesse arquivo você encontra:

- itens do menu;
- contatos;
- áreas de atuação;
- projetos;
- pilares do Método Pessoa®;
- dados do workshop;
- bios das fundadoras;
- dados da pesquisa com coordenadores;
- público-alvo;
- parcerias;
- visão 2030.

## Onde substituir imagens

As imagens ficam em:

```text
public/images/
```

Principais arquivos usados:

- `fundadoras-recorte.png`: hero;
- `fundadoras-estudio.jpeg`: imagem institucional reserva;
- `renata-corpo.jpeg`: foto da Renata;
- `leise-carmelin.png`: foto da Leise;
- `turma-workshop.jpeg` e `workshop-*.jpeg`: galeria do workshop;
- `simbolo.png`: favicon e símbolo do header;
- `metodo-pessoa-referencia.png`: referência visual da seção Método Pessoa®;
- `logo-assinatura.jpeg`: imagem de Open Graph.

Ao substituir, mantenha os mesmos nomes para não precisar alterar código.

## Onde alterar links

Os links principais ficam em:

```text
data/content.ts
```

Campos importantes:

- `contact.email`
- `contact.whatsapp`
- `contact.whatsappUrl`
- `contact.instagram`
- `contact.instagramUrl`
- `contact.address`

O botão `Conheça o COORDENA` está preparado para receber futuramente a URL da landing page própria do programa. Hoje ele aponta para `#contato`.

## Formulário

O formulário está em:

```text
components/ContactForm.tsx
```

Ele já está estruturado para Formspree. Substitua:

```text
https://formspree.io/f/substitua-aqui
```

pelo endpoint real do formulário.

Campos incluídos:

- Nome
- Instituição
- E-mail
- WhatsApp
- Interesse
- Mensagem

## Estrutura preparada para expansão

```text
app/
components/
sections/
public/images/
data/
styles/
```

A pasta `sections/` está reservada para uma futura evolução em que cada bloco da página vire um componente próprio. Nesta versão, a landing está concentrada em `app/page.tsx` para facilitar revisão e publicação inicial.

## Comandos úteis

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Observações de marca

- A marca principal é `Instituto Pessoa`.
- Não foi usado símbolo de registro ao lado de Instituto Pessoa.
- `COORDENA` aparece sem registro.
- `Método Pessoa®` foi preservado com registro.
- A assinatura usada é: `A ciência acontece por pessoas.`

## Validação realizada

- Build de produção concluída com sucesso.
- Navegação por âncoras verificada.
- Links de e-mail e WhatsApp verificados.
- Campos do formulário verificados.
- Imagens carregadas na rolagem.
- Checagem mobile confirmou ausência de overflow horizontal.
