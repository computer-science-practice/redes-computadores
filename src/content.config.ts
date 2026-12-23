import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { conceptSchema, conceptsLoader } from '@computer-science-practice/toolkit/concepts';
import {
	exerciseSchema,
	exercisesLoader,
	topicSchema,
	topicsLoader,
} from '@computer-science-practice/toolkit/exercises';
import { diagramSchema } from '@computer-science-practice/toolkit/figures/uml';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	// Fichas de concepto: un YAML por concepto en src/content/conceptos/.
	conceptos: defineCollection({ loader: conceptsLoader(), schema: conceptSchema }),
	// Ejercicios: un YAML por ejercicio en src/content/ejercicios/<tema>/.
	ejercicios: defineCollection({ loader: exercisesLoader(), schema: exerciseSchema() }),
	// Configuración de cada tema (cuántos ejercicios de cada nivel se sortean): src/content/temas/.
	// Figuras del temario: esquemas de red, mensajes en el tiempo y campos (cómo se escriben:
	// figures/redes/schema.js de toolkit): src/content/diagramas/<tema>/<nombre>.yaml.
	diagramas: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: './src/content/diagramas' }), schema: diagramSchema }),
	temas: defineCollection({ loader: topicsLoader(), schema: topicSchema }),
};
