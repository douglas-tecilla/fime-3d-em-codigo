# Como o motor funciona

Cada cena é um arquivo que devolve um objeto:

```js
export default async (E, cid) => ({
  n: 1, dur: 5.6,            // número (liga às falas do roteiro) e segundos
  scene, sub: 6,             // THREE.Scene; amostras por quadro (número ou função de t)
  post: t => ({ ex: 1.3 }),  // acabamento
  update(t) { return { p, t: alvo, fov: 58, roll: 0, near: 1 } },  // move tudo e devolve a câmera
  hud: t => ({ nome, sub, num, dir }),   // textos dos cantos
  draw(c, t) {}              // desenho 2D livre por cima, em 1920x1080
})
```

**Acabamento (`post`)**: `ex` exposição, `bl` brilho em volta das luzes, `sh` obturador (0.5 normal), `vg` vinheta, `gr` grão, `fade` + `wh:[r,g,b]` fusão para uma cor, `heat` visão térmica 0–1, `sat` tira a cor 0–1, `gli` falha digital 0–1.

**Câmera**: acrescente `lens` (raio da lente, ex. .012) para desfocar o fundo; o foco fica no alvo. Use `focus` para outra distância.

**Estado global (`G`)**, compartilhado por todos os materiais:
- `uTop`, `uHor`, `uGlow`, `uSun`, `uSunC`, `uCloud`: céu. `uFog.x`: neblina. `uKey`, `uKeyC`, `uAmb`: luz geral. `uFlash`: raio.
- `uSc3 = (x, raio, z)`: fora do raio, a cidade vira desenho técnico. Raio −1 desliga.
- `uGr = (x, raio, z)`: os prédios crescem do chão conforme o raio aumenta. −1 desliga.
- `uBk = (x, raio, z)`: apagão que se espalha a partir do ponto. −1 desliga.
- `uLP[i]`, `uLC[i]`: até 8 lâmpadas, posição e cor.

**Peças**: `box`, `cyl`, `sph`, `rod` criam formas coloridas (o último número é o quanto a peça brilha); `merge([...])` junta tudo em uma malha; `prop(brilho)` é o material. `water()` faz água com reflexo (a cena precisa de `mirrorY` e `hide:[agua]`). `rain()` faz chuva. `street()` é uma rua com faixa, guarda-chuvas e pedestres.
