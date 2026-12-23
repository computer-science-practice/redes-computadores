---
title: 'Tema 2. El núcleo de la red'
description: Resumen del tema 2 de Redes de Computadores para repasar.
sidebar:
  label: '2. El núcleo de la red'
  order: 2
---

## El núcleo

- [[nucleo-de-la-red|Núcleo de la red]]: la malla de routers y enlaces que une las redes de acceso, dentro de cada proveedor y entre proveedores.
- Dos formas de cruzarlo: conmutación de paquetes y conmutación de circuitos.

## Conmutación de paquetes

- [[conmutacion-de-paquetes|Conmutación de paquetes]]: cada paquete viaja por su cuenta, sin reservas; usa el enlace a su velocidad completa.
  - Enlace ocupado: el paquete espera en una cola. Cola llena: se descarta.
  - El router elige el enlace de salida con su tabla de reenvío (tema 5).
- [[almacenamiento-y-reenvio|Almacenamiento y reenvío]]: el router recibe el paquete entero antes de reenviarlo.
  - Un enlace: L / R. N enlaces: N · L / R, sin contar otras esperas.
  - Se cuentan enlaces, no routers: dos routers en medio son tres enlaces.

## Conmutación de circuitos

- [[conmutacion-de-circuitos|Conmutación de circuitos]]: se establece un circuito reservando parte de cada enlace durante toda la comunicación.
  - Velocidad garantizada, sin colas ni pérdidas.
  - Hay que esperar el establecimiento; la reserva se mantiene en los silencios; si no queda sitio, ocupado.
- [[multiplexacion-por-frecuencia|FDM]]: cada circuito, su banda de frecuencias, todo el tiempo.
- [[multiplexacion-por-tiempo|TDM]]: tramas divididas en ranuras; cada circuito, su ranura en cada trama. Con n ranuras, R / n por circuito.
- Tiempo de un envío por circuito = establecimiento + tamaño en bits / (R / n).

## Paquetes frente a circuitos

- [[multiplexacion-estadistica|Multiplexación estadística]]: el enlace se reparte bajo demanda. Como casi nadie envía todo el tiempo, caben muchos más usuarios que con circuitos.
- Ventajas de los paquetes: mejor uso de los enlaces, más sencillez, caminos alternativos si falla un router.
- Inconveniente: nada garantizado; con mucho tráfico, colas, retrasos y pérdidas.

## Una red de redes

- [[jerarquia-de-proveedores|Jerarquía de proveedores]]: de acceso, regionales y de primer nivel.
  - El cliente paga al proveedor de arriba por llevar su tráfico; los de primer nivel no pagan a nadie.
  - Multiconexión: conectarse a varios proveedores. Punto de presencia (PoP): donde se conectan los clientes.
  - Las grandes empresas de contenidos tienen redes propias que llegan a los proveedores de acceso.
- [[punto-de-intercambio|Punto de intercambio]] (IXP): edificio con switches donde muchas redes se conectan. Peering: intercambio entre iguales sin pagarse.
