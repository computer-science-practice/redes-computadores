---
title: 'Topic 13. P2P and video'
description: Summary of topic 13 of Computer Networks for revision.
sidebar:
  label: '13. P2P and video'
  order: 13
---

## P2P

- [[escalabilidad-p2p|Scalability]]: in client-server, one copy per client (time grows in proportion); in P2P, each peer also uploads (it grows very slowly).
- [[enjambre|Swarm]]: the peers swapping a file's chunks (all the same size). BitTorrent.
- [[rastreador|Tracker]]: keeps the peer list; gives about 50 neighbours to a newcomer. It does not have the file.
- [[el-mas-raro-primero|Rarest first]]: the chunk fewest neighbours have is asked for first.
- [[reciprocidad|Tit-for-tat]]: upload to the 4 giving fastest (every 10 s) and to one at random (every 30 s).

## Video

- [[tasa-de-bits-de-video|Bit rate]]: 1 to 3 Mbit/s normal, over 10 in high definition. Size = rate × duration (and ÷ 8 for bytes).
- [[video-por-http|Video over HTTP]]: GET over TCP; a buffer of a few seconds. It grows if data arrives faster than the rate; if it empties, it freezes.
- [[dash|DASH]]: several versions in segments; a manifest; the client chooses each segment's version according to what it measures.
- [[hls|HLS]]: the same, with `.m3u8` lists; from Apple.
- [[emision-en-directo|Live]]: RTMP to the server; segments on the fly; lag of segment + buffer.

## CDN

- [[cdn|CDN]]: copies on servers close to the clients; sooner, less load on the origin, tolerates failures. Like a cache.
- [[redireccion-dns|DNS redirection]]: CNAME to the CDN's name; its authoritative server answers according to the local server asking; short TTL.
