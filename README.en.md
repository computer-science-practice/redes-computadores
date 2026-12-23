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
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version. Topics are published one at a
time.

## Syllabus

Twenty-two topics in five blocks:

**Networks and the Internet**

1. What the Internet is
2. The network core
3. Delay and loss
4. Layers and encapsulation

**Network and transport**

5. The network layer and the router
6. IPv4 addresses
7. NAT and IPv6
8. The transport layer: UDP and TCP

**Internet applications**

9. Networked applications
10. The web and HTTP
11. Email
12. DNS
13. P2P and video over the Internet

**Networked programs and the cloud**

14. Communication paradigms and data encoding
15. Sockets in Java
16. Remote invocation: RPC and REST
17. REST services in Java
18. Cloud computing

**Security**

19. Threats and encryption
20. Public-key cryptography
21. Integrity and authentication
22. Secure protocols: PGP, TLS and IPsec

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

Every change that reaches `main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
