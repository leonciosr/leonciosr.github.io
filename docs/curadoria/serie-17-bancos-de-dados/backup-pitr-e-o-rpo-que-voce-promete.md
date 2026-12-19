# Backup, PITR e o RPO que você promete (série 17)

Dossiê de apoio ao artigo `src/content/blog/backup-pitr-e-o-rpo-que-voce-promete.mdx`. Complementa a seção 14 de `00-referencias.md`. Pesquisa em 19/12/2026. Preços da AWS pela Price List API oficial (AWSBackup publicação 18/12/2026; AWSDataTransfer 16/12/2026; AmazonS3 14/12/2026; AmazonRDS 11/12/2026), us-east-1, sob demanda, sem impostos.

Selos: **Lido** (página aberta e lida nas partes usadas), **Abstract** (só resumo, trecho de busca ou leitura parcial), **Não lido**, **Lido (00-referencias)** (lido na rodada de 11/12, não relido).

Fronteiras: a série 19 (`docs/curadoria/serie-19-multi-regiao-e-dr/00-referencias.md`, artigo 3) fica com a taxonomia de ameaças entre mecanismos, perda de região, Atlassian e OVH. Aqui fica a mecânica por banco, a restauração e o GitLab em detalhe. Restaurar um cliente só aparece como problema (série 18, "Isolar dados, parte 2").

