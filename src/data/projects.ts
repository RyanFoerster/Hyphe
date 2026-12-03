// Les projets du studio : uniquement de vrais projets (médias dans public/work).
// Les cinq projets fictifs du début ont été retirés en novembre 2026, à la
// demande de Ryan. Un projet sans `media` reste possible : ses visuels sont
// alors générés (lib/generative), et `concept: true` le signale comme une étude.
// Les noms passent en Parceh : lettres, espaces, virgules et points seulement.
// Formats d'image : 16:9 et 4:5 uniquement.

export type VisualKind = 'topo' | 'strata' | 'bloom';

export interface Project {
	slug: string;
	name: string;
	client: string;
	year: number;
	/** Le début du projet (AAAA-MM-JJ) : il range les projets, du plus récent au plus ancien */
	date: string;
	category: string;
	services: string[];
	/** Une phrase pour les cartes et le partage */
	summary: string;
	/** Le mot du résumé mis en exergue (boîte de suivi) */
	highlight: string;
	/** Fiche du projet : une accroche courte (en Parceh : lettres, virgules, points) et le lieu */
	tagline: string;
	locality: string;
	intro: string;
	challenge: string;
	approach: string[];
	results?: { value: string; label: string }[];
	visual: {
		kind: VisualKind;
		seed: number;
		bg: string;
		line: string;
		accent: string;
	};
	/** Adresse du site livré, sans protocole */
	url?: string;
	/** Projet fictif (étude du studio, pas une commande) */
	concept?: boolean;
	/** Crédits dus pour ce que montrent les images de la fiche (photos sous licence libre, par exemple) */
	credits?: string;
	/** Vrais médias. Sans eux, les visuels sont générés (lib/generative). */
	media?: {
		/** Image 16:9 des cartes, spécimens et partages */
		cover: string;
		/** Vidéo 16:9 du hero, avec son image d'attente : la grande vidéo du projet. Elle sert aussi de
		 *  couverture sur la page des projets et ouvre les planches de la fiche, juste après le hero (platesOf). */
		heroVideo?: string;
		heroPoster?: string;
		/** Légende de cette vidéo quand elle ouvre les planches */
		heroCaption?: string;
		/** Le film du projet (teaser, showreel), quand il existe : 16:9, muet à l'écran. Il prend la
		 *  première planche à la place de la vidéo du hero. */
		reel?: { src: string; poster: string; caption: string };
		gallery: Plate[];
	};
}

export type Ratio = '16/9' | '4/5';
export interface Plate {
	src: string;
	ratio: Ratio;
	caption: string;
	/** browser : la capture est montrée dans une fenêtre de navigateur */
	kind?: 'image' | 'video' | 'browser';
	poster?: string;
}

/** Image de couverture : le vrai média ou le visuel généré */
export const coverOf = (p: Project) => p.media?.cover ?? `/visuals/${p.slug}.svg`;

/** Les planches d'un projet, dans l'ordre de la page. La première, juste après le hero, est
 *  toujours le projet en mouvement : son film s'il en a un (`reel`), sinon la vidéo du hero. */
export function platesOf(p: Project): Plate[] {
	if (p.media) {
		const { gallery, heroVideo, heroPoster, heroCaption, reel } = p.media;
		const film: Plate | null = reel
			? { src: reel.src, ratio: '16/9', caption: reel.caption, kind: 'video', poster: reel.poster }
			: heroVideo
				? { src: heroVideo, ratio: '16/9', caption: heroCaption ?? 'motion, the website, live', kind: 'video', poster: heroPoster }
				: null;
		return film ? [film, ...gallery] : gallery;
	}
	const v = (n: number) => `/visuals/${p.slug}/${n}.svg`;
	return [
		{ src: v(1), ratio: '16/9', caption: 'key visual' },
		{ src: `/visuals/${p.slug}.svg`, ratio: '16/9', caption: 'website, home', kind: 'browser' },
		{ src: v(3), ratio: '4/5', caption: 'detail, line work' },
		{ src: v(2), ratio: '16/9', caption: 'system, second family' },
		{ src: v(4), ratio: '4/5', caption: 'mobile, home' },
		{ src: v(5), ratio: '4/5', caption: 'mobile, story' },
		{ src: v(6), ratio: '4/5', caption: 'mobile, detail' },
		{ src: v(5), ratio: '16/9', caption: 'motion still, frame 0284' },
	];
}

