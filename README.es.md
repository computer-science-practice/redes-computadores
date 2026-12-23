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
| Ejercicios | Práctica interactiva con pistas y explicación, casi toda de tipo test, y un examen por tema. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Libros abiertos, documentación y herramientas para ver paquetes, hacer peticiones HTTP, consultar DNS y probar cifrados. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Veintidós temas en cinco bloques:

**Redes e Internet**

1. [Qué es Internet](https://computer-science-practice.github.io/redes-computadores/temario/tema-1/)
2. [El núcleo de la red](https://computer-science-practice.github.io/redes-computadores/temario/tema-2/)
3. [Retardos y pérdidas](https://computer-science-practice.github.io/redes-computadores/temario/tema-3/)
4. [Capas y encapsulado](https://computer-science-practice.github.io/redes-computadores/temario/tema-4/)

**Red y transporte**

5. [La capa de red y el router](https://computer-science-practice.github.io/redes-computadores/temario/tema-5/)
6. [Direcciones IPv4](https://computer-science-practice.github.io/redes-computadores/temario/tema-6/)
7. [NAT e IPv6](https://computer-science-practice.github.io/redes-computadores/temario/tema-7/)
8. [La capa de transporte](https://computer-science-practice.github.io/redes-computadores/temario/tema-8/)

**Aplicaciones de Internet**

9. [Aplicaciones en red](https://computer-science-practice.github.io/redes-computadores/temario/tema-9/)
10. [La web y HTTP](https://computer-science-practice.github.io/redes-computadores/temario/tema-10/)
11. [Correo electrónico](https://computer-science-practice.github.io/redes-computadores/temario/tema-11/)
12. [DNS](https://computer-science-practice.github.io/redes-computadores/temario/tema-12/)
13. [P2P y vídeo](https://computer-science-practice.github.io/redes-computadores/temario/tema-13/)

**Programas en red y nube**

14. [Paradigmas de comunicación y codificación de datos](https://computer-science-practice.github.io/redes-computadores/temario/tema-14/)
15. [Sockets en Java](https://computer-science-practice.github.io/redes-computadores/temario/tema-15/)
16. [Invocación remota](https://computer-science-practice.github.io/redes-computadores/temario/tema-16/)
17. [Servicios REST en Java](https://computer-science-practice.github.io/redes-computadores/temario/tema-17/)
18. [Cloud computing](https://computer-science-practice.github.io/redes-computadores/temario/tema-18/)

**Seguridad**

19. [Amenazas y cifrado](https://computer-science-practice.github.io/redes-computadores/temario/tema-19/)
20. [Criptografía de clave pública](https://computer-science-practice.github.io/redes-computadores/temario/tema-20/)
21. [Integridad y autenticación](https://computer-science-practice.github.io/redes-computadores/temario/tema-21/)
22. [Protocolos seguros: PGP, TLS e IPsec](https://computer-science-practice.github.io/redes-computadores/temario/tema-22/)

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

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
