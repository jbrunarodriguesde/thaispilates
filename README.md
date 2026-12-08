# Thaís Pereira | Fisioterapia e Pilates

Site institucional em português, desenvolvido com Next.js App Router, React, TypeScript, Tailwind CSS e Lucide. Exportação estática, oito páginas e página 404. Sem banco de dados, autenticação própria, analytics, cookies de marketing ou coleta de dados de saúde.

- [Abrir o deploy no Sites](https://thais-pereira-pilates.woodsy-lemon-5535.chatgpt.site)
- [Repositório no GitHub](https://github.com/jbrunarodriguesde/thaispilates)

O deploy está acessível publicamente em modo de revisão, com fotos ilustrativas identificadas e sem indexação. A aprovação dos conteúdos continua pendente. O código está preparado para importação na Vercel; o endereço acima é hospedado pelo Sites. Alterações neste repositório não atualizam automaticamente esse deploy.

## Instalação e desenvolvimento

Requisitos: Node.js 22 ou superior e npm. Execute `npm ci`, `npm run dev` e abra o endereço indicado pelo Next.js. `npm run build` produz o site em `out/`. `npm run lint`, `npm run typecheck` e `npm test` executam as verificações. Não use `next start` para servir a exportação estática; use uma hospedagem estática de `out/`. O script `start` é um alias do servidor de desenvolvimento; use somente para desenvolvimento local.

## Estrutura

- `app/`: páginas, layouts, metadados, sitemap, robots e 404.
- `components/layout/`: cabeçalho, navegação e rodapé.
- `components/sections/`: seções editoriais e páginas dos serviços.
- `components/ui/`: agendamento, fotos, galeria ampliada, FAQ, marca e animação.
- `config/business.json`: dados comerciais, confirmações, campos profissionais e conteúdos autorizados.
- `config/site.ts`: configuração de ambiente e referências de imagem da prévia.
- `data/content.ts`: textos, serviços, objetivos, públicos e perguntas frequentes.
- `lib/`: mensagem de WhatsApp, loader de imagens e SEO.
- `public/images/`, `public/fonts/`: imagens WebP responsivas e fontes locais.
- `styles/globals.css`: identidade visual, Tailwind e regras responsivas.
- `scripts/check-release.mjs`: validação de conteúdo antes de versão pública.
- `tests/`: verificações da montagem e do destino das mensagens.

## Personalização e informações confirmadas

Edite `config/business.json`. Telefone **(37) 99155-1561** e serviços **Fisioterapia, Pilates, Ventosaterapia e Podologia** confirmados por Bruna em 06/12/2026 nesta conversa. A confirmação é da usuária; a profissional ainda deve validar conteúdo clínico e identificação.

Campos vazios não aparecem como credenciais. Não preencha formação, registro, certificados, experiência, endereço ou horários por inferência. Edite a redação em `data/content.ts` e nas seções/páginas correspondentes. A marca tipográfica e o símbolo são uma proposta visual a aprovar, não uma reprodução do logotipo oficial.

## Fotografias reais e autorização

A prévia utiliza fotografias de banco do Pexels com identificação de imagem ilustrativa. Nenhuma delas é apresentada como a profissional, como paciente ou como imagem real do estabelecimento. Consulte `ASSETS.md` para autoria, origem e licença.

Cadastre fotos reais autorizadas em `heroImage`, `professional.portrait` e `gallery`, no formato:

```json
{"src":"/images/estudio.webp","alt":"Descrição factual da imagem","title":"Ambiente de atendimento","authorized":true}
```

Para cada arquivo, gere variantes `estudio-480.webp`, `estudio-800.webp`, `estudio-1200.webp` e `estudio-1600.webp`, preservando a proporção. `lib/image-loader.ts` seleciona a variante pelo tamanho solicitado pelo Next/Image. Cadastre apenas imagens cuja autorização tenha sido documentada pelo estabelecimento, incluindo pessoas identificáveis. Não salve documentos pessoais de autorização no repositório público.

O modo público remove todas as imagens ilustrativas de referência. Para adicionar fotos reais dos serviços, preencha `serviceImages.fisioterapia`, `serviceImages.pilates`, `serviceImages.ventosaterapia` e `serviceImages.podologia` no mesmo formato de imagem autorizada. As seções e páginas consomem esses registros automaticamente. O gate de publicação exige imagens reais de abertura, retrato e galeria, mas não dispensa revisão visual de todo o site.

## Serviços e conteúdo clínico

Fisioterapia e Pilates possuem páginas individuais. Ventosaterapia e Podologia possuem apresentação e áreas de detalhes em `/servicos/`, com contato contextual. Crie páginas independentes para elas somente após obter detalhes e redação revisados pela profissional. O botão “Saiba mais” chega à área específica do serviço; ali o accordion expõe as informações disponíveis.

Não há alegações de cura, resultados garantidos, credenciais inventadas ou avaliações fictícias. Os possíveis públicos não são tratados como indicações automáticas.

## WhatsApp e agendamento

`phone` recebe somente números com DDI e DDD, por exemplo `5537991551561`. `phoneDisplay` é a apresentação legível. O formulário valida nome, permite escolher serviço/dia/turno e apresenta a mensagem para revisão. “Abrir WhatsApp” abre `wa.me` em nova aba; a mensagem só é enviada após a ação do visitante dentro do WhatsApp. O atendimento depende de confirmação do estabelecimento.

Os dados não são gravados neste aplicativo. Eles permanecem apenas na memória da página enquanto o modal está aberto; ao fechar, o conteúdo é descartado. Ao abrir o WhatsApp, o texto aparece no URL externo e pode ficar no histórico. A política descreve esse fluxo. Nunca adicione campos de diagnóstico, exames ou prontuário ao formulário.

## Instagram, depoimentos e formação

`instagramPosts`: até seis objetos `{image, alt, url, authorized:true}`. A imagem deve ser autorizada, ter variantes responsivas e apontar para a publicação oficial no Instagram. Sem integração não autorizada ou scraping. Enquanto a lista está vazia, há somente o link para o perfil.

`testimonials`: `{name, text, authorized:true, approved:true}`. Sem itens aprovados, toda a seção fica oculta. `professional.certifications`: `{title, url, authorized:true}`. Cursos são uma lista de textos verificados. Os arquivos de certificados públicos precisam de autorização e revisão de dados pessoais.

## Localização, privacidade e SEO

O local exibido é Antunes, Igaratinga — Minas Gerais. Nenhum mapa aproximado é apresentado como endereço exato. Preencha `address` e `addressConfirmed:true`, e então `mapUrl` com o link validado. Por privacidade, o mapa abre mediante clique e não carrega um iframe externo automaticamente. Preencha `hours` somente após confirmação.

A política de privacidade descreve o funcionamento real e ainda precisa da identificação do responsável, canal de privacidade e revisão do estabelecimento. Não há rastreadores; não se exibe um aviso de consentimento fictício. Se analytics ou publicidade forem adicionados, implemente consentimento antes de carregar ferramentas não essenciais.

O modo de revisão é o padrão: `NEXT_PUBLIC_RELEASE` diferente de `true` aplica `noindex,nofollow`, `robots.txt` bloqueado, sitemap vazio e omite dados estruturados comerciais. Em versão aprovada, cada página terá canonical e metadados, sitemap e Schema.org Organization com somente os campos confirmados. O tipo Organization é intencional: não afirma qualificações ou uma clínica com dados ainda incompletos. Verifique se um tipo mais específico é adequado quando a identificação profissional estiver validada.

## Publicação pública na Vercel

1. Substitua fotos, revise conteúdo e preencha as confirmações no arquivo de configuração.
2. Defina `NEXT_PUBLIC_SITE_URL` com o domínio final HTTPS; execute `npm run check:release`.
3. Defina `NEXT_PUBLIC_RELEASE=true` e rode lint, typecheck, testes e build. O build público interrompe se aprovações obrigatórias estiverem ausentes.
4. Importe o repositório na Vercel, selecione Next.js e configure as variáveis. A saída estática é `out/` e `trailingSlash:true` preserva URLs diretas por diretórios.
5. Confirme domínio, links, imagens, fluxo de WhatsApp e política. Se usar Search Console, adicione a propriedade do domínio pelo painel e envie `/sitemap.xml`; nunca publique credenciais de integração no front-end.

Para a prévia no Sites, `.openai/hosting.json` identifica o projeto e aponta para `out/`. O controle de acesso da hospedagem é independente de `NEXT_PUBLIC_RELEASE`; essa variável controla a aprovação dos conteúdos e a indexação. Preserve as configurações de acesso existentes sem autorização para alterá-las.

## Acessibilidade e desempenho

Diálogos nativos, rótulos, botão para pular ao conteúdo, foco visível, navegação por teclado, accordion nativo, imagens sem distorção e respeito a `prefers-reduced-motion`. Animações discretas usam CSS e IntersectionObserver; GSAP não foi necessário. Fontes e imagens locais evitam chamadas de rastreamento e fontes externas. Os testes efetivamente realizados e seus limites estão em `VALIDACAO.md`. Não há garantia de nota Lighthouse sem medição.

## Pendências para publicação pública

- Fotos reais autorizadas do estúdio, profissional, equipamentos e serviços.
- Nome profissional completo, formação e registro; cursos/certificados somente verificados.
- Revisão dos textos de saúde, identidade e política de privacidade pela profissional.
- Identificação e canal de privacidade do responsável pelo estabelecimento.
- Endereço completo, localização de mapa e horários, caso sejam divulgados.
- Logotipo oficial ou aprovação desta proposta tipográfica.
- Domínio final e créditos de desenvolvimento, se desejados.
- Publicações e depoimentos: opcionais, somente reais e aprovados.
