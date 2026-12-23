---
title: 'Topic 17. REST services in Java'
description: Summary of topic 17 of Computer Networks for revision.
sidebar:
  label: '17. REST services in Java'
  order: 17
---

## Design

- [[diseno-de-recursos|Resources]]: nouns; collections (`/aulas`) and elements (`/aulas/A12`); filters in the query. `POST` to the collection to create; `GET`, `PUT` and `DELETE` to the element.
- [[respuestas-rest|Codes]]: `200` with the resource, `201` created (URL in `Location`), `204` no body, `400` malformed, `404` does not exist, `405` method not allowed, `409` conflict, `500` server failure. 4xx: repeating is no use; 5xx: retry later.
- [[representacion-json|Representation]]: JSON in the body; `Content-Type` says the body's format, `Accept` the one preferred in return. Java has no JSON: by hand or with Jackson, Gson.

## Java

- [[httpserver-java|HttpServer]]: `createContext(path, handler)`; `HttpExchange` with `getRequestMethod`, `getRequestURI`, `getRequestBody`; `sendResponseHeaders(code, length)` (`-1` no body) and then `getResponseBody`. One at a time, unless with `setExecutor`.
- [[marcos-rest|Frameworks]]: Jakarta REST (JAX-RS) or Spring; annotations `@Path`, `@GET`, `@PathParam`, `@Produces`; they convert the JSON.
- [[httpclient-java|HttpClient]]: `HttpRequest.newBuilder(URI)`, `.header`, `.GET()`/`.POST(body)`, `.build()`; `send` waits; `statusCode()`, `body()`, `headers()`. A 404 is not an exception.

## SOAP

- [[soap|SOAP]]: XML in an envelope (`Envelope`, `Header`, `Body`); `POST` to a single URL; errors in a `Fault`.
- [[wsdl|WSDL]]: the interface in XML; it generates the stubs. In REST, OpenAPI, optional.
- [[rest-frente-a-soap|REST versus SOAP]]: resources and HTTP methods versus operations in the body; JSON versus XML; codes versus `Fault`; `GET` cached versus everything by `POST`.
