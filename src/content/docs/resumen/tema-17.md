---
title: 'Tema 17. Servicios REST en Java'
description: Resumen del tema 17 de Redes de Computadores para repasar.
sidebar:
  label: '17. Servicios REST en Java'
  order: 17
---

## Diseño

- [[diseno-de-recursos|Recursos]]: sustantivos; colecciones (`/aulas`) y elementos (`/aulas/A12`); filtros en la consulta. `POST` a la colección para crear; `GET`, `PUT` y `DELETE` al elemento.
- [[respuestas-rest|Códigos]]: `200` con el recurso, `201` creado (URL en `Location`), `204` sin cuerpo, `400` mal formada, `404` no existe, `405` método no admitido, `409` conflicto, `500` fallo del servidor. 4xx: no sirve repetir; 5xx: reintentar más tarde.
- [[representacion-json|Representación]]: JSON en el cuerpo; `Content-Type` dice el formato del cuerpo, `Accept` el que se prefiere recibir. Java no trae JSON: a mano o con Jackson, Gson.

## Java

- [[httpserver-java|HttpServer]]: `createContext(ruta, manejador)`; `HttpExchange` con `getRequestMethod`, `getRequestURI`, `getRequestBody`; `sendResponseHeaders(código, longitud)` (`-1` sin cuerpo) y luego `getResponseBody`. De una en una, salvo con `setExecutor`.
- [[marcos-rest|Marcos]]: Jakarta REST (JAX-RS) o Spring; anotaciones `@Path`, `@GET`, `@PathParam`, `@Produces`; convierten el JSON.
- [[httpclient-java|HttpClient]]: `HttpRequest.newBuilder(URI)`, `.header`, `.GET()`/`.POST(cuerpo)`, `.build()`; `send` espera; `statusCode()`, `body()`, `headers()`. Un 404 no es una excepción.

## SOAP

- [[soap|SOAP]]: XML en un sobre (`Envelope`, `Header`, `Body`); `POST` a una sola URL; errores en un `Fault`.
- [[wsdl|WSDL]]: la interfaz en XML; genera los representantes. En REST, OpenAPI, opcional.
- [[rest-frente-a-soap|REST frente a SOAP]]: recursos y métodos de HTTP frente a operaciones en el cuerpo; JSON frente a XML; códigos frente a `Fault`; `GET` en caché frente a todo por `POST`.
