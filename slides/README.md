# Slides (Marp)

Coloque aqui os arquivos HTML exportados do Marp para publicação automática no GitHub Pages.

## Como adicionar uma apresentação

### Opção 1 — Uma subpasta por apresentação (recomendado para `index.html`)

```text
slides/
└── aula-01/
    ├── index.html
    └── imagens/        # (opcional) imagens locais referenciadas pelo slide
```

Após o `git push` para `main`, a apresentação ficará acessível em:

- `https://davisantx.github.io/cyber/slides/aula-01/index.html`
- `https://davisantx.github.io/cyber/slides/aula-01/`

### Opção 2 — Arquivo HTML direto em `slides/`

```text
slides/
└── introducao.html
```

Ficará acessível em:

- `https://davisantx.github.io/cyber/slides/introducao.html`

## Dicas

- Evite espaços e acentos nos nomes das pastas e arquivos (ex.: `aula-01`, `phishing-basico`).
- Se o slide usar imagens locais (ex.: `./imagens/diagrama.png`), inclua a pasta de imagens junto com o `index.html` dentro da pasta da apresentação.
- Todos os slides adicionados aqui aparecem automaticamente na página inicial em `https://davisantx.github.io/cyber/`.
