# GHOSTSHIELD 2.0 — Aplicativo instalável

## O que é
Um Progressive Web App (PWA) pensado para Android e outros navegadores modernos. Pode ser instalado pela opção **Adicionar à tela inicial** quando publicado em um endereço HTTPS.

## Como testar
1. Extraia a pasta `GhostShield_2.0`.
2. Publique os arquivos em uma hospedagem estática HTTPS (por exemplo, GitHub Pages).
3. Abra o endereço no Chrome do Android.
4. No menu do Chrome, escolha **Instalar app** ou **Adicionar à tela inicial**.

Para testar no computador, sirva a pasta por um servidor local. Service Workers exigem HTTPS ou localhost.

## Arquivos
- `index.html`: interface mobile.
- `app.js`: funcionalidades e armazenamento local.
- A aba **Dicas** reúne recomendações práticas para Android, e-mail, WhatsApp, Instagram, Discord e resposta a ameaças.
- `manifest.webmanifest`: configuração instalável.
- `sw.js`: cache offline.
- `icons/icon.svg`: ícone do app.

## Privacidade e limites
- Não exige cadastro e não envia os registros a um servidor.
- Checklist e incidentes ficam no armazenamento local do navegador.
- Limpar os dados do navegador pode apagar os registros.
- O analisador de links faz apenas verificações simples no texto do endereço; não visita o link, não consulta reputação online e não garante segurança.
- Não detecta consultas de terceiros, não altera bancos de dados externos e não substitui dados reais por dados falsos.
- O gerador cria placeholders fictícios apenas para testes.

## Testes manuais
1. Abra o painel e confira os indicadores.
2. Marque um item do checklist e recarregue a página; o estado deve persistir no mesmo navegador.
3. Gere um exemplo; os campos devem estar identificados como fictícios.
4. Analise um endereço sem HTTPS e confira o aviso.
5. Registre uma ocorrência e exporte o JSON.
6. Abra a aba Dicas e confira os links oficiais.
7. Instale o PWA em HTTPS e teste a abertura offline após o primeiro carregamento.

## Observação
Este pacote contém o código-fonte do aplicativo web instalável. Não é um APK Android nativo.
