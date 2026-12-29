# Filme 3D em código

Faça um curta 3D da **sua** cidade sem câmera e sem programa de edição: você descreve, a IA programa, você dirige.

Aqui tem uma skill para o Claude, um projeto three.js que já funciona e um prompt pronto.

## Jeito fácil: com o Claude

1. Baixe este pacote e adicione como skill no Claude, se o seu plano permitir. Se não, anexe a pasta `projeto/` na conversa.
2. Abra o [PROMPT.md](PROMPT.md), troque o que está entre colchetes e cole.
3. Olhe as fotos de cada take, peça mudanças e mande renderizar.

## Jeito manual: no seu computador

Precisa de Node, Python 3.12+ e ffmpeg.

```bash
cd projeto
npm install
pip install -r requisitos.txt
python -m playwright install chromium

python render.py --previa 1:2.4     # uma foto da cena 1
python render.py                    # renderiza as 3 cenas (use --gpu se tiver placa de vídeo)
python narrar.py                    # voz em português
python montar.py                    # saida/filme.mp4
```

Trocar de cidade: `python mapa_real.py santos -23.9608 -46.3336` e depois `"cidade": "santos"` em `roteiro.json`.

## O que tem dentro

| Pasta | Para quê |
|---|---|
| `SKILL.md` | instruções que a IA segue |
| `PROMPT.md` | prompt pronto e exemplos de como dirigir |
| `projeto/` | motor, 3 cenas, 2 cidades e ferramentas |
| `exemplo-completo/` | código dos 9 takes do vídeo, para estudar |
| `referencias/` | receitas de cada efeito |

## Bom saber

- Os prédios são gerados por regras, não são cópias dos reais.
- Se usar `mapa_real.py`, credite: "Dados de mapa © colaboradores do OpenStreetMap".
- A voz é sintética (modelo aberto Kokoro). Você pode gravar a sua em `saida/voz.wav`.
