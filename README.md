# Você pede, a IA faz

Um joguinho que começou sem graça de propósito: um quadrado que pula. A cada rodada, o público vota e o pedido vencedor entra no jogo. A IA escreve, uma pessoa confere.

## Participar

- **Jogar:** https://renanlocatizfernandes.github.io/voce-pede-a-ia-faz/
- **Pedir:** [abra um pedido](https://github.com/renanlocatizfernandes/voce-pede-a-ia-faz/issues/new?template=pedido.yml) com uma mudança só.
- **Votar:** reaja com 👍 no pedido de que você gostou.

Leia as [regras](REGRAS.md) antes. São curtas.

## Rodar no seu computador

```bash
npm run abrir   # depois abra http://localhost:8123
npm test
```

Sem biblioteca e sem etapa de montagem.

| Arquivo | O que é |
|---|---|
| `motor.js` | As regras do jogo |
| `jogo.js` | Desenho, toque e teclado |
| `votos.js` | O placar dos pedidos |
| `historia.json` | O que mudou em cada rodada |

Nos testes, um robô joga 50 partidas para provar que o jogo continua possível.

Feito por [Renan Locatiz Fernandes](https://github.com/renanlocatizfernandes), com ajuda de IA.

Licença [MIT](LICENSE): pode usar, copiar e mudar.

**In English:** a tiny game that changes every round. People vote, AI writes the winning change, a human reviews it.
