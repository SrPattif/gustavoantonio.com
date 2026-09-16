# gustavoantonio.com

Portfólio pessoal de Gustavo Antonio Antunes Rodrigues, desenvolvido com HTML, CSS e JavaScript, sem etapa de build.

## Executar localmente

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Acesse http://127.0.0.1:4173.

## Conteúdo

- `index.html`: apresentação, resumos dos projetos, experiência, formação e contato.
- `style.css`: identidade visual, layouts responsivos e movimento reduzido.
- `script.js`: navegação, progresso de leitura e galerias acessíveis com dialogs nativos.
- `projects.js`: descrições completas e caminhos das imagens dos quatro projetos.
- `assets/Desenvolvedor Backend - Gustavo Rodrigues.pdf`: currículo original do autor.

As informações profissionais foram atualizadas a partir do PDF do LinkedIn fornecido em setembro de 2026. Os resultados dos projetos foram preservados do portfólio original. As fontes são carregadas pelo Google Fonts, com fallback local para sans-serif.

## Publicação

O workflow existente em `.github/workflows/deploy.yml` publica os arquivos estáticos no Google Cloud Storage após push para `main` ou `develop`.

## Verificação manual

Confira o menu mobile, os links internos, a abertura dos quatro projetos, a navegação entre imagens, o zoom e o fechamento com Escape. Os dialogs devem manter o foco dentro da janela e devolvê-lo ao botão de origem ao fechar. Verifique também a preferência de movimento reduzido do sistema e o link do currículo.
