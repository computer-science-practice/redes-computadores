// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'redes-computadores',
	parts: [
		{ label: { es: 'Redes e Internet', en: 'Networks and the Internet' }, topics: [1, 2, 3, 4] },
		{ label: { es: 'Red y transporte', en: 'Network and transport' }, topics: [5, 6, 7, 8] },
		{ label: { es: 'Aplicaciones de Internet', en: 'Internet applications' }, topics: [9, 10, 11, 12, 13] },
		{ label: { es: 'Programas en red y nube', en: 'Networked programs and the cloud' }, topics: [14, 15, 16, 17, 18] },
		{ label: { es: 'Seguridad', en: 'Security' }, topics: [19, 20, 21, 22] },
	],
	figures: '@computer-science-practice/toolkit/figures/redes/figure.js',
	name: { es: 'Redes de Computadores', en: 'Computer Networks' },
	starlight: { customCss: ['./src/styles/redes-computadores.css', '@computer-science-practice/toolkit/styles/uml.css', '@computer-science-practice/toolkit/styles/redes.css', '@computer-science-practice/toolkit/styles/figures.css', '@computer-science-practice/toolkit/programming/styles/codigo.css', '@computer-science-practice/toolkit/programming/styles/figuras.css'] },
	description: {
		es: 'Cómo funcionan las redes e Internet: capas, direcciones IP, transporte, la web, el correo y DNS, programas en red con sockets y REST, la nube y la seguridad.',
		en: 'How networks and the Internet work: layers, IP addresses, transport, the web, email and DNS, networked programs with sockets and REST, the cloud and security.',
	},
});
