---
title: 'Tema 18. Cloud computing'
description: Resumen del tema 18 de Redes de Computadores para repasar.
sidebar:
  label: '18. Cloud computing'
  order: 18
---

## Qué es

- [[cloud-computing|Nube]]: recursos compartidos por la red, que se piden y se liberan enseguida. Cinco características: autoservicio bajo demanda, acceso amplio por la red, recursos agrupados (multiinquilino), elasticidad rápida, servicio medido.
- [[elasticidad|Elasticidad]]: capacidad que sigue a la carga; escalado automático y balanceador de carga. Horizontal (más servidores) o vertical (uno más grande).
- [[pago-por-uso|Pago por uso]]: gasto de operación frente a gasto de capital. Horas × precio; con carga constante y alta, comprar puede salir mejor.

## Sobre qué se apoya

- [[virtualizacion|Virtualización]]: el hipervisor reparte un servidor en máquinas virtuales con su sistema operativo. Contenedores: comparten el núcleo del equipo.
- [[regiones-y-zonas|Regiones y zonas]]: la región decide la latencia y el país de los datos; dos zonas de disponibilidad aguantan la caída de una.

## Ventajas e inconvenientes

- [[ventajas-del-cloud|Ventajas]]: sin inversión inicial, elasticidad, pago por uso, rapidez, alcance, mantenimiento del proveedor.
- [[inconvenientes-del-cloud|Inconvenientes]]: dependencia de la red y del proveedor (lock-in), dónde están los datos (RGPD), seguridad compartida, costes.

## Modelos

- [[iaas|IaaS]]: máquinas virtuales; el cliente, del sistema operativo hacia arriba.
- [[paas|PaaS]]: se sube el código; el proveedor, hasta el entorno de ejecución.
- [[saas|SaaS]]: una aplicación terminada; el cliente, solo datos y configuración.
- [[responsabilidad-compartida|Quién se encarga de qué]]: los datos y los accesos, siempre el cliente.
- [[serverless|Sin servidor]] (FaaS): funciones que se ejecutan con cada evento; se paga por ejecución.
- [[modelos-de-despliegue|Despliegue]]: pública, privada, comunitaria, híbrida.
- [[nube-hibrida|Híbrida]]: lo sensible en la privada; desbordamiento a la pública en los picos.
