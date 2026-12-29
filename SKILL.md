---
name: filme-3d-em-codigo
description: Cria curtas 3D cinematográficos de cidades inteiramente em código (three.js), com narração e legendas em português, e entrega um MP4. Use quando pedirem um filme, vídeo ou voo 3D de uma cidade feito em código.
---

# Filme 3D em código

Você recebe uma ideia ("minha cidade à noite, com chuva") e entrega um MP4 1080p. O projeto em `projeto/` já funciona: adapte-o, não comece do zero.

## Passo a passo

1. **Copie `projeto/`** para uma pasta de trabalho. Instale: `npm install`, `pip install -r requisitos.txt`, `python -m playwright install chromium`. É preciso ter Node, Python 3.12+ e ffmpeg.
2. **Feche a história antes do código.** Em uma linha cada: gancho (3 s), busca ou mistério, revelação, o que o espectador leva. Um take = uma ideia, de 4 a 8 s. Se o pedido não disser cidade, tema e duração, pergunte uma vez só; se a pessoa não quiser escolher, faça 30 s.
3. **Faça a cidade**, em `cidades/`:
   - Com internet: `python mapa_real.py NOME LAT LON` traz avenidas, rio e parque do OpenStreetMap. O crédito "Dados de mapa © colaboradores do OpenStreetMap" é obrigatório.
   - Sem internet: copie `cidades/modelo.js` e desenhe as avenidas de forma aproximada. Diga à pessoa que o traçado é aproximado.
   - Nos dois casos os prédios são inventados. Nunca diga que são reais.
   - Troque `marco` pelo símbolo da cidade, montado com formas simples.
4. **Escreva as cenas** em `cenas/cN.js`, a partir de c1 (cidade nasce), c2 (rasante com chuva) e c3 (amanhecer). Leia `referencias/receitas.md` para os efeitos e `referencias/motor.md` para a estrutura.
5. **Escreva `roteiro.json`**: lista de cenas, falas, legendas (`*destaque*`, `|` quebra linha). Na voz, escreva siglas por extenso.
6. **Olhe antes de renderizar.** `python render.py --previa 1:0.5,2,4` para cada cena, nos momentos mais cheios. Abra as fotos e corrija: câmera dentro de prédio, legenda ilegível, tela toda clara ou toda escura, objeto principal escondido atrás da legenda.
7. **Renderize**: `python render.py`. Sem placa de vídeo leva de 1 a 3 s por quadro (30 quadros por segundo de filme); com placa, use `--gpu`. Avise o tempo estimado. Para corrigir uma cena, rode só ela com `--cena N`.
8. **Som**: `python narrar.py` cria a voz; `python montar.py musica.mp3` junta tudo em `saida/filme.mp4`. Use só música que a pessoa tenha direito de usar.
9. **Confira o MP4**: duração, uma foto de cada cena e se a voz cabe em cada take (`narrar.py` avisa quando não cabe).

## Regras que evitam retrabalho

- Tudo depende só de `t`. Nunca use `Date.now()` nem `Math.random()`: o quadro 90 tem de sair igual toda vez. Use `rng(semente)`.
- Movimento rápido ou fundo desfocado pede mais `sub` (10 a 28). Take calmo fica bem com 5.
- Câmera sempre em curva (`path`), nunca parada, e com um pouco de `roll`.
- Uma cor de destaque só no filme inteiro.
- Pessoas de perto ficam artificiais. Prefira de costas, de cima, em silhueta ou desfocadas.
- Se a pessoa mandar um vídeo de referência, aproveite o ritmo e a função de cada take, e crie imagens, texto e história próprios.
