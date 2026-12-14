# Calculadora Web

Uma calculadora simples, responsiva e acessível, desenvolvida com HTML, CSS e JavaScript puro. O projeto começou como um repositório de prática de Git/GitHub e agora contém uma aplicação web funcional.

## Funcionalidades

- Operações de adição, subtração, multiplicação e divisão.
- Números decimais.
- Apagar o último dígito e limpar a operação.
- Histórico das operações realizadas, com opção de limpar.
- Atalhos de teclado: números, `+`, `-`, `*`, `/`, `Enter`, `Backspace` e `Esc`.
- Interface responsiva para computadores e celulares.
- Tratamento de divisão por zero.

## Tecnologias

- HTML5
- CSS3
- JavaScript (sem bibliotecas ou dependências externas)

## Como executar

Não é necessário instalar nada.

1. Clone o repositório:
   ```bash
   git clone https://github.com/nicodemosoliveira64-commits/Hello-World.git
   ```
2. Entre na pasta:
   ```bash
   cd Hello-World
   ```
3. Abra o arquivo `index.html` no navegador.

Também é possível usar a extensão Live Server do Visual Studio Code.

## Como usar

Clique nos botões da calculadora ou utilize o teclado. Pressione `AC` para limpar a operação, `⌫` para apagar o último dígito e `=` para calcular. O histórico aparece abaixo da calculadora.

## Estrutura do projeto

```text
Hello-World/
├── index.html       # Estrutura da aplicação
├── styles.css       # Estilos e responsividade
├── script.js        # Interação com a interface
├── calculator-core.js # Operações matemáticas
├── package.json     # Comando de testes
├── tests/           # Testes automatizados
│   └── calculadora.test.js
├── .github/workflows/ci.yml # Integração contínua
├── .gitignore       # Arquivos ignorados pelo Git
├── LICENSE          # Licença MIT
└── README.md        # Documentação
```

## Testes automatizados

Com Node.js 22 ou superior, execute:

```bash
npm test
```

Os testes verificam as quatro operações, a divisão por zero e a formatação de números decimais. O GitHub Actions executa os testes automaticamente em Pull Requests e em envios para `master`.

## Testes manuais

Confira no navegador:
- `2 + 3 = 5`
- `9 − 4 = 5`
- `6 × 7 = 42`
- `8 ÷ 2 = 4`
- `5 ÷ 0` deve exibir `Erro`
- Em uma tela estreita, os botões devem continuar organizados e utilizáveis.

## Contribuição

1. Crie uma branch para sua alteração: `git switch -c feature/nome-da-melhoria`.
2. Faça as alterações e teste no navegador.
3. Registre commits seguindo Conventional Commits, por exemplo: `feat: adiciona porcentagem`.
4. Envie a branch e abra um Pull Request descrevendo a mudança.

## Licença

Este projeto está sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE).
