---
title: 'Topic 18. Cloud computing'
description: Summary of topic 18 of Computer Networks for revision.
sidebar:
  label: '18. Cloud computing'
  order: 18
---

## What it is

- [[cloud-computing|Cloud]]: shared resources over the network, requested and released right away. Five characteristics: on-demand self-service, broad network access, resource pooling (multi-tenancy), rapid elasticity, measured service.
- [[elasticidad|Elasticity]]: capacity that follows the load; autoscaling and load balancer. Horizontal (more servers) or vertical (a bigger one).
- [[pago-por-uso|Pay-per-use]]: operating expense versus capital expense. Hours × price; with a constant, high load, buying may work out better.

## What it rests on

- [[virtualizacion|Virtualisation]]: the hypervisor divides a server into virtual machines with their operating system. Containers: they share the machine's kernel.
- [[regiones-y-zonas|Regions and zones]]: the region decides latency and the data's country; two availability zones survive one going down.

## Advantages and drawbacks

- [[ventajas-del-cloud|Advantages]]: no upfront investment, elasticity, pay-per-use, speed, reach, maintenance by the provider.
- [[inconvenientes-del-cloud|Drawbacks]]: network and provider dependence (lock-in), where the data is (GDPR), shared security, costs.

## Models

- [[iaas|IaaS]]: virtual machines; the customer, from the operating system up.
- [[paas|PaaS]]: the code is uploaded; the provider, up to the runtime.
- [[saas|SaaS]]: a finished application; the customer, only data and configuration.
- [[responsabilidad-compartida|Who takes care of what]]: data and access, always the customer.
- [[serverless|Serverless]] (FaaS): functions run on each event; paid per run.
- [[modelos-de-despliegue|Deployment]]: public, private, community, hybrid.
- [[nube-hibrida|Hybrid]]: sensitive things in the private one; bursting to the public one at peaks.