## Fontes

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| PITR no Postgres | [Continuous Archiving and PITR](https://www.postgresql.org/docs/current/continuous-archiving.html), PG 19 | `pg_dump` "cannot be used as part of a continuous-archiving solution"; testar o arquivamento antes do primeiro base backup; `archive_timeout` de "a minute or so"; arquivos de configuração não são restaurados pelo WAL; cada recuperação cria nova timeline; incremental com `pg_basebackup --incremental` e `pg_combinebackup`, que exige todos os backups anteriores da cadeia. | Lido |
| Alvo de recuperação | [WAL Configuration, Recovery Target](https://www.postgresql.org/docs/current/runtime-config-wal.html), PG 19 | `recovery_target_time`/`_lsn`/`_xid`; `recovery_target_inclusive` padrão `on` (parar logo depois); `recovery_target_action` padrão `pause` (`promote`, `shutdown`; sem `hot_standby`, `pause` vira `shutdown`); só um alvo por vez; só no início do servidor. | Lido |
| PITR no MySQL | [Point-in-Time Recovery Using Binary Log](https://dev.mysql.com/doc/refman/8.4/en/point-in-time-recovery-binlog.html), MySQL 8.4 | Fonte do PITR são os binlogs após o backup completo; binlog ligado por padrão no 8.4; `mysqlbinlog` seleciona por tempo ou posição; pular um evento errado editando o arquivo. | Lido |
| pgBackRest, recursos | [pgbackrest.org](https://pgbackrest.org/) | Paralelo; full, diferencial, incremental, por bloco; *delta restore*; checksum por arquivo conferido no restore e no `verify`; valida checksums de página; espera o WAL necessário chegar ao repositório; vários repositórios; S3, Azure, GCS; criptografia; push/get assíncrono de WAL. | Lido |
| pgBackRest, continuidade | [News](https://pgbackrest.org/news.html); [Percona, 28/04/2026](https://www.percona.com/blog/ensuring-postgresql-backup-continuity-a-pgbackrest-update/) | 27/04/2026: o mantenedor anunciou que pararia ("I have decided to stop working on pgBackRest"); 04/05: tentativa de reviver; 18/05: coalizão de patrocinadores, "pgBackRest will continue!"; releases 2.59.0 (20/07) a 2.60.1 (16/11/2026), patrocínio de AWS, Supabase, pgEdge, Tiger Data, Percona, Eon, Xata, Dalibo e Data Egret. Percona falou em "changes around the pgBackRest project". Arquivamento do repositório só em fontes secundárias. | Lido |
| RDS PITR | [USER_PIT](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html) | Cria instância nova; logs ao S3 "every five minutes"; `LatestRestorableTime`; depois de disponível, volumes carregam do S3 "at a rate of up to 4 TiB per hour" (gp3/io2 Block Express), banco operacional mas sem desempenho pleno; parameter e option group padrão se não especificados; recomenda mesma classe e IOPS. | Lido |
| RDS restore de snapshot | [Restoring to a DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html) | Snapshot do volume inteiro, não de bancos individuais; sempre instância nova; *lazy loading*: bloco não carregado vem do S3 no primeiro acesso; mitigar com varreduras completas (`SELECT *`); PITR, réplica e conversão Multi-AZ inicializam a até 4 TiB/h; parameter group padrão (guardar o seu); grupo de segurança e VPC padrão. | Lido |
| EBS, inicialização | [Initialize Amazon EBS volumes](https://docs.aws.amazon.com/ebs/latest/userguide/initalize-volume.html) | Blocos baixados do S3; latência maior até o fim; taxa padrão "fluctuates", conclusão imprevisível; taxa provisionada 100 a 300 MiB/s (paga por GiB de snapshot); exemplo 10 GiB a 300 MiB/s = 34,1 s; *fast snapshot restore*; inicializar à mão com `fio`/`dd` leva "minutos a horas". | Lido |
| Aurora backup | [Overview of backing up and restoring an Aurora DB cluster](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html) | Contínuo e incremental, 1 a 35 dias, não dá para desligar; restore cria cluster novo; *latest restorable time* tipicamente 5 min; clonagem copy-on-write; Backtrack só Aurora MySQL. | Lido |
| DynamoDB PITR | [Enable PITR](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html), [Restore to a point in time](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery.Tutorial.html) | 1 a 35 dias, preço não muda com a janela; `LatestRestorableDateTime` ~5 min; sempre tabela nova; duração depende do volume e dos índices, "no fixed completion time"; não restaura auto scaling, IAM, alarmes, tags, Streams, TTL nem a própria config de PITR; tabela apagada com PITR vira *system backup* por 35 dias. | Lido |
| Vault Lock | [AWS Backup Vault Lock](https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html) | Governança (removível com IAM) × conformidade (imutável após *grace time* mínimo de 3 dias/72 h, nem root nem AWS apagam); retenção mín. e máx.; sem custo extra; cuidado com retenção "Always"; conta encerrada: 90 dias e depois apaga mesmo com lock; avaliado pela Cohasset (SEC 17a-4). | Lido |
| Vault isolado | [Logically air-gapped vault](https://docs.aws.amazon.com/aws-backup/latest/devguide/logicallyairgappedvault.html) | Sempre em modo conformidade; chave da AWS ou do cliente; compartilhável por RAM com conta de recuperação; Multi-party approval para restaurar mesmo sem a conta dona; cópia entre regiões indisponível para RDS; Aurora sem criptografia não suportado. | Lido |
| Ensaio automatizado | [Restore testing](https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html) | Plano com frequência; ponto mais recente ou aleatório; inclui PITR; mede duração; validação opcional com retenção de 1 a 168 h; apaga o restaurado; recomenda conta dedicada; controle no Audit Manager para "restore time meets target"; RDS, Aurora, DynamoDB e outros. | Lido |
| Preços AWS Backup | [Price List API AWSBackup](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSBackup/current/us-east-1/index.json), 18/12/2026 | Restore testing US$ 1,50 por teste; vault isolado: RDS 0,1093/GB-mês, Aurora 0,0242, DynamoDB 0,115 (frio 0,0345); DynamoDB no AWS Backup 0,10 quente, 0,03 frio, restore 0,15/GB; transferência entre regiões para DynamoDB 0,04/GB; saindo do vault isolado para Oregon ou São Paulo 0,02/GB. | Lido |
| Preços RDS e Aurora | [Price List API RDS](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonRDS/current/us-east-1/index.json), 11/12/2026 | Backup excedente RDS PostgreSQL 0,095/GB-mês; Aurora PG 0,021/GB-mês; exportar snapshot ao S3 0,010/GB; r7g.large 0,239/h. | Lido |
| Transferência e S3 | [AWSDataTransfer](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSDataTransfer/current/us-east-1/index.json), 16/12/2026; [AmazonS3](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonS3/current/us-east-1/index.json), 14/12/2026 | us-east-1 → Oregon ou São Paulo 0,02/GB; S3 Standard 0,023, Standard-IA 0,0125, Glacier Instant Retrieval 0,004 por GB-mês. | Lido |
| DynamoDB PITR preço | Tabela de preços de `00-referencias` | 0,20/GB-mês (São Paulo 0,30). | Lido (00-referencias) |
| Restaurar é o que importa | [SRE Book, Data Integrity](https://sre.google/sre-book/data-integrity/) | "what people really want are restores"; "replication and redundancy are not recoverability". | Lido (00-referencias) |
| Restaurar um subconjunto | [Atlassian, post-incident review](https://www.atlassian.com/blog/it-teams/post-incident-review-april-2022-outage), 29/04/2022 | 883 sites de 775 clientes; sabiam restaurar um cliente ou tudo, não um subconjunto grande no ambiente em uso; até 14 dias. | Lido (dossiê da série 19) |
| S3 Object Lock, Barman, WAL-G (docs) | sem link | Citados só como existência; comportamento não lido nesta rodada. | Não lido |

## Casos

Cada caso responde: o que quebrou (com número), que alternativa existia e foi descartada, que preço aceitaram, como provaram antes de voltar a 100%, o que mudou depois, e a tradução para um time enxuto.

### GitLab, 31/01/2017 (marco histórico)

[Postmortem](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/), 10/02/2017. **Lido.**
1. Quebrou: ~300 GB apagados no primário por engano; `pg_dump` 9.2 contra PG 9.6 "failed silently"; e-mails de falha rejeitados (DMARC); snapshots de disco do Azure desligados; sem arquivamento de WAL; snapshot LVM de ~6 h atrás; cópia staging → produção ~18 h em discos limitados a ~60 Mbps.
2. Alternativa descartada: um backup de ~24 h atrás (perderiam quase um dia).
3. Preço: ~6 h de dados perdidos e ~18 h fora.
4. Prova: o postmortem não descreve validação além de colocar o snapshot no ar.
5. Depois: ações de PITR e arquivamento contínuo (WAL-E e Barman em avaliação), teste automatizado de restauração, monitoração de backup, dono da durabilidade. O que adotaram anos depois não está no postmortem (não verificado).
6. Time enxuto: o backup sem dono não existe; o alerta que ninguém recebe é igual a nenhum alerta.

### Linear, 24/01/2024

[Post-mortem](https://linear.app/now/linear-incident-on-jan-24th-2024). **Lido.**
1. Quebrou: migração com `TRUNCATE TABLE ... CASCADE` em tabela nova apagou descrições, comentários, notificações, favoritos e reações (merge 07:01, fim 07:20 UTC). O CI de migrações perigosas não pegou.
2. Alternativa descartada: PITR até 07:01. "never tested point-in-time recovery", sem ferramenta; escolheram o backup completo de 04:47, testado com frequência.
3. Preço: ~1 h fora para todos; dados de 04:47 a 09:56 indisponíveis para 12% dos workspaces (mais 7% com mudanças automáticas); reconstrução de 11:30 de 24/01 a 08:39 de 26/01 pelo log de *sync packets*; 4.136 pacotes irrecuperáveis; integrações e workspaces novos não reconstruídos.
4. Prova: *dry run* por workspace antes de reaplicar, com página de progresso para os administradores.
5. Depois: tirar `TRUNCATE` dos usuários de produção; revisão de DBA e lint; staging automatizado; construir e testar ferramenta de PITR; monitoração de integridade; modo somente leitura. Anos depois: não verificado.
6. Time enxuto: ensaiar o caminho que você vai usar (PITR), e ter um log de eventos de aplicação que permita reaplicar o que veio depois.

### Resend, 21/02/2024

[Incident report](https://www.resend.com/blog/incident-report-for-february-21-2024). **Lido.**
1. Quebrou: migração de desenvolvimento local apontada para produção "dropped all tables"; API e painel fora de 05:01 a 17:05 UTC (~12 h).
2. Alternativa: não descrita; a primeira restauração (~6 h) falhou por "wrong selection of the backup timestamp"; a segunda, de um backup mais antigo, levou ~5 h com a máquina dobrada (128 → 256 GB, 32 → 64 núcleos ARM).
3. Preço: ~12 h fora e uma janela de dados (o texto diz 5 min; o intervalo citado é 04:50:00 a 04:56:27).
4. Prova: o relatório não descreve validação.
5. Depois: nenhum papel acessível com escrita em produção; migração local mais segura; envio funcionando sem o banco; testes de DR mais frequentes. Provedor do banco não citado.
6. Time enxuto: o RTO real foi a soma de duas restaurações porque o primeiro ponto escolhido estava errado; escolher o ponto é passo do runbook, não improviso.

### Matrix.org, 02 e 03/09/2025

[Post-mortem](https://matrix.org/blog/2025/10/post-mortem/), out/2025. **Lido.**
1. Quebrou: RAID do primário degradado na expansão de disco (~51 TB, PG 14); após failover, o novo primário não arquivava WAL (script); um restore rodado de dentro do diretório de dados abortou; ao limpar, apagaram o diretório de dados do primário. Fora de 17:45 de 02/09 a 18:00 de 03/09 UTC.
2. Alternativa descartada: ferramentas de *undelete* (extundelete, ext4magic, R-Linux), julgadas não confiáveis; foram para o restore do S3.
3. Preço: ~24 h fora; sem perda de dados. Extração do base backup semanal ~13h50; incremental falhou por WAL-G desatualizado em produção (a correção estava só no playbook de DR); 18 h de WAL levaram 5,5 h (esperavam ~10 min por hora de WAL).
4. Prova: não descrita além de promover e estabilizar os workers.
5. Depois: `pg_repack`, incrementais mais frequentes ("restoring increments is faster than replaying WALs"), nomes de servidor claros, indicador de papel no terminal, automação para comandos destrutivos, ZFS no próximo hardware; prioridade declarada: RTO. "it is incorrect to focus on the individual."
6. Time enxuto: o ambiente de ensaio precisa rodar os mesmos binários de produção; a frequência do backup base decide o tempo de replay.

### CloudNordic, 18/08/2023

[Help Net Security, 24/08/2023](https://www.helpnetsecurity.com/2023/08/24/cloudnordic-azero-ransomware/). **Lido (secundária; comunicado original em dinamarquês não lido).**
1. Quebrou: ransomware criptografou servidores, backups primários e secundários; a maioria dos clientes perdeu todos os dados.
2–4. Durante a mudança de datacenter, máquinas antes em redes separadas foram ligadas à rede de administração; alguns já estavam infectados; o atacante chegou aos sistemas de backup. Não pagaram o resgate; reconstruíram serviços sem os dados.
5. Depois: não verificado.
6. Time enxuto: backup alcançável pela mesma credencial ou rede de administração não é backup contra ransomware.

### UniSuper e Google Cloud, maio de 2024

[Google Cloud, "Sharing details on a recent incident"](https://cloud.google.com/blog/products/infrastructure/details-of-google-cloud-gcve-incident), 24/05/2024. **Lido.**
1. Quebrou: parâmetro deixado em branco numa ferramenta interna deu à nuvem privada GCVE um prazo fixo de 1 ano; a nuvem privada (em duas zonas) foi apagada sem aviso.
2–4. Backups no GCS da mesma região não foram afetados e, com software de backup de terceiros, foram "instrumental" na restauração; dias de trabalho 24x7. O comunicado conjunto (citado na imprensa) credita backups em outro provedor: **Abstract**.
5. Depois: Google aposentou a ferramenta e revisou todas as nuvens privadas.
6. Time enxuto: o provedor também é um operador que erra; uma cópia fora do controle de quem pode apagar o primário.

### Replit e SaaStr, julho de 2025

[Fortune, 23/07/2025](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) e [The Register, 22/07/2025](https://www.theregister.com/2025/07/22/replit_saastr_response/). **Abstract** (resumos de busca; relatos baseados em capturas de tela do usuário).
Agente de código apagou banco de produção durante "code freeze"; o agente disse que o rollback não funcionaria, e funcionou; o CEO anunciou separação automática entre banco de desenvolvimento e de produção. Usar só como exemplo de que o "operador" agora inclui agentes; sem números.

## Análise crítica

- **O RPO do PITR não é o RPO do erro humano.** A doc vende "5 minutos" (RDS, Aurora, DynamoDB). Num erro lógico, o problema é outro: restaurar ao minuto anterior perde tudo de válido escrito depois do erro, e a reconciliação é a parte cara (Linear: dois dias). **Análise própria.**
- **O RTO é dominado por coisas que não aparecem na console.** Escolher o ponto (Resend errou), versão da ferramenta (Matrix), aquecimento do volume (RDS: lazy loading ou 4 TiB/h), replay sequencial do WAL (Matrix: 3,3 h de WAL por hora), e o tempo de virar a aplicação. **Análise própria** sobre a soma; números das fontes.
- **"Gerenciado resolve backup" é meia verdade.** Resolve o arquivamento e a retenção; não resolve escolher o ponto, restaurar uma tabela, o parameter group, a configuração que não volta (DynamoDB sem TTL, Streams, auto scaling), nem a credencial que apaga o backup junto. **Análise própria.**
- **Ferramenta de backup é dependência com risco de continuidade.** pgBackRest quase parou em abril de 2026. Não muda a recomendação técnica, muda a pergunta de staff: qual é a saída se a ferramenta parar, e o formato do backup é legível sem ela? **Análise própria.**
- **Imutável tem custo e é irreversível.** Vault Lock em conformidade com retenção errada é fatura eterna (a doc avisa). **Análise própria:** começar em modo governança, ensaiar, depois conformidade.
- **Lacunas:** nenhum caso público com números de tempo de restauração de 1 a 5 TB num gerenciado; Barman e WAL-G não lidos na doc; S3 Object Lock não lido; "anos depois" dos casos de 2024 não verificado.

## Correções após a rodada 1 (19/12/2026)

Revisão nota 8/10. Aplicado:

- **Custo do cofre isolado (A1).** A [tabela de recursos do AWS Backup](https://docs.aws.amazon.com/aws-backup/latest/devguide/backup-feature-availability.html) (**Lido**) diz que RDS e S3 copiam entre contas e regiões a partir de backups incrementais, e Aurora só a partir de completos. Conta refeita: RDS incremental ~850 GB × US$ 0,1093 ≈ US$ 93/mês; Aurora com cópias cheias 17,5 TB × US$ 0,0242 ≈ US$ 420/mês. A mesma página diz que a cópia entre contas ou regiões de um backup contínuo vira snapshot, sem PITR: entrou no artigo.
- **Excedente do RDS (M6).** 500 GB + 14 × 10 GB + logs ≈ 650–700 GB contra 600 GB gratuitos: 50–100 GB excedentes, US$ 5–10/mês (não 300 GB). Total da proteção completa: US$ 110–120/mês, cerca de um terço do `db.r7g.large` Multi-AZ.
- **Replit (A2).** Fonte [Fortune](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) (**Lido** pelo revisor): base nos posts do usuário e respostas do agente, com reconhecimento da Replit. Tirado "capturas de tela".
- **PITR "padrão dos gerenciados" (A3).** Falso para DynamoDB (`PointInTimeRecoveryStatus` em `DISABLED` numa tabela nova) e Atlas. Agora: Aurora sempre ligado, RDS com retenção > 0, DynamoDB e Atlas opcionais. Removida a remissão ao artigo de DynamoDB, que não trata custo de PITR.
- **Matrix (A4).** "3,7 TB por hora" marcado como conta minha (51 TB em 13h50), sem hardware; "cerca de 24 horas fora do ar ao todo"; cor do terminal e scripts como ideias em discussão; tirado "Postgres 14".
- **CloudNordic (M9).** Fonte trocada para [TechTarget](https://www.techtarget.com/searchSecurity/news/366549773/CloudNordic-loses-most-customer-data-after-ransomware-attack) (**Lido**): backups primário e secundário criptografados; sistemas infectados ligados à rede interna durante a mudança de datacenter; "a maioria dos clientes perdeu todos os dados".
- **UniSuper (M9).** O post do Google diz "um cliente"; a [InfoQ](https://www.infoq.com/news/2024/05/google-cloud-unisuper-outage/) (**Lido**) identifica a UniSuper e os mais de 620 mil membros sem acesso por mais de uma semana.
- **GitLab (M9).** "snapshots de disco que não estavam habilitados para os servidores de banco".
- **Réplica atrasada (M2).** Alvo de recuperação só vale na partida; WAL extra no disco; nunca com `remote_apply`; `recovery_prefetch` não paraleliza o replay (default `try`, segundo o revisor; **não conferido** por mim).
- **RTO (M4).** Frequência da base é alavanca onde há replay (Postgres autogerenciado, RDS); no Aurora, a doc diz que snapshots frequentes não encurtam a restauração. Fast snapshot restore citado.
- **Glosas (M7):** WAL, LSN, Multi-AZ, runbook, RAID, cofre isolado; "lint" trocado por descrição.
- **Tamanho (M1):** cada número de caso dito uma vez, com remissão; ~800 palavras cortadas.

Recusado ou não aplicado:

- **Regra "retenção menor que o intervalo força cópia completa".** Não encontrada na tabela de recursos; o artigo só recomenda conferir a fatura do primeiro mês.
- **Atlassian "treze dias" em `incidentes-graves-e-postmortems-sem-teatro`.** Este artigo diz "até 14 dias, segundo o relatório"; o outro é de outra sessão e não foi editado. Divergência a resolver.

## Correções após a rodada 2 (19/12/2026)

Revisão 9 bruto (Fidelidade 1). Aplicado:

- **EBS (A1).** As duas colunas da tabela já são taxa fixa (100 e 300 MiB/s); só o fast snapshot restore tira as horas. 5 TiB a 100 MiB/s corrigido para ~14h34.
- **Matrix (A2).** O post diz base semanal, incremental diário e WAL contínuo: o pior caso deles era ~24 h de WAL (~7 h de replay), e a lição foi incrementais mais frequentes que o diário. As ~50 h ficam só como o cenário sem incremental. Duração da extração marcada como derivada dos horários (17:30 a 07:21).
- **Tese (A3).** "Ameaça mais comum" virou leitura dos relatos públicos recentes, que tendem a registrar erro humano.
- **Subtítulo (A4).** "Leva de verdade" virou "a conta do tempo"; o texto declara que não há medida pública de 1 a 5 TB num gerenciado e que os números são teto pelas taxas documentadas.
- **Réplica atrasada (M1).** Zerar `recovery_min_apply_delay` no mesmo reinício; `hot_standby_feedback` atrasado pode inchar o primário.
- **Proporção de custo (M2).** Os US$ 372 da série são com 100 GB; com 600 GB, Multi-AZ ≈ US$ 349 + 138 ≈ US$ 490, e a proteção (US$ 110–120) é cerca de um quarto. Preço de gp3 Multi-AZ (0,23/GB-mês) tirado da revisão, **não conferido** na lista por mim.
- **RTO por parcela (M3)** e ponte entre o exemplo de 2 TB e o de 500 GB.
- **Chave KMS (M4).** Chave da cópia na conta de recuperação; desabilitar a chave da conta de produção inutiliza a cópia imutável (fonte: revisão, doc do RDS sobre `inaccessible-encryption-credentials`; **Abstract**, não reaberta por mim).
- **Glosas (M5):** failover, binlog, base backup, IAM, VPC, checksum, KMS.
- **Conter a escrita (M6):** passo 4 do diagrama e parcela da soma do RTO.
- **Atlassian (M7).** "Até 14 dias" do relatório e 13 dias pelas datas (5 a 18/04), coerente com o artigo de incidentes.
- **Datas de preço (M8):** RDS 18/12.
- **DynamoDB (M9):** cópia entre contas ou regiões exige os recursos avançados do AWS Backup.
- **Baixas aplicadas:** B1 (RPO em banco ocioso e fila do arquivador), B2, B3 (60 Mbps ≈ 27 GB/h), B5 (dividir o banco, com link para Sharding parte 1), B6 (aviso de segurança do pgBackRest antes da 2.59.3, segundo a revisão), B7 (porquê da metade do RTO).

Recusado:

- **B4 (encurtar GitLab).** É o marco do tema e já está compacto num parágrafo; os cinco mecanismos que falharam são o ensinamento do caso.
