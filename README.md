# Custevia

Plataforma demonstrativa de governança de dados, privacidade e continuidade empresarial da LMX Soluções Digitais.

## Arquitetura

- Interface responsiva em HTML, CSS e JavaScript, publicada pelo ChatGPT Sites para homologação. A pasta `dist` também pode ser publicada como site estático no Netlify.
- API Cloudflare Worker `custevia-api`, com banco D1 `custevia-production` na conta Cloudflare autorizada.
- Dados fictícios compartilhados somente para leitura e alterações isoladas por espaço de demonstração e organização. Cada novo login cria um espaço próprio. A troca de perfil pode manter esse espaço.
- Cadastro e edição de empresas e planos pelo administrador da plataforma, com isolamento por espaço.
- Agendamento opcional de backups diários ou semanais. O Worker verifica uma tarefa vencida por hora.
- Backups demonstrativos criptografados com AES-GCM, verificação SHA-256 e restauração em memória isolada ou seletiva. O registro de descarte bloqueia a recuperação de documentos eliminados.
- A chave BACKUP_KEY é um segredo do Worker. Não inclua segredos no repositório.
- A configuração de exemplo prepara D1 e documenta a possibilidade de R2. A versão atual armazena o conteúdo demonstrativo no D1.

## Acesso

Selecione o perfil e a organização na tela de acesso. O login e a senha são preenchidos automaticamente ao selecionar o perfil. A senha pública da demonstração é `Custevia@2026`. O portal de titulares utiliza o convite mostrado no menu do perfil e gera um protocolo com código de acompanhamento.

## Desenvolvimento local

Requer Node.js 24.

```sh
npm run build
npm test
npm run check
npm run dev
```

A prévia local usa SQLite em memória para emular D1 e abre em http://127.0.0.1:4173. Os dados locais são descartados ao encerrar. O gerador cria os lotes SQL de demonstração em `worker/seed-batches`.

## Operação

O esquema está em `worker/schema.sql`. A configuração de exemplo do Worker está em `worker/wrangler.example.jsonc`. A publicação do frontend requer atualizar a URL da API em `dist/app-v9.js` e permitir a origem correspondente no CORS do Worker. A API deve receber os bindings DB e BACKUP_KEY.

O cron do Worker usa a expressão `0 * * * *`. Os agendamentos ficam desativados até serem habilitados no painel de Recuperação.

Os testes cobrem autenticação demonstrativa, isolamento, permissões, portal, criação e recuperação de cópias, descarte e operações em lote. Os registros não representam pessoas reais. O login público por perfil e senha compartilhada é exclusivo da demonstração. Para produção com dados reais, implementar identidade individual, autenticação forte, gestão de segredos e revisão independente de segurança e privacidade. Os indicadores não certificam conformidade jurídica.

Desenvolvido por LMX Soluções Digitais/Segundo Almeida.

## Interface

A marca é aplicada em PNG transparente. Os cartões usam 24 fotografias editoriais otimizadas em WebP com proporção fixa. A entrada renderiza os perfis localmente, com tempo máximo para requisições e cache de leitura por sessão. Execute `npm run build` após alterar os arquivos de interface.

## Publicação Netlify

Use `npm run build` e publique a pasta `dist`. Os cabeçalhos em `dist/_headers` aplicam CSP com hashes de integridade e `strict-dynamic` aos scripts estáticos. Os hashes são recalculados durante o build.

O Worker deve receber o binding D1 `DB` e o segredo `BACKUP_KEY` de 32 bytes em hexadecimal. A origem permitida é https://custevia.netlify.app. As tarefas agendadas usam o cron horário. A conta de destino contém o banco `custevia-production`.

Os dados iniciais são carregados uma vez com os lotes gerados por `npm run seed`. Os lotes são idempotentes. Não execute a carga em cada publicação.
