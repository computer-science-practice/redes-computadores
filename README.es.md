# Redes de Computadores

Asignatura de Redes de Computadores de **Computer Science Practice**, un proyecto con material de
refuerzo para el Grado en Ingeniería Informática: cómo funcionan Internet y las redes, la capa de red y
las direcciones IP, el transporte con UDP y TCP, aplicaciones como la web, el correo y DNS, programas en
red con sockets y REST en Java, la nube y la seguridad. El contenido sigue los planes de estudio de las
universidades españolas.

Web: https://computer-science-practice.github.io/redes-computadores/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, protocolos, técnicas… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia. Los temas se publican uno a
uno.

## Temario

Veintidós temas en cinco bloques:

**Redes e Internet**

1. Qué es Internet
2. El núcleo de la red
3. Retardos y pérdidas
4. Capas y encapsulado

**Red y transporte**

5. La capa de red y el router
6. Direcciones IPv4
7. NAT e IPv6
8. La capa de transporte: UDP y TCP

**Aplicaciones de Internet**

9. Aplicaciones en red
10. La web y HTTP
11. Correo electrónico
12. DNS
13. P2P y vídeo por Internet

**Programas en red y nube**

14. Paradigmas de comunicación y codificación de datos
15. Sockets en Java
16. Invocación remota: RPC y REST
17. Servicios REST en Java
18. Cloud computing

**Seguridad**

19. Amenazas y cifrado
20. Criptografía de clave pública
21. Integridad y autenticación
22. Protocolos seguros: PGP, TLS e IPsec

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie y el despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Cada cambio que llega a `main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
