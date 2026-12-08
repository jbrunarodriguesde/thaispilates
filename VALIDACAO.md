# Validação — 06/12/2026

## Verificações concluídas

- Compilação Next.js com exportação estática das oito páginas, 404, robots e sitemap.
- ESLint sem erros e TypeScript sem erros.
- Três testes da montagem da mensagem: preservação de acentos e preferências, sanitização de quebras de linha e rejeição de telefone malformado.
- Navegação e imagens verificadas na exportação pelo script `scripts/audit-export.mjs`.
- Inspeção visual da abertura em desktop e celular, usando Chrome no ambiente de prévia.
- Layout da página inicial nas larguras de viewport de **320, 390, 768, 1024, 1440 e 1920 px**, por iframes do mesmo navegador com essas dimensões: após ajuste na seção de apresentação, nenhuma rolagem horizontal de documento. No desktop de teste a barra vertical ocupa 15 px dentro de cada iframe.
- Páginas internas inspecionadas nos extremos de celular e desktop. Navegação pelo menu móvel verificada para Contato.
- Formulário em 320 px com rolagem vertical funcional, labels e controles acessíveis.
- Fluxo: abrir, preencher nome/serviço/dia/turno, revisar texto e conferir destino `wa.me/5537991551561`. **Não foi enviada mensagem**, nem foi confirmado atendimento real.
- Revisão da mensagem recebe foco; editar preferências preserva valores e devolve o foco ao nome; fechar e reabrir descarta os campos.
- Galeria: abrir foto, avançar, fechar por Escape; FAQ: abrir resposta dos serviços confirmados.
- Movimento reduzido respeitado por CSS e verificação da preferência antes de inicializar a revelação de seções.
- Dados profissionais, depoimentos e publicações não aprovados ficam ocultos. O modo público tem validação prévia que impede o build enquanto aprovações obrigatórias faltam.

## Limites

Não foram executados Lighthouse, auditoria WCAG formal ou testes em aparelhos físicos iPhone/Android. Não se atribui pontuação Lighthouse nem certificação de conformidade. As dimensões foram testadas no Chrome por contextos de layout responsivos, e não em seis dispositivos diferentes.

A validação de conteúdo clínico, credenciais, autorizações de fotografias e política de privacidade depende do estabelecimento. As fotos atuais são referências de banco, claramente identificadas; a versão inicialmente entregue era privada e sem indexação. Em 08/12/2026, a hospedagem já estava com acesso público, mantendo o modo de revisão e o bloqueio de indexação.

## Reprodução

`npm ci && npm run lint && npm run typecheck && npm test && npm run build && node scripts/audit-export.mjs`

Para inspeção responsiva, copie temporariamente `tests/responsive-harness.html` para `public/__qa.html`, abra `/__qa.html` durante o desenvolvimento e selecione a página/largura. Remova o arquivo de `public/` antes da exportação final. O auditor falha se ele for incluído no deploy.
