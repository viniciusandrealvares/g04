# Conecta IFSP Guarulhos

Site do projeto de extensão **Conecta IFSP Guarulhos: Aproximação Comunitária, Captação e Atendimento de Demandas Extensionistas**, do curso de Engenharia da Computação do IFSP Campus Guarulhos.

O projeto fortalece a relação entre o campus e a comunidade: divulga a instituição, escuta a sociedade, identifica demandas e desenvolve ações extensionistas para atendê-las. O [resumo completo](docs/resumo.md) está em `docs/`.

**Endereço:** https://g04.extencom.gru.br/

## Integrantes

- Beatriz Bruno Lopes
- Daniel Marques Brás
- Daphiny Grativol Garcia
- Igor Azevedo Vidal
- Júlia Gomes Amorim de Souza
- Vinícius André dos Santos Alvares

**Demandante:** [IFSP Campus Guarulhos](https://gru.ifsp.edu.br/)

## Tecnologias

HTML, CSS e JavaScript, sem dependências nem etapa de build.

## Executar localmente

```sh
python -m http.server 8000
```

Acesse http://localhost:8000.

## Estrutura

```text
css/estilo.css   estilos
docs/resumo.md   resumo do projeto
fontes/          fontes Bricolage Grotesque e Figtree
img/             imagens e ícone
js/site.js       navegação e animações de entrada
index.html       conteúdo da página
LICENSE          licença do código
robots.txt       regras para buscadores
sitemap.xml      mapa do site
```

## Trocar a foto do grupo

Salve a nova foto em `img/foto-grupo.webp` (e uma versão menor em `img/foto-grupo-720.webp`, com 720 px de largura). Se a proporção mudar, atualize `width` e `height` da imagem em `index.html`. Os nomes ficam na lista `.nomes`, logo abaixo da foto.

## Licença

O código é distribuído sob a [licença MIT](LICENSE). Textos e imagens não estão incluídos na licença. As fontes seguem a [SIL Open Font License](fontes/OFL.txt).
