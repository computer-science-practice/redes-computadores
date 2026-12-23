# Computer Networks

The Computer Networks subject of **Computer Science Practice**, a project with study material for the
Computer Engineering degree: how the Internet and networks work, the network layer and IP addresses,
transport with UDP and TCP, applications such as the web, email and DNS, networked programs with sockets
and REST in Java, the cloud and security. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/redes-computadores/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with original examples. |
| Concepts | One card per concept: definitions, protocols, techniques… |
| Summary | A condensed version of each topic, for revision. |
| Exercises | Interactive practice with hints and explanations, almost all multiple-choice, and one exam per topic. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Open books, documentation and tools to watch packets, make HTTP requests, query DNS and try ciphers. |
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version.

## Syllabus

Twenty-two topics in five blocks:

**Networks and the Internet**

1. [What the Internet is](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-1/)
2. [The network core](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-2/)
3. [Delay and loss](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-3/)
4. [Layers and encapsulation](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-4/)

**Network and transport**

5. [The network layer and the router](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-5/)
6. [IPv4 addresses](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-6/)
7. [NAT and IPv6](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-7/)
8. [The transport layer](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-8/)

**Internet applications**

9. [Network applications](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-9/)
10. [The web and HTTP](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-10/)
11. [Email](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-11/)
12. [DNS](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-12/)
13. [P2P and video](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-13/)

**Networked programs and the cloud**

14. [Communication paradigms and data encoding](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-14/)
15. [Sockets in Java](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-15/)
16. [Remote invocation](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-16/)
17. [REST services in Java](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-17/)
18. [Cloud computing](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-18/)

**Security**

19. [Threats and encryption](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-19/)
20. [Public-key cryptography](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-20/)
21. [Integrity and authentication](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-21/)
22. [Secure protocols: PGP, TLS and IPsec](https://computer-science-practice.github.io/redes-computadores/en/temario/tema-22/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
astro.config.mjs         ← subject configuration
```

The shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
