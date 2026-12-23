---
title: Recursos
description: "Recursos externos de Redes de Computadores: libros abiertos, documentación y herramientas para ver paquetes, hacer peticiones HTTP, consultar DNS y probar cifrados."
sidebar:
  order: 0
tableOfContents: false
---

Libros, documentación y herramientas de fuera de esta web que sirven para la asignatura. Todos son
gratuitos. Junto a cada uno se indica el idioma y los temas en los que más ayuda.

## Libros abiertos

- **[Computer Networks: A Systems Approach, Larry Peterson y Bruce Davie](https://book.systemsapproach.org/)**
  · inglés. La versión abierta (Creative Commons BY 4.0) de uno de los libros de las referencias. Cubre
  casi toda la asignatura; sirve sobre todo para ampliar la red y el transporte. Temas 5 a 8.
- **[High Performance Browser Networking, Ilya Grigorik](https://hpbn.co/)** · inglés. Libro que se lee
  gratis en la web, sobre por qué tarda lo que tarda una página: latencia, TCP, TLS y HTTP. Es de 2013,
  así que la parte de TLS es anterior a TLS 1.3. Temas 3, 8, 10 y 22.

## Documentación

- **[HTTP, MDN Web Docs](https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview)** · español.
  Guía de HTTP de Mozilla: cómo es un mensaje, los métodos, las cabeceras y los
  [códigos de estado](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status), uno por uno.
  Temas 10, 16 y 17.
- **[RFC Editor](https://www.rfc-editor.org/)** · inglés. Los RFC del tema 1, completos. Para consultar,
  no para leer de principio a fin: por ejemplo, el [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)
  define HTTP y el [RFC 8446](https://www.rfc-editor.org/rfc/rfc8446), TLS 1.3. Temas 1, 10 y 22.
- **[Custom Networking, The Java Tutorials](https://docs.oracle.com/javase/tutorial/networking/)**
  · inglés. El tutorial de Oracle sobre URL y sockets en Java. Está escrito para versiones antiguas de
  Java, pero lo de los sockets sigue valiendo. Tema 15.
- **[Cómo funciona Let's Encrypt](https://letsencrypt.org/es/how-it-works/)** · español. Cómo una
  autoridad de certificación comprueba que un servidor controla su dominio antes de darle un certificado,
  sin intervención humana. Temas 21 y 22.

## Herramientas

- **[Wireshark](https://www.wireshark.org/)** · inglés. Programa libre (GPL) que captura los paquetes que
  pasan por tu tarjeta de red y muestra cada cabecera, capa por capa. Hay que instalarlo; tiene una
  [guía de usuario](https://www.wireshark.org/docs/wsug_html_chunked/). Temas 4, 8, 10 y 12.
- **[curl](https://curl.se/)** · inglés. Hace peticiones HTTP desde la terminal; con `curl -v` se ven
  las cabeceras de la petición y de la respuesta, y la negociación de TLS. Viene instalado en la mayoría
  de los sistemas. Temas 10, 17 y 22.
- **[Dig, Google Admin Toolbox](https://toolbox.googleapps.com/apps/dig/)** · inglés. Consultas DNS
  desde el navegador: se escribe un nombre, se elige el tipo de registro (A, AAAA, MX, NS…) y muestra la
  respuesta. Tema 12.
- **[CyberChef](https://gchq.github.io/CyberChef/)** · inglés. Prueba en el navegador el cifrado César
  (ROT13), el de Vigenère, AES y los resúmenes como SHA-256, encadenando operaciones. Temas 19 a 21.
- **[SSL Server Test, Qualys SSL Labs](https://www.ssllabs.com/ssltest/)** · inglés. Analiza un servidor
  HTTPS: qué versiones de TLS admite, su cadena de certificados y si ofrece secreto hacia adelante. Tema 22.
