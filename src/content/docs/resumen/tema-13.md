---
title: 'Tema 13. P2P y vídeo'
description: Resumen del tema 13 de Redes de Computadores para repasar.
sidebar:
  label: '13. P2P y vídeo'
  order: 13
---

## P2P

- [[escalabilidad-p2p|Escalabilidad]]: en cliente-servidor, una copia por cliente (el tiempo crece en proporción); en P2P, cada par también sube (crece muy despacio).
- [[enjambre|Enjambre]]: los pares que intercambian los trozos (del mismo tamaño) de un archivo. BitTorrent.
- [[rastreador|Rastreador]]: lleva la lista de pares; da unos 50 vecinos al que llega. No tiene el archivo.
- [[el-mas-raro-primero|El más raro primero]]: se pide antes el trozo que menos vecinos tienen.
- [[reciprocidad|Reciprocidad]]: se sube a los 4 que más rápido dan (cada 10 s) y a uno al azar (cada 30 s).

## Vídeo

- [[tasa-de-bits-de-video|Tasa de bits]]: 1 a 3 Mbit/s normal, más de 10 en alta definición. Tamaño = tasa × duración (y ÷ 8 para bytes).
- [[video-por-http|Vídeo por HTTP]]: GET sobre TCP; búfer de unos segundos. Crece si llega más deprisa que la tasa; si se vacía, se para.
- [[dash|DASH]]: varias versiones en segmentos; un manifiesto; el cliente elige la versión de cada segmento según lo que mide.
- [[hls|HLS]]: lo mismo, con listas `.m3u8`; de Apple.
- [[emision-en-directo|Directo]]: RTMP hasta el servidor; segmentos sobre la marcha; retraso de segmento + búfer.

## CDN

- [[cdn|CDN]]: copias en servidores cercanos a los clientes; antes, menos carga en el origen, tolera fallos. Como una caché.
- [[redireccion-dns|Redirección por DNS]]: CNAME al nombre de la CDN; su autoritativo contesta según el servidor local que pregunta; TTL corto.
