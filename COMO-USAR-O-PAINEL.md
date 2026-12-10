# Como usar o painel do site da EFTO

**Site:** https://escolatiroolimpico.pt
**Endereço do painel:** https://escolatiroolimpico.pt/admin/

O painel muda os textos e as fotos do site sem mexer em código. Quando carrega em **Guardar**,
o painel grava a alteração no GitHub e o site atualiza-se sozinho em **1 a 3 minutos**.

---

## 1. Criar o token do GitHub (faz-se uma vez)

O token é uma "chave" que deixa o painel gravar no site. Trate-o como uma palavra-passe.

1. Entre no GitHub com a conta **escolatiroolimpico**.
2. Abra https://github.com/settings/personal-access-tokens/new
3. Preencha:
   - **Token name:** `Painel EFTO`
   - **Expiration:** escolha uma data (por exemplo 1 ano). Quando acabar, cria outro igual.
   - **Repository access:** *Only select repositories* → escolha **test**
   - **Permissions → Repository permissions → Contents:** *Read and write*
     (a linha *Metadata: Read-only* aparece sozinha; não mexa no resto)
4. Carregue em **Generate token** e **copie** o código que aparece (começa por `github_pat_`).
   Só é mostrado uma vez. Se o perder, crie outro.

## 2. Entrar no painel

1. Abra https://escolatiroolimpico.pt/admin/
2. Carregue em **Iniciar sessão com token de acesso**.
3. Cole o token e confirme.

O navegador guarda o token; nas próximas vezes entra logo.
Num computador que não é seu, saia no fim: ícone da conta, em cima à direita → **Terminar sessão**.

## 3. Adicionar uma notícia

1. No menu da esquerda: **Conteúdo do site** → **Notícias**.
2. Em **Notícias**, carregue em **Adicionar notícia** (a nova aparece em cima).
3. Preencha:
   - **Título**, **Data**, **Categoria**
   - **Imagem de capa**: carregue a foto. É convertida para WebP e reduzida sozinha.
   - **Descrição da imagem de capa**: o que se vê na foto, numa frase.
   - **Resumo**: 1 ou 2 frases para o cartão da notícia.
   - **Texto**: o artigo. O 1.º parágrafo fica em destaque.
     Para subtítulos use "Heading 2"; para citações use "Quote".
   - **Galeria de fotos** (opcional): **Adicionar foto** para cada foto.
4. Carregue em **Guardar**, em cima à direita.
5. Espere 1 a 3 minutos e abra a página Notícias do site. A notícia mais recente aparece em destaque.

## 4. Adicionar uma prova com transmissão em direto

1. **Conteúdo do site** → **Provas / Calendário** → **Adicionar prova**.
2. Preencha **Nome da prova**, **Data**, **Hora de início** e **Hora de fim** (escreva assim: `09:30`),
   **Local** e **Disciplina**.
3. Em **Link da transmissão em direto**, cole o link completo (por exemplo, o do direto no YouTube,
   a começar por `https://`). No site aparece o botão **Ver em direto**.
4. Depois da prova, volte a abrir a prova e em **Resultados (PDF ou Excel)** carregue o ficheiro.
   Aparece o botão **Resultados**.
5. **Guardar**.

Na página **Eventos**, as provas de hoje e futuras aparecem em cima. Quando a data passa,
mudam sozinhas para "Provas anteriores". Se não houver provas futuras, aparece outra vez a caixa
"De momento não há eventos agendados".

## 5. Equipa, Preçário e Parcerias

Funcionam da mesma maneira: abra a secção, mude o que quiser, carregue em **Guardar**.
- Para **mudar a ordem**, arraste os itens pela pega (⋮⋮) à esquerda.
- Para **apagar** um item, use o menu (⋯) desse item → **Remover**, e depois **Guardar**.
- No **Preçário**, escreva o preço como deve aparecer: `75 €`, `7,50 €` ou `Grátis`.

## 6. Publicar e ver a alteração

- Cada **Guardar** já é a publicação. Não há outro botão.
- O site demora **1 a 3 minutos** a atualizar.
- Se não vir a mudança, faça "atualizar" no navegador (no computador: **Ctrl + F5**).
- Errou? Volte ao painel, corrija e guarde outra vez. Todas as versões ficam guardadas no GitHub
  e é possível voltar atrás.

---

## O domínio escolatiroolimpico.pt (ligado a 10/12/2026)

- O site está no GitHub Pages, no repositório `escolatiroolimpico/test`, com o domínio **escolatiroolimpico.pt**
  (ficheiro `CNAME`). O endereço antigo escolatiroolimpico.github.io/test passa sozinho para o novo.
- **DNS na Amen:** `escolatiroolimpico.pt` aponta para os 4 endereços do GitHub
  (185.199.108.153, .109.153, .110.153, .111.153) e `www` para `escolatiroolimpico.github.io`.
  Os registos do **email** (MX, SPF, DMARC, autodiscover, mail, smtp, webmail…) **não foram mexidos — não os apague.**
- O domínio está **verificado** no GitHub (registo TXT `_github-pages-challenge-escolatiroolimpico`).
  Não apague esse registo: impede que outra pessoa use o domínio no GitHub.
- **Token:** o navegador guarda o token por endereço. No endereço novo do painel tem de o colar outra vez (uma vez só).
- **Formulário de contactos (Web3Forms):** os pedidos chegam ao email da escola através do Web3Forms
  (web3forms.com), sem ativação. A chave está em `js/site.js` (WEB3FORMS_CHAVE). Para mudar o email de destino
  ou ver os pedidos, entre em web3forms.com com o email da escola.
