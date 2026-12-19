# Dossiê: Confiança zero entre serviços: identidade, segredos e cadeia de suprimentos

Série 22, artigo 4 (S+). Slug: `confianca-zero-entre-servicos`. Pesquisa feita em 19/12/2026. Parte do mapa em `00-referencias.md` (seção 4) e acrescenta os casos de 2025 e 2026 que o mapa ainda não tinha.

## Pergunta e tese

**Pergunta:** como tirar da arquitetura as três confianças implícitas (na rede interna, na chave de longa duração e no pacote que chega pelo pipeline) sem parar a operação nem comprar uma plataforma que o time não sustenta?

**Tese:** confiança zero não é um produto nem uma malha de serviços; é trocar cada segredo de longa vida por uma identidade que a plataforma atesta e que expira sozinha, e tratar o pipeline de build como a máquina mais privilegiada da empresa. Os ataques de 2024 a 2026 procuraram sempre a mesma coisa: credencial longa no lugar errado. Credencial curta reduz a janela; não protege de quem já roda código dentro do job que tem o poder (TanStack, maio de 2026). Por isso a fronteira real é "quem pode executar código onde o poder mora", e a verificação precisa acontecer na hora de usar o artefato, não só na hora de assinar.

## Fontes

| Tema | Fonte | O que sustenta | Selo |
|---|---|---|---|
| SPIFFE | [SPIFFE Overview](https://spiffe.io/docs/latest/spiffe-about/overview/) | SVID como documento de identidade curto, entregue e girado pela Workload API; atestação de nó e de carga de trabalho. | Lido |
| SPIRE, prazos padrão | [SPIRE Server Configuration Reference](https://spiffe.io/docs/latest/deploying/spire_server/) (e doc do repositório v1.9.5) | `default_x509_svid_ttl` = 1h, `default_jwt_svid_ttl` = 5 min, `ca_ttl` = 24h. | Abstract (busca com trecho da doc; não abri a página inteira) |
| Caso Uber 1 (2023) | [Our Journey Adopting SPIFFE/SPIRE at Scale](https://www.uber.com/blog/our-journey-adopting-spiffe-spire), 9/11/2023 | 4.500 serviços, centenas de milhares de hosts, quatro nuvens; identidade de provedor descartada; agente em imagem de SO; cache LRU deu ~2,5x mais cargas por grupo de hosts e -40% de CPU; mitigação automática primeiro em modo de pré-visualização. | Lido |
| Caso Uber 2 (2026) | [Scaling Workload Authentication at Uber](https://www.uber.com/blog/scaling-workload-authentication), 15/12/2026 | Saída das bibliotecas de autenticação (Go e Java) para malha Envoy em L4; 40 milhões de certificados por dia; mais de 2 bilhões de conexões autenticadas; atraso de propagação de identidade p99 de mais de 30 s para 600 ms; teste de carga até 1 milhão de registros; validação de combinações de versão servidor/agente; rollback testado. | Lido |
| Malha sem sidecar | [Istio: ambient mode reaches GA in 1.24](https://istio.io/blog/2024/ambient-reaches-ga/) (nov. 2024) | ztunnel, waypoints e APIs marcados como estáveis. | Abstract |
| Identidade da nuvem | [EKS: service accounts, IRSA e Pod Identity](https://docs.aws.amazon.com/eks/latest/userguide/service-accounts.html) | Pod Identity (re:Invent 2023) dispensa provedor OIDC por cluster; IRSA bate no limite de 100 provedores OIDC por conta; AWS recomenda Pod Identity quando possível. | Abstract |
| OIDC no CI | [GitHub Docs: OpenID Connect](https://docs.github.com/en/actions/concepts/security/openid-connect) | Sem segredo de nuvem duplicado no GitHub; token de acesso curto, válido para um job; a nuvem confere `sub` e outras claims contra condições da confiança. | Lido |
| Rotação | [AWS Secrets Manager: rotation strategies](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotation-strategy.html) | Usuário único (janela curta em que o banco pode negar; conexões abertas não caem) vs usuários alternados (dois usuários válidos após a rotação; exige superusuário; atraso de propagação em fazendas de servidores). | Lido |
| Preço Secrets Manager | [Secrets Manager pricing](https://aws.amazon.com/secrets-manager/pricing/), lido em 19/12/2026 | US$ 0,40 por segredo/mês; US$ 0,05 por 10 mil chamadas. | Lido |
| Banco sem senha | [RDS IAM database authentication](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html) | Token de 15 min; sessão aberta não é afetada; CloudTrail não registra `generate-db-auth-token`; 300 a 1.000 MiB extras de memória; token de ~1 KB pode ser truncado por driver. | Lido |
| Preço CA privada | [AWS Private CA pricing](https://aws.amazon.com/private-ca/pricing/), lido em 19/12/2026 | Modo geral US$ 400/mês + US$ 0,75 por certificado (até mil); modo de certificado curto US$ 50/mês + US$ 0,058 por certificado. | Lido |
| SLSA | [SLSA v1.2](https://slsa.dev/spec/) e [Build track basics](https://slsa.dev/spec/v1.2/build-track-basics) | Versão 1.2 com trilhas Build e Source; L1 proveniência existe, L2 plataforma hospedada assina, L3 build isolado e segredo de assinatura fora dos passos do usuário. | Lido |
| Atestações no GitHub | [GitHub: artifact attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations) e guia de nível 3 com workflows reutilizáveis | Atestação sozinha = SLSA Build L2; L3 com workflow reutilizável e verificação fixando `--signer-workflow`; repositório privado exige Enterprise Cloud. | Abstract |
| Sigstore | [Fulcio overview](https://docs.sigstore.dev/fulcio/overview/) e [security model](https://docs.sigstore.dev/security) | Certificado de 10 minutos ligado a identidade OIDC; registro no Rekor prova que a assinatura aconteceu dentro da validade. | Abstract |
| xz-utils | [Andres Freund, oss-security, 29/3/2024](https://www.openwall.com/lists/oss-security/2024/03/29/4) e [Russ Cox, timeline](https://research.swtch.com/xz-timeline) | Login SSH de 0,299 s para 0,807 s; parte da porta dos fundos só nos tarballs 5.6.0 e 5.6.1, não no git; primeiro patch de "Jia Tan" em 29/10/2021, primeira release dele em 18/3/2023. | Lido |
| tj-actions | [Wiz, CVE-2025-30066](https://www.wiz.io/blog/github-action-tj-actions-changed-files-supply-chain-attack-cve-2025-30066) | Tags repontadas; memória do runner despejada no log; chaves AWS, PATs e tokens npm válidos vistos em logs públicos; `ghs_` expiram em até 24h ou no fim do job; ligação com `reviewdog/action-setup` "pode ter contribuído". | Lido |
| Política de SHA | [GitHub changelog, 15/8/2025](https://github.blog/changelog/2025-08-15-github-actions-policy-now-supports-blocking-and-sha-pinning-actions/) | Política de ações permitidas passa a exigir SHA e a bloquear ações. | Abstract |
| s1ngularity / Nx | [Nx postmortem](https://nx.dev/blog/s1ngularity-postmortem) e [Wiz, aftermath](https://www.wiz.io/blog/s1ngularitys-aftermath) | 26/8/2025; `pull_request_target` com título não tratado; permissão de leitura e escrita no token do Actions; `workflow_dispatch` no publish; 4 horas no ar; detecção pela falta de proveniência; Nx migrou para Trusted Publisher, aprovação manual com 2FA. Wiz: mais de 1.700 usuários com segredos públicos, mais de 2.000 segredos verificados, mais de 6.700 repositórios privados tornados públicos; IA exfiltrou em menos de um quarto dos casos. | Lido |
| Shai-Hulud 1 | [GitHub, plano para npm, 22/9/2025](https://github.blog/security/supply-chain-security/our-plan-for-a-more-secure-npm-supply-chain/) | Notificação em 14/9/2025; mais de 500 pacotes removidos; plano: tokens granulares de 7 dias, fim dos tokens clássicos, 2FA FIDO. | Lido |
| Shai-Hulud 2.0 | [Datadog Security Labs](https://securitylabs.datadoghq.com/articles/shai-hulud-2.0-npm-worm/) | 24/11/2025; 796 pacotes, 1.092 versões, mais de 20 milhões de downloads semanais; `preinstall`; Bun; TruffleHog; credenciais do serviço de metadados da instância; runner auto-hospedado como canal de comando; apaga o diretório home se não achar token. | Lido |
| npm pós-ataques | [GitHub changelog, 9/12/2025](https://github.blog/changelog/2025-12-09-npm-classic-tokens-revoked-session-based-auth-and-cli-token-management-now-available/) e changelog de 10/2025 | Tokens clássicos revogados de vez; tokens granulares com escrita: padrão 7 dias, máximo 90. | Abstract |
| Atraso de versão | [npm config: `min-release-age`](https://docs.npmjs.com/cli/v11/using-npm/config), [pnpm 11.0](https://pnpm.io/blog/releases/11.0), [pnpm 10.16](https://pnpm.io/blog/releases/10.16) | npm: em dias, padrão nulo. pnpm 10.16 (set. 2025) cria `minimumReleaseAge`; pnpm 11 liga 1 dia por padrão; pnpm 10 já não roda scripts de dependência por padrão. | Lido (npm) / Abstract (pnpm) |
| TanStack / Mini Shai-Hulud | [GHSA-g7cv-rxg3-hmpx](https://github.com/TanStack/router/security/advisories/GHSA-g7cv-rxg3-hmpx) | 11/5/2026, 19:20 a 19:26 UTC; 84 versões em 42 pacotes; `pull_request_target` + envenenamento de cache entre fork e base + extração do token OIDC da memória do runner; publicação autenticada pelo vínculo legítimo de Trusted Publisher. | Lido |
| Axios e LiteLLM | [Zscaler, março de 2026](https://www.zscaler.com/blogs/security-research/supply-chain-attacks-surge-march-2026) | Axios: tomada da conta npm do mantenedor, publicação manual fora do CI, dependência escondida com `postinstall`. LiteLLM: 1.82.7 e 1.82.8, cerca de 3 horas no PyPI, `.pth` que roda na partida do Python. | Lido (fornecedor; usar com atribuição) |
| BeyondProd | Google, whitepaper (2019) | Identidade de serviço desacoplada da rede; marco histórico. | Abstract |

## Caso de engineering blog: Uber (protocolo das 6 perguntas)

1. **Limite que quebrou:** 4.500 serviços em centenas de milhares de hosts e quatro nuvens (2023); IP e sub-rede não identificam carga efêmera em infraestrutura compartilhada. Depois (2026), o limite foi de adoção: milhares de engenheiros mudando código para integrar bibliotecas em Go e Java, versões divergindo, sistemas de código aberto sem como integrar.
2. **Alternativas descartadas:** identidade do provedor de nuvem (não atravessa nuvens nem data center próprio); registrar todas as identidades em todo host (um host comprometido entregaria todas); plano de controle de identidade com muitas dependências (dependência circular com DNS). Em 2026, a própria abordagem por biblioteca foi descartada em favor da malha.
3. **Preço novo aceito:** identidade virou infraestrutura crítica; agente em imagem dourada com janela de rollout coordenada; limites de CPU e memória no agente; cache com despejo; leitura em réplicas; atraso de propagação de identidade na partida do pod (p99 acima de 30 s antes do SVID Manager).
4. **Como provaram:** sonda que busca um SVID a cada 10 s; mitigação automática em modo de pré-visualização antes de ligar; em 2026, matriz de versões servidor/agente, teste de carga até 1 milhão de registros, rollout incremental com rollback testado, cargas sintéticas contínuas.
5. **O que mudou anos depois:** a autenticação saiu do código da aplicação para a malha (Envoy L4 com nftables/eBPF), mantendo SPIRE como fonte de identidade; 40 milhões de certificados por dia.
6. **Tradução para time enxuto:** com uma nuvem só e dezenas de serviços, a identidade do provedor (Pod Identity, papéis de tarefa, Workload Identity) é exatamente a opção que a Uber descartou por motivo que você não tem. SPIFFE/SPIRE entra quando houver mais de uma nuvem ou data center próprio, ou exigência de mTLS entre todas as cargas com identidade portátil.

## Análise crítica

- **Fornecedores dominam a cobertura de ataques.** Wiz, Datadog, Zscaler, Socket e Snyk vendem detecção; os números deles variam entre si (Shai-Hulud 2.0: 700 a 800 pacotes, 25 a 30 mil repositórios). O artigo usa uma fonte por número, atribuída, e prefere os postmortems dos próprios mantenedores (Nx, TanStack) e os changelogs do GitHub.
- **"Confiança zero" virou rótulo de produto.** O artigo evita a palavra como solução e a trata como três perguntas verificáveis (quem é, o que carrega, de onde veio).
- **Proveniência não é inocência.** TanStack mostra assinatura e OIDC legítimos sobre conteúdo malicioso. É a correção mais importante ao discurso comum de "use trusted publishing e pronto".
- **Atraso de versão (cooldown) é a alavanca mais barata, e o argumento é análise própria:** Nx ficou 4 h no ar e LiteLLM cerca de 3 h; um atraso de 1 a 3 dias teria evitado a instalação nesses dois casos. Axios, Shai-Hulud e TanStack não têm janela publicada nas fontes lidas, por isso ficaram fora da conta. Custo: correção de segurança também atrasa; exige exceção explícita.
- **xz-utils é o caso que nenhum controle de consumidor comum teria barrado.** O artigo diz isso com franqueza: foi achado por medição de latência. Serve para calibrar expectativa, não para vender ferramenta.
- **Origem do tj-actions:** fontes conflitam (PAT de bot vazado via `reviewdog`, segundo uma linha; ambiente de mantenedor, segundo outra). O artigo cita só o que a Wiz afirma (PAT de bot; reviewdog "pode ter contribuído").

## O que fica fora

- Autenticação de parceiro externo (API key, webhook com HMAC): Série 11.
- Permissão do agente de código na máquina do desenvolvedor, trifeta letal, arquivo de contexto como cadeia de suprimento: `contexto-e-codigo-executavel` (Série 7), só linkado.
- Token do usuário atravessando serviços (Phantom Token, Token Exchange): artigos 1 e 3 desta série, linkados.
- Autorização entre serviços (quem pode chamar qual rota): artigo 2, linkado.
- Varredura de vulnerabilidade conhecida (SCA, CVE): não é o tema; o artigo trata de pacote malicioso, não de pacote vulnerável.
- SBOM: citado só de passagem; inventário sem verificação não contém nada.

## Não verificado

- Prazo padrão dos certificados do Istio (não confirmado; o artigo não cita número).
- Pós-ataque do TanStack: resolvido na revisão (postmortem dos mantenedores lido).
- Origem exata do token do bot no tj-actions.
- Data de graduação de SPIFFE/SPIRE na CNCF (o artigo diz só "projetos graduados").

## Correções após a revisão crítica (19/12/2026)

Fontes novas lidas: [postmortem da TanStack](https://tanstack.com/blog/npm-supply-chain-compromise-postmortem) (Lido), [IAM for agents no EKS](https://docs.aws.amazon.com/eks/latest/userguide/pod-identity-workload-identity.html) (Lido), [tokens npm só para staging, 18/9/2026](https://github.blog/changelog/2026-09-18-stage-only-npm-tokens-for-safer-automation/) (Lido), changelogs npm de [29/9/2025](https://github.blog/changelog/2025-09-29-strengthening-npm-security-important-changes-to-authentication-and-token-management/) e [5/11/2025](https://github.blog/changelog/2025-11-05-npm-security-update-classic-token-creation-disabled-and-granular-token-changes/) (Lido), anúncio do modelo de releases do Linkerd 2.15 (Abstract).

- **TanStack pelo postmortem:** cache plantado por `bundle-size.yml` (`pull_request_target`), restaurado pelo `release.yml` num push para main; binários leram a memória do Runner.Worker, extraíram o token OIDC e publicaram direto no npm; o passo de publicação foi pulado porque os testes falharam. Detecção externa ~26 min depois (StepSecurity); remoção do último pacote ~4h35 depois, atrasada pela regra do npm contra despublicar pacote com dependentes. Lição citada pela equipe: OIDC sem revisão por publicação. Remediação: `bundle-size.yml` reestruturado, ações por SHA, cache purgado. A janela de 4h35 entrou no argumento do atraso de versão (agora três casos: Nx, LiteLLM, TanStack).
- **"Todos os ataques foram atrás de credencial" → "a maioria":** xz-utils (porta dos fundos no SSH) e Axios (trojan de acesso remoto) queriam controle da máquina.
- **Identidade do provedor:** acrescentado o IAM for agents do EKS (prévia): SPIFFE ID gerenciado entregue pelo agente do Pod Identity como SigV4 decorado, X.509-SVID (12 h por padrão) ou JWT-SVID (1 h); sem Istio ambient, sem federação direta com outra nuvem, sem papel em outra conta; X.509 via Private CA cobrada, e reinício do agente pode reemitir; atestação vale na emissão (quem obtém o token da conta de serviço obtém a identidade). Sem custo extra na prévia. Data de anúncio não encontrada na documentação; só a AMI do Auto Mode de 18/11/2026. Tabela, caso Uber e "Do tamanho do seu problema" ajustados.
- **Vocabulário interno removido:** "protocolo das seis perguntas", "um para cada lente" e os seis rótulos em negrito do caso Uber (o caso virou prosa).
- **npm:** padrão de 7 dias atribuído ao changelog de 29/9/2025; teto de 90 dias para tokens existentes, ao de 5/11/2025; tokens só para staging (18/9/2026) citados como o mecanismo da aprovação humana.
- **`min-release-age`:** a documentação oficial confirma a opção (em dias, padrão nulo), mas não a versão em que entrou; o texto diz "npm 11" sem número de versão (fontes secundárias apontam 11.10.0).
- **Linkerd:** desde a 2.15 (2024) o projeto não publica versões estáveis de código aberto; as estáveis saem da edição comercial da Buoyant. Ressalva na tabela; "modo permissivo" agora atribuído só ao Istio.
- **Uber:** 600 ms é o tempo em Kubernetes com o SVID Manager (não p99); o p99 abaixo de 1 s é o de todas as plataformas; os 40% de CPU a menos são do servidor SPIRE; "cerca de 40 milhões" de certificados (o gráfico do post diz 46,5 milhões); matriz de versões e rollback testado confirmados no post.
- **Precisões menores:** Istio ambient "reduziu muito" a objeção de memória (não "tirou de cena"); atestações do GitHub em repositório privado descritas como dependentes do plano, sem afirmar Enterprise Cloud; Fulcio, Rekor e runner explicados na primeira ocorrência; "a regra que eu sigo" e "a ordem que eu uso" viraram "defenderia" e "recomendo".
- **Recusas:** nenhuma.