/** Une image 4:5 d'un projet (planches de l'herbier, cartes) */
export const portraitOf = (p: Project, i = 0) => platesOf(p).filter((x) => x.ratio === '4/5' && x.kind !== 'video')[i]?.src ?? coverOf(p);

const all: Project[] = [
	{
		// Pip : un jeu du studio, pas une commande (client « Ourselves »). Les faits se lisent
		// dans le code du jeu (Documents/abyss-game, lecture seule). Le nom du jeu est « Pip! » :
		// Parceh n'a pas de point d'exclamation, la fiche dit « Pip ».
		slug: 'pip',
		tagline: 'A little cat, a very big ocean',
		locality: 'Belgium',
		name: 'Pip',
		client: 'Ourselves',
		year: 2026,
		date: '2026-12-01',
		category: 'Browser game',
		services: ['Game design', 'Art direction', '3D', 'Creative development'],
		summary: 'A little cat in a diving suit and an ocean that never ends: a one-finger game you play in the browser.',
		highlight: 'little cat',
		intro:
			'Pip is a little cat in a diving suit, and the ocean below never ends. Nobody asked us for this one: we wanted a game you understand in a second and play with one finger, right in the browser. Hold to dive, let go to float, dodge what lives down there and bring back pearls.',
		challenge:
			'Keep it to a single gesture that anyone gets at once, give good players a reason to dive one more time, and make a whole sea feel soft and alive without a single picture file.',
		approach: [
			'One gesture. Hold to dive, release to float up, and where your finger rests sets the speed. Air runs out as you go down: bubbles give some back, and everything that stings takes some away.',
			'Four seas drawn by hand, from The Blue to The Abyss, then new ones made up as you go, for ever. Nothing caps the depth: the score is simply the metres you reached plus what you picked up on the way.',
			'Pip and the whole sea are built in code with three.js, and the sound is synthesised in the browser, with no audio files. The pearls you bring back buy suits, six of them, up to the Nacre Sovereign.',
			'An online leaderboard. A small Cloudflare worker checks every score against the rules of the game before it counts.',
		],
		results: [
			{ value: '1', label: 'button, hold to dive' },
			{ value: '4', label: 'seas drawn by hand, then endless ones' },
			{ value: '6', label: 'suits to buy with pearls' },
		],
		visual: { kind: 'bloom', seed: 31, bg: '#0b1030', line: '#9be8d8', accent: '#ff5a4e' },
		url: 'pip.studiohyphe.com',
		media: {
			cover: '/work/pip/home.webp',
			heroVideo: '/work/pip/home.mp4',
			heroPoster: '/work/pip/home-poster.webp',
			heroCaption: 'motion, the lantern lights up the lagoon',
			// Le showreel (abyss-game/video/pip-showreel.mp4, 1600 × 900, 30 i/s, sans son, crf 27)
			reel: { src: '/work/pip/reel.mp4', poster: '/work/pip/reel-poster.webp', caption: 'film, the game in thirty seconds' },
			// Huit planches fixes (abyss-game/case/hd) et sept boucles (case/video-hd), en
			// alternance ; la huitième boucle est la vidéo du haut de page
			gallery: [
				{ src: '/work/pip/wall.webp', ratio: '16/9', caption: 'the screens, from the first dive to the score' },
				{ src: '/work/pip/stack.webp', ratio: '4/5', caption: 'the home and a dive' },
				{ src: '/work/pip/pip.mp4', ratio: '4/5', caption: 'motion, Pip up close', kind: 'video', poster: '/work/pip/pip-poster.webp' },
				{ src: '/work/pip/abyss.webp', ratio: '4/5', caption: 'The Abyss, past three thousand metres' },
				{ src: '/work/pip/dive.mp4', ratio: '16/9', caption: 'motion, hold to dive, collect pearls', kind: 'video', poster: '/work/pip/dive-poster.webp' },
				{ src: '/work/pip/zones.webp', ratio: '16/9', caption: 'four seas, from The Blue to The Abyss' },
				{ src: '/work/pip/descent.mp4', ratio: '4/5', caption: 'motion, one long dive, four times faster', kind: 'video', poster: '/work/pip/descent-poster.webp' },
				{ src: '/work/pip/column.webp', ratio: '4/5', caption: 'the score, the leaderboard with sample names, The Dark' },
				{ src: '/work/pip/window.mp4', ratio: '4/5', caption: 'motion, the home opens on a dive', kind: 'video', poster: '/work/pip/window-poster.webp' },
				{ src: '/work/pip/worlds.mp4', ratio: '16/9', caption: 'motion, one sea after another', kind: 'video', poster: '/work/pip/worlds-poster.webp' },
				{ src: '/work/pip/suits.webp', ratio: '16/9', caption: 'the six suits' },
				{ src: '/work/pip/nacre.webp', ratio: '4/5', caption: 'the legendary suit, Nacre Sovereign' },
				{ src: '/work/pip/nacre.mp4', ratio: '4/5', caption: 'motion, Pip puts it on', kind: 'video', poster: '/work/pip/nacre-poster.webp' },
				{ src: '/work/pip/suits.mp4', ratio: '16/9', caption: 'motion, the wardrobe, one suit per beat', kind: 'video', poster: '/work/pip/suits-poster.webp' },
				{ src: '/work/pip/home.webp', ratio: '16/9', caption: 'the home, a window on the lagoon' },
			],
		},
	},
	{
		slug: 'loum',
		tagline: 'Endless contact sheet',
		locality: 'Belgium',
		name: 'Loum',
		client: 'Loum',
		year: 2026,
		date: '2026-11-04',
		category: 'Studio website',
		services: ['Web design', 'Creative development', 'Infinite grid', 'Keystatic CMS'],
		summary: 'An endless, draggable contact sheet for an independent Belgian design studio.',
		highlight: 'contact sheet',
		intro:
			'Loum is an independent design studio shaping brands, identities and worlds. Their work lives in images, so the website is made of nothing else: every image of every project, laid out on an endless contact sheet you can drag in every direction.',
		challenge:
			'Show everything at once without turning it into noise, stay fast with hundreds of high-resolution images, and let the studio update the whole thing on its own.',
		approach: [
			'An infinite grid you drag like a light table. Images are dealt out one project at a time so neighbours rarely share a project, while a live readout shows coordinates and speed.',
			'Project pages keep the print logic of the studio: crop marks, pixel dimensions, an index number, and the next project already waiting at the end of the page.',
			'Content lives in Keystatic: images are optimised at build time, videos and GIFs stay as they are. Deployed on Vercel.',
		],
		visual: { kind: 'strata', seed: 5, bg: '#f2f1ec', line: '#1c1c1a', accent: '#e6e4dc' },
		url: 'studioloum.com',
		media: {
			cover: '/work/loum/home.webp',
			heroVideo: '/work/loum/grid.mp4',
			heroPoster: '/work/loum/grid-poster.webp',
			// Le teaser de lancement du site (monté par Ryan dans loumv2/video, réencodé ici en 1600 × 900, sans son)
			reel: { src: '/work/loum/teaser.mp4', poster: '/work/loum/teaser-poster.webp', caption: 'film, the launch teaser' },
			// Entre les captures, huit courtes boucles 4:5 du site en mouvement (loumv2/video/out/instagram,
			// réencodées en 864 × 1080, sans son). Les planches larges séparent des rangées de trois
			// qui mêlent fixes et boucles ; les deux premières rangées se suivent (la page d'index).
			gallery: [
				{ src: '/work/loum/home-drag.webp', ratio: '16/9', caption: 'index, the contact sheet' },
				{ src: '/work/loum/loader.mp4', ratio: '4/5', caption: 'motion, the loader', kind: 'video', poster: '/work/loum/loader-poster.webp' },
				{ src: '/work/loum/m-home.webp', ratio: '4/5', caption: 'mobile, index' },
				{ src: '/work/loum/sheet.mp4', ratio: '4/5', caption: 'motion, dragging the endless sheet', kind: 'video', poster: '/work/loum/sheet-poster.webp' },
				{ src: '/work/loum/m-drag.webp', ratio: '4/5', caption: 'mobile, dragging the sheet' },
				{ src: '/work/loum/hover.mp4', ratio: '4/5', caption: 'motion, hovering the images', kind: 'video', poster: '/work/loum/hover-poster.webp' },
				{ src: '/work/loum/m-info.webp', ratio: '4/5', caption: 'mobile, project sheet' },
				{ src: '/work/loum/project.webp', ratio: '16/9', caption: 'project page, Biche', kind: 'browser' },
				{ src: '/work/loum/transition.mp4', ratio: '4/5', caption: 'motion, from the sheet to a project', kind: 'video', poster: '/work/loum/transition-poster.webp' },
				{ src: '/work/loum/m-project.webp', ratio: '4/5', caption: 'mobile, project' },
				{ src: '/work/loum/project-page.mp4', ratio: '4/5', caption: 'motion, a project page, Toro', kind: 'video', poster: '/work/loum/project-page-poster.webp' },
				{ src: '/work/loum/project-scroll.webp', ratio: '16/9', caption: 'project page, Lire le rap' },
				{ src: '/work/loum/m-scroll.webp', ratio: '4/5', caption: 'mobile, figures' },
				{ src: '/work/loum/next.mp4', ratio: '4/5', caption: 'motion, on to the next project', kind: 'video', poster: '/work/loum/next-poster.webp' },
				{ src: '/work/loum/m-lire.webp', ratio: '4/5', caption: 'mobile, project file' },
				{ src: '/work/loum/about.webp', ratio: '16/9', caption: 'about, over a project', kind: 'browser' },
				{ src: '/work/loum/menu.mp4', ratio: '4/5', caption: 'motion, the menu and the studio file', kind: 'video', poster: '/work/loum/menu-poster.webp' },
				{ src: '/work/loum/m-about.webp', ratio: '4/5', caption: 'mobile, studio file' },
				{ src: '/work/loum/phone.mp4', ratio: '4/5', caption: 'motion, on a phone', kind: 'video', poster: '/work/loum/phone-poster.webp' },
			],
		},
	},
	{
		slug: 'farmlize',
		tagline: 'Farms, near you',
		locality: 'Belgium',
		name: 'Farmlize',
		client: 'Farmlize',
		year: 2026,
		date: '2026-11-05',
		category: 'Web app',
		services: ['Product design', 'Illustration', 'Creative development', 'Maps'],
		summary: 'A map of the farms, market gardeners and cheesemakers near you, drawn like a risograph print.',
		highlight: 'risograph',
		intro:
			'Farmlize helps people in Belgium find the farms, market gardeners, cheesemakers and craftspeople around them, and buy straight from the field. Eating local should feel like a day out at the market, so the whole app is drawn like a risograph print: bold inks, simple shapes, grainy shading.',
		challenge:
			'Make a directory of small producers feel warm rather than administrative, keep a live map fast on a phone in the middle of a field, and give every farm a face even when it has no photos yet.',
		approach: [
			'A two-step onboarding: your commune, then what you crave. The products fly into a basket, and the explorer opens already filtered around you.',
			'The explorer pairs a filterable list with a recoloured vector map, synchronised both ways: radius, open now, favourites, and every farm page with its hours of the day, its products in season and a word from the producer.',
			'Everything is illustrated in SVG, in risograph inks: a generated cover for each farm, forty-four fruits and vegetables for the seasonal calendar, grain and misprinted colour plates done with filters and masks.',
		],
		results: [
			{ value: '44', label: 'seasonal illustrations, all SVG' },
			{ value: '23', label: 'farms on the prototype map' },
			{ value: '57', label: 'Belgian communes in the search' },
		],
		visual: { kind: 'bloom', seed: 11, bg: '#fcfaf2', line: '#352200', accent: '#f07a2a' },
		url: 'farmlize.studiohyphe.com',
		media: {
			cover: '/work/farmlize/home.webp',
			heroVideo: '/work/farmlize/home.mp4',
			heroPoster: '/work/farmlize/home-poster.webp',
			heroCaption: 'motion, the home page comes alive',
			// Le film du projet (monté par Ryan dans Farmlize/teaser, réencodé ici en 1600 × 900, sans son)
			reel: { src: '/work/farmlize/teaser-hd.mp4', poster: '/work/farmlize/teaser-poster.webp', caption: 'film, the project in thirty seconds' },
			// Sept planches fixes, composées à partir du site en ligne (pages, composants
			// isolés, illustrations) : sources et pièces dans cases/farmlize, hors git.
			// Entre elles, neuf courtes boucles 4:5 (Farmlize/teaser/out/Case, réencodées en
			// 864 × 1080, sans son) : chaque rangée de trois mêle une planche et deux boucles.
			gallery: [
				{ src: '/work/farmlize/pages.webp', ratio: '16/9', caption: 'the pages, home, explorer and the three steps' },
				{ src: '/work/farmlize/m-pages.webp', ratio: '4/5', caption: 'mobile, the screens' },
				{ src: '/work/farmlize/screens.mp4', ratio: '4/5', caption: 'motion, the screens, one over the other', kind: 'video', poster: '/work/farmlize/screens-poster.webp' },
				{ src: '/work/farmlize/onboarding.mp4', ratio: '4/5', caption: 'motion, the onboarding, step by step', kind: 'video', poster: '/work/farmlize/onboarding-poster.webp' },
				{ src: '/work/farmlize/farm-pieces.webp', ratio: '16/9', caption: 'components, a farm page in pieces' },
				{ src: '/work/farmlize/tiles.mp4', ratio: '4/5', caption: 'motion, the produce tiles turn', kind: 'video', poster: '/work/farmlize/tiles-poster.webp' },
				{ src: '/work/farmlize/pieces.webp', ratio: '4/5', caption: 'components, a handful' },
				{ src: '/work/farmlize/calendar.mp4', ratio: '4/5', caption: 'motion, the seasonal calendar, month by month', kind: 'video', poster: '/work/farmlize/calendar-poster.webp' },
				{ src: '/work/farmlize/produce.webp', ratio: '16/9', caption: 'illustrations, produce, seasons and farm covers' },
				{ src: '/work/farmlize/characters.mp4', ratio: '4/5', caption: 'motion, the characters', kind: 'video', poster: '/work/farmlize/characters-poster.webp' },
				{ src: '/work/farmlize/scenes.webp', ratio: '4/5', caption: 'illustrations, the six scenes' },
				{ src: '/work/farmlize/fields.mp4', ratio: '4/5', caption: 'motion, the fields, band by band', kind: 'video', poster: '/work/farmlize/fields-poster.webp' },
				{ src: '/work/farmlize/pages-2.webp', ratio: '16/9', caption: 'the pages, farm, seasons, onboarding, producers' },
				{ src: '/work/farmlize/transitions.mp4', ratio: '4/5', caption: 'motion, the loader and the transitions', kind: 'video', poster: '/work/farmlize/transitions-poster.webp' },
				{ src: '/work/farmlize/ride.mp4', ratio: '4/5', caption: 'motion, a bike ride past the farms', kind: 'video', poster: '/work/farmlize/ride-poster.webp' },
				{ src: '/work/farmlize/garden.mp4', ratio: '4/5', caption: 'motion, flowers grow on the home page', kind: 'video', poster: '/work/farmlize/garden-poster.webp' },
			],
		},
	},
	{
		// Belgium 2018, The Road to Glory : un projet du studio, pas une commande (pas de
		// client à inventer). Le nom s'écrit sans « 2018 » : Parceh n'a pas de chiffres.
		// Tout ce qui est chiffré ici se vérifie dans le code du projet (EditoBelgique).
		slug: 'belgium-2018',
		tagline: 'Seven matches, one summer',
		locality: 'Belgium',
		name: 'Road to Glory',
		client: 'Ourselves',
		year: 2026,
		date: '2026-11-11',
		category: 'Editorial story',
		services: ['Art direction', 'Editorial design', 'Illustration', 'Creative development'],
		summary: 'Belgium at the 2018 World Cup, told as a scrolling fanzine of stickers, tickets and cut paper.',
		highlight: 'fanzine',
		intro:
			'Russia, summer 2018. Belgium play seven matches, win six and come home third. Nobody asked us for this one: we made it for ourselves, to keep that month the way supporters do, in a box of stickers, tickets and newspaper cuttings. It became an unofficial fanzine you read by scrolling.',
		challenge:
			'Tell seven matches without a second of match footage, make free photographs from Wikimedia Commons look like they were printed for the same fanzine, and hold a reader through more than sixty screens of scrolling.',
		approach: [
			'Eight chapters, from the dream to third place. Every match has its ticket, which turns over to show the goals, and two goals are replayed step by step on a drawn pitch: Chadli against Japan in six steps, De Bruyne against Brazil in three.',
			'Everything that looks printed is drawn in code: fifteen sticker shapes, fourteen doodles, the tickets, the flags and the newspapers. A seeded random sets every tilt and every cut, so the page is the same on each visit.',
			'The photographs come from Wikimedia Commons, under free licences. The browser redraws each one as a screen print in the colours of the fanzine, and each is credited at the end of the story.',
			'The scroll engine is our own, with no animation library: sections pinned in CSS and three kinds of motion, one that follows the scroll, one that plays once, one that snaps from state to state.',
		],
		results: [
			{ value: '8', label: 'chapters for seven matches' },
			{ value: '75', label: 'objects pinned on the last wall' },
			{ value: '15', label: 'sticker shapes, drawn in code' },
		],
		visual: { kind: 'strata', seed: 18, bg: '#f5f3ee', line: '#080808', accent: '#e52b32' },
		url: 'roadtoglory.studiohyphe.com',
		// Les photos visibles dans les images et les vidéos de la fiche (27, relevées vue par
		// vue : cases/belgium/credits.json) : quatre photographes et un ministère
		credits:
			'Photographs seen in these images: Kirill Venediktov, Svetlana Beketova, Dmitry Sadovnikov and Edgar Breshchanov / soccer.ru (CC BY-SA 3.0) and the Ministry of Sport of the Republic of Tatarstan (CC BY 4.0), from Wikimedia Commons, reprinted in one or two inks by the site. Each one is credited at the end of the story.',
		media: {
			cover: '/work/belgium-2018/home.webp',
			heroVideo: '/work/belgium-2018/home.mp4',
			heroPoster: '/work/belgium-2018/home-poster.webp',
			heroCaption: 'motion, the poster opens on chapter one',
			// Son film (cases/belgium/teaser/out/roadtoglory-case-16x9.mp4, 1600 × 900, 30 i/s, sans son,
			// crf 27) prend la première planche, juste sous le haut de la fiche
			reel: { src: '/work/belgium-2018/reel.mp4', poster: '/work/belgium-2018/reel-poster.webp', caption: 'film, the project in thirty seconds' },
			// Sept planches fixes et trois courtes boucles, composées à partir du site en ligne
			// (pages, composants isolés, dessins) : sources et pièces dans cases/belgium, hors git
			gallery: [
				{ src: '/work/belgium-2018/pages.webp', ratio: '16/9', caption: 'the pages, the poster, Japan and four minutes' },
				{ src: '/work/belgium-2018/m-pages.webp', ratio: '4/5', caption: 'mobile, the screens' },
				{ src: '/work/belgium-2018/stickers.webp', ratio: '4/5', caption: 'components, forty stickers' },
				{ src: '/work/belgium-2018/tickets.webp', ratio: '4/5', caption: 'components, the seven tickets' },
				{ src: '/work/belgium-2018/scroll.mp4', ratio: '16/9', caption: 'motion, the Japan chapter scrolls sideways', kind: 'video', poster: '/work/belgium-2018/scroll-poster.webp' },
				{ src: '/work/belgium-2018/doodles.webp', ratio: '16/9', caption: 'illustrations, doodles, scores and pencil marks' },
				{ src: '/work/belgium-2018/board.webp', ratio: '16/9', caption: 'components, a goal replay in pieces' },
				{ src: '/work/belgium-2018/replay.mp4', ratio: '16/9', caption: 'motion, the scroll replays a goal', kind: 'video', poster: '/work/belgium-2018/replay-poster.webp' },
				{ src: '/work/belgium-2018/pages-2.webp', ratio: '16/9', caption: 'the pages, four more screens' },
				{ src: '/work/belgium-2018/stickers.mp4', ratio: '16/9', caption: 'motion, the squad lands sticker by sticker', kind: 'video', poster: '/work/belgium-2018/stickers-poster.webp' },
			],
		},
	},
	{
		// Olfact : une archive de parfums de niche, projet du studio (pas de client). Les
		// chiffres se lisent sur le site lui-même (compteur de l'accueil) ; les flacons sont
		// les images des maisons, les planches de plantes viennent de Wikimedia Commons.
		slug: 'olfact',
		tagline: 'Scents, on paper',
		locality: 'Belgium',
		name: 'Olfact',
		client: 'Ourselves',
		year: 2026,
		date: '2026-11-17',
		category: 'Editorial archive',
		services: ['Art direction', 'Web design', 'Creative development', 'Research'],
		summary: 'An independent archive of niche perfumery: real fragrances, read by house, by material and by feeling.',
		highlight: 'archive',
		intro:
			'Olfact is an archive of things that cannot be photographed. Nobody asked us for this one: we wanted to see if a website could hold a smell. It keeps real niche perfumes the way people collect records, by house, by material and by the feeling they leave. Nothing on it is for sale.',
		challenge:
			'Show something you cannot see, keep a shelf of bottles from looking like a shop window, and never print a fact we could not check.',
		approach: [
			'A paper-coloured page cut into chapters, with giant letters that rise one line at a time. The fragrances run on a pinned sideways track, one house per scene, and the menu waits on a rail at the side.',
			'Four ways in: by fragrance, by house, by material and by sensation. Skin, smoke, earth, sweet and floral each get their own picture, and the index opens as a list or as a gallery, with a picture on hover.',
			'Every entry is a real perfume. Facts come from the house or from public references, each page lists its sources, and a year or a perfumer we could not verify stays empty.',
		],
		results: [
			{ value: '39', label: 'real fragrances in the archive' },
			{ value: '13', label: 'houses, from Aesop to Zoologist' },
			{ value: '53', label: 'materials in the index' },
		],
		visual: { kind: 'strata', seed: 23, bg: '#eee9df', line: '#0f0e0c', accent: '#6e1424' },
		url: 'olfact.studiohyphe.com',
		// Ce que montrent les images de la fiche : flacons et natures mortes des maisons,
		// planches de plantes (Wikimedia Commons), fonds d'Unsplash. Tout est crédité sur le site.
		credits:
			'The bottles and still lifes seen in these images are the houses’ own pictures and remain theirs. The plant photographs come from Wikimedia Commons (CC BY and CC BY-SA) and the backgrounds from Unsplash. Each one is credited on the archive, next to the fragrance or the material it shows.',
		media: {
			cover: '/work/olfact/home.webp',
			heroVideo: '/work/olfact/home.mp4',
			heroPoster: '/work/olfact/home-poster.webp',
			heroCaption: 'motion, a world of scents',
			// Le showreel du site (monté dans OLFACT/video, réencodé ici en 1600 × 900, sans son)
			reel: { src: '/work/olfact/reel.mp4', poster: '/work/olfact/reel-poster.webp', caption: 'film, the archive in thirty seconds' },
			// Huit planches fixes et sept courtes boucles (OLFACT/case/hd et video/micro),
			// en alternance ; la huitième boucle est la vidéo du haut de page
			gallery: [
				{ src: '/work/olfact/pages.webp', ratio: '16/9', caption: 'the pages, a wall of screens' },
				{ src: '/work/olfact/stack.webp', ratio: '4/5', caption: 'fragrance pages, Santal and Portrait of a Lady' },
				{ src: '/work/olfact/index-gallery.mp4', ratio: '4/5', caption: 'motion, the index as a gallery', kind: 'video', poster: '/work/olfact/index-gallery-poster.webp' },
				{ src: '/work/olfact/m-houses.webp', ratio: '4/5', caption: 'the houses, a picture on hover' },
				{ src: '/work/olfact/track.mp4', ratio: '16/9', caption: 'motion, the fragrances on a sideways track', kind: 'video', poster: '/work/olfact/track-poster.webp' },
				{ src: '/work/olfact/fragrance.webp', ratio: '16/9', caption: 'fragrance page, Portrait of a Lady' },
				{ src: '/work/olfact/portrait.mp4', ratio: '4/5', caption: 'motion, top, heart and base', kind: 'video', poster: '/work/olfact/portrait-poster.webp' },
				{ src: '/work/olfact/m-track.webp', ratio: '4/5', caption: 'the track, one house per scene' },
				{ src: '/work/olfact/matter.mp4', ratio: '4/5', caption: 'motion, iris, vetiver, sandalwood', kind: 'video', poster: '/work/olfact/matter-poster.webp' },
				{ src: '/work/olfact/sensations.mp4', ratio: '16/9', caption: 'motion, skin, smoke, earth, sweet', kind: 'video', poster: '/work/olfact/sensations-poster.webp' },
				{ src: '/work/olfact/pages-2.webp', ratio: '4/5', caption: 'the pages, index, materials, a molecule' },
				{ src: '/work/olfact/houses.mp4', ratio: '4/5', caption: 'motion, the houses, one by one', kind: 'video', poster: '/work/olfact/houses-poster.webp' },
				{ src: '/work/olfact/menu.webp', ratio: '4/5', caption: 'the menu, a rail at the side' },
				{ src: '/work/olfact/index-list.mp4', ratio: '16/9', caption: 'motion, the index as a list', kind: 'video', poster: '/work/olfact/index-list-poster.webp' },
				{ src: '/work/olfact/footer.webp', ratio: '16/9', caption: 'the footer, everything can be seen' },
			],
		},
	},
];

/** Les projets, du plus récent au plus ancien (`date`) : cet ordre vaut partout (orbite de
 *  l'accueil, /work, numéros, projet suivant en bas de fiche). */
export const projects: Project[] = [...all].sort((a, b) => b.date.localeCompare(a.date));
