const android = '/platforms/AndroidDark.svg';
const ios = '/platforms/AppStoreDark.svg';
const itchio = '/platforms/ItchioDark.svg';
const oculus = '/platforms/OculusDark.svg';
const windows = '/platforms/WindowsDark.svg';
const androidStudio = '/tools/AndroidStudio.png';
const godot = '/tools/GodotDark.svg';
const unity = '/tools/UnityDark.svg';
const unrealEngine = '/tools/UnrealEngineDark.svg';
const githubIcon = '/socials/github.png';
const perforce = '/tools/Perforce.svg';
const jira = '/tools/Jira.png';
const slack = '/tools/Slack.svg';
const diversion = '/tools/Diversion.png';
const visualStudio = '/tools/VisualStudio.png';
const antigravity = '/tools/Antigravity.svg';

const fishFracasThumbnail = '/thumbnails/FishFracas.png';
const facThumbnail = '/thumbnails/FACMockup.svg';
const vrrThumbnail = '/thumbnails/VRRocketry2.png';
const dartThumbnail = '/thumbnails/DART.png';
const infernalCycleThumbnail = '/thumbnails/InfernalCycle.png';
const partySchoolThumbnail = '/thumbnails/PartySchool.png';
const dimSumThumbnail = '/thumbnails/DimSumItUp.png';
const sinnersThumbnail = '/thumbnails/Sinners.png';
const wizardsThumbnail = '/thumbnails/WizardsTower.png';
const magicGardenThumbnail = '/thumbnails/MagicGarden.png';
const sevenSeatsThumbnail = '/thumbnails/SevenSeats.png';
const tempoThumbnail = '/thumbnails/Tempo.png';

/**
 * @param {string[] | string | null | undefined} summaryPoints
 * @returns {string[]}
 */
function normalizeSummaryPoints(summaryPoints) {
	if (Array.isArray(summaryPoints)) {
		return summaryPoints;
	}

	if (typeof summaryPoints !== 'string') {
		return [];
	}

	return summaryPoints
		.split('\n')
		.map((line) => line.trim())
		.filter(Boolean)
		.map((line) => line.replace(/^[-*]\s+/, ''));
}

const darkModeInvertedProjectDescriptionIcons = [githubIcon, unrealEngine, unity, godot];

const projectList = [
	{
		id: 1,
		slug: 'vrrocketry',
		name: 'VRRocketry',
		categories: ['VR', 'Software'],
		// Temporary 4th featured slot until VRChae is ready to publish.
		featuredRank: 1,
		year: 2025,
		scope: 'Sponsored VR',
		tagline: 'Educational VR rocketry simulation with OpenFOAM airflow visualization.',
		visibility: 'public',
		platforms: [oculus],
		image: vrrThumbnail,
		imageVerticalAlign: 'middle',
		videos: ['/videos/VRRDemoVideo.mp4', '/videos/VRRDemoVideo2.MOV'],
		videoCaptions: [
			'A demo video showcasing our first iteration of the CFD visualizer, using the Niagara Particle System.',
			"A demo video showcasing the new CFD visualization. I'm the one playing the game in the beige hoodie."
		],
		gameEngine: { name: 'Unreal Engine 5', icon: unrealEngine },
		detailLines: [
			'**Role:** Programmer',
			'**Duration:** 24 Weeks\\nPhase 1 (13 Weeks) | Phase 2 (11 Weeks) Phase 3 (Ongoing)',
			'**Team:** 7 Members\\n3 Programmers, 1 PM, 1 Artist, 1 Designer, 1 Associate Producer'
		],
		supportingIcons: [unrealEngine, perforce, jira],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				'An educational rocketry simulation in VR, made possible through the APEC-APRU Academic Exchange Program grant with POSTECH, South Korea.',
			summaryTitle: 'Summary of Work',
			summaryPoints: `
                - **Delivered a sponsor-driven VR application**, collaborating with artists and designers to translate client requirements into a playable prototype.
                - **Engineered modular VR user components** using Unreal Engine 5 Blueprint, improving scalability and component reusability.
                - **Developed a Computational Fluid Dynamics visualizer** using the Niagara Particle System to simulate complex data.
                - **Upgraded the CFD visualization system** to display real generated airflow data from OpenFOAM, replacing the previous procedural implementation.
                - **Implemented interactive level mechanics**, programming 3D user interactions such as plane rotation and selection.            
            `
		},
		actions: [{}]
	},
	{
		id: 2,
		slug: 'dart',
		name: 'DART',
		categories: ['Mobile', 'Game Dev'],
		featuredRank: 3,
		year: 2025,
		scope: 'Shipped Mobile',
		tagline: 'Mobile game teaching elderly players to spot real-world scams.',
		visibility: 'public',
		platforms: [android, ios],
		image: dartThumbnail,
		imageVerticalAlign: 'middle',
		video: '/videos/DARTDemoVideo.mp4',
		videoCaption:
			'A video showing the tutorial button I implemented, allowing users to go back to the tutorials',
		gameEngine: { name: 'Unity', icon: unity },
		detailLines: [
			'Role: Programmer',
			'Duration: 21 Weeks',
			'Team: 5 Members\\n1 Programmer, 1 PM, 3 Play-Testers'
		],
		supportingIcons: [unity, jira, visualStudio],
		content: {
			introductionTitle: 'Project Introduction',
			introduction: 'A mobile title designed to teach the elderly about real-world scams.',
			summaryTitle: 'Summary of Work',
			summaryPoints: `
                 - **Resolved bugs and engineered new features** for an existing Unity mobile game, translating playtester feedback into actionable improvements.
                 - **Managed the Agile development cycle using Jira**, working closely with a Project Manager to track issues, prioritize tasks, and manage weekly sprints.
                 - **Shipped a major version update to the iOS App Store**, managing the macOS build pipeline and ensuring compliance with App Store guidelines.
                 - **Implemented a streamlined tutorial navigation system**, optimizing user experiences for the elderly target audience.
            `
		},
		actions: [{}]
	},
	{
		id: 3,
		slug: 'fac',
		name: 'Find and Connect',
		categories: ['Mobile', 'Software'],
		featuredRank: 2,
		year: 2025,
		scope: 'Internship',
		tagline: 'Android networking app with MongoDB logging and encounter detection.',
		visibility: 'public',
		platforms: [android],
		image: facThumbnail,
		imageVerticalAlign: 'top',
		detailImageOrientation: 'portrait',
		video: '',
		gameEngine: { name: 'Android Studio', icon: androidStudio },
		// description: '',
		detailLines: [
			'Role: Android Developer',
			'Duration: 12 Weeks',
			'Team: 2 Members\\n(1 Developer, 1 Supervisor)'
		],
		supportingIcons: [androidStudio, githubIcon, slack],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				"A mobile app designed to make networking at in-person events easier as part of Discovery Partners Institute's Summer Tech Interns Program.",
			summaryTitle: 'Summary of Work',
			summaryPoints: `
                 - **Integrated MongoDB into an existing Android application**, utilizing Kotlin Coroutines for asynchronous data logging.
                 - **Developed a Python-based algorithm** to parse user logs and detect physical encounters between event attendees.
                 - **Authored and maintained technical documentation** to improve codebase readibility and quicken future development.
                 - **Conducted rapid testing, iteration, and debugging** to optimize application performance and improve encounter-detection accuracy.
            `
		},
		actions: [{}]
	},
	{
		id: 4,
		slug: 'infernal-cycle',
		name: 'Infernal Cycle',
		categories: ['Game Dev'],
		year: 2025,
		scope: 'Coursework',
		tagline: '2D action-adventure prototype engineered from the ground up in Unity.',
		visibility: 'public',
		platforms: [windows],
		image: infernalCycleThumbnail,
		imageVerticalAlign: 'middle',
		videos: ['/videos/InfernalCycleDemo.mp4', '/videos/InfernalCycleCodeOverview.mp4'],
		videoCaptions: [
			"A showcase of the game at the end of the semester. A lot of features were implemented, but I didn't have time to add more content.",
			'A video where I go through the codebase and explain some of the systems I implemented.'
		],
		gameEngine: { name: 'Unity', icon: unity },
		detailLines: [
			'**Role:** Programmer & Designer',
			'**Duration:** 15 Weeks (A Semester)',
			'**Team:** 5 Members\\n1 Programmers, 2 Artists, 1 Audio Engineer, 1 PM'
		],
		supportingIcons: [unity, githubIcon, jira, visualStudio],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				'A 2D action-adventure prototype developed for GSD 405: Intro to Game Development Processes, where I served as the sole engineer collaborating with a multi-disciplinary team to bring design documents to life.',
			summaryTitle: 'Summary of Work',
			summaryPoints: `
                 - **Architected and programmed all core technical systems** in Unity as the sole programmer, building scalable frameworks from the ground up for 2D platforming physics, combat mechanics, and enemy AI.
                 - **Facilitated cross-disciplinary asset integration**, collaborating directly with artists and audio engineers to seamlessly implement 2D sprite animations, images, and soundscapes into the game engine.
                 - **Engineered combat and shop logic**, creating responsive player controls and varied shop behaviors to build an engaging gameplay loop.
            `
		},
		actions: [
			{ label: 'GitHub Repository', href: 'https://github.com/TheOneAndOlee/Infernal-Cycle-MK2' }
		]
	},
	{
		id: 5,
		slug: 'party-school',
		name: 'Party School',
		categories: ['Game Dev'],
		year: 2026,
		scope: 'Coursework',
		tagline: 'Multiplayer prop-hunt prototype using UE5 and Steam lobbies.',
		visibility: 'public',
		platforms: [windows],
		image: partySchoolThumbnail,
		imageVerticalAlign: 'middle',
		video: '',
		gameEngine: { name: 'Unreal Engine 5', icon: unrealEngine },
		detailLines: [
			'**Role:** Programmer and Designer',
			'**Duration:** 10 Weeks (School Project)',
			'**Team:** 5 Members\\n4 Programmers, 2 Artists'
		],
		supportingIcons: [unrealEngine, diversion],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				'A multiplayer prop-hunt prototype developed over 10 weeks, focusing on network connectivity and multiple engaging core game mechanics.',
			summaryTitle: 'Summary of Work',
			summaryPoints: `
                - **Engineered a robust multiplayer framework** in Unreal Engine 5 using the Advanced Steam Sessions plugin, enabling reliable lobby creation and player connectivity.
                - **Prototyped core prop-hunt mechanics**, programming the logic and systems required for players to disguise themselves, interact with the environment, and navigate the game loop.
                - **Authored comprehensive design documentation**, establishing clear guidelines for mechanics to align the five-person team throughout the development cycle.
            `
		},
		actions: []
	},
	{
		id: 6,
		slug: 'fish-fracas',
		name: 'Fish Fracas',
		categories: ['Game Dev', 'Game Jam'],
		year: 2025,
		scope: 'Game Jam',
		tagline: '48-hour 2D platform fighter where opponents are tied together.',
		visibility: 'public',
		platforms: [itchio, windows],
		image: fishFracasThumbnail,
		imageVerticalAlign: 'middle',
		video: '',
		// video: 'https://www.youtube.com/watch?v=8SB1omi9_B8',
		gameEngine: { name: 'Godot', icon: godot },
		// description: 'A 2D platform fighter where you and your opponent are tied together, made for the 2025 Gamebuilders Game Jam with the theme of "tied/tied".',
		detailLines: [
			'Role: Programmer',
			'Duration: 48 Hours (Game Jam)',
			'Team: 8 Members\\n5 Programmers, 3 Artists'
		],
		supportingIcons: [godot, githubIcon],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				'A 2D platform fighter where you and your opponent are tied together, made for the 2025 Gamebuilders Game Jam with the theme of "tied".',
			summaryTitle: 'Summary of Work',
			summaryPoints: `
                - **Engineered a dynamic 2D rope system** in GDScript to serve as the core physical constraint between players.
                - **Iterated on rope and tension variables** to balance restrictive movement with slingshotty momentum.
                - **Debugged the knockback system**, ensuring functionality under the rope's constraints.
                - **Collaborated in a team of 8** to implement experimental constraints to make a functional gameplay loop.
            `
		},
		actions: [{ label: 'Itch.Io Page', href: 'https://bigspajeti.itch.io/game-jam-tied' }]
	},
	{
		id: 7,
		slug: 'dim-sum',
		name: 'Dim Sum It Up!',
		categories: ['Game Dev', 'Game Jam'],
		year: 2026,
		scope: 'Game Jam',
		tagline: 'Solo 48-hour Godot game about maximizing your dim sum score.',
		visibility: 'public',
		platforms: [itchio, windows],
		image: dimSumThumbnail,
		imageVerticalAlign: 'middle',
		video: '',
		gameEngine: { name: 'Godot', icon: godot },
		detailLines: [
			'Role: Programmer and Designer',
			'Duration: 48 Hours (Game Jam)',
			'Team: 1 Member (Me)'
		],
		supportingIcons: [godot, githubIcon],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				'A simple game about maximizing your dim sum score, made for the AAPI Heritage Game Jam 2026.',
			summaryTitle: 'Summary of Work',
			summaryPoints: `
                - **Engineered a simple 2D game** in GDScript, implementing a scoring system and basic player controls.
            `
		},
		actions: [{ label: 'Itch.Io Page', href: 'https://idioticicecube.itch.io/dim-sum-it-up' }]
	},
	{
		id: 8,
		slug: 'sinners-of-ephemeron',
		name: 'Sinners of Ephemeron',
		categories: ['Design'],
		year: 2026,
		scope: 'Practicum',
		tagline: 'PvPvE extraction shooter concept and GDD pitched at Gen.G.',
		visibility: 'public',
		platforms: [windows],
		image: sinnersThumbnail,
		imageVerticalAlign: 'middle',
		video: '',
		gameEngine: null,
		detailLines: [
			'**Role:** Game Design Practicum Trainee',
			'**Duration:** Jul 2026 – Aug 2026\\nGen.G Design Practicum (Seoul, South Korea)',
			'**Team:** 6 Members\\nTeam Gen.G - Dangels (Horizontal Design Team)'
		],
		supportingIcons: [],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				'A PC-first, first-person PvPvE extraction shooter concept and Game Design Document created during the Gen.G Game Design Practicum in Seoul, South Korea. Players form three-player squads in Ephemeron, wielding Seven Deadly Sins class items while balancing power against an escalating Corruption risk system.',
			summaryTitle: 'Summary of Work',
			summaryPoints: `
                - **Served as the primary communicative glue** for a 6-person horizontal team, facilitating teamwork, mediating creative discussions, and building consensus to keep design decisions moving forward.
                - **Populated the Game Design Document (GDD)** with the team's market research, synthesizing competitor benchmarks across ARC Raiders, Marathon, Escape from Tarkov, Hunt: Showdown 1896, Destiny 2, and Apex Legends to ground our design direction.
                - **Aligned gameplay concepts with target audience preferences**, helping translate market insights into clear design pillars, target player profiles, and the core Seven Deadly Sins + Corruption risk-reward hook.
                - **Pitched the unified game concept and design pillars** to live audiences and Gen.G C-suite executives, clearly communicating the team's creative vision.
            `
		},
		actions: [
			{
				label: 'Presentation Slideshow',
				href: 'https://canva.link/8sqh3j69u94o8eb'
			},
			{
				label: 'Design Document',
				href: '/Sinners_GDD.pdf'
			}
		]
	},
	{
		id: 9,
		slug: 'the-wizards-tower',
		name: "The Wizard's Tower",
		categories: ['VR', 'Game Dev'],
		year: 2026,
		scope: 'Coursework',
		tagline: '3-room VR escape room built with Unity XR Interactables.',
		visibility: 'public',
		platforms: [oculus],
		image: wizardsThumbnail,
		imageVerticalAlign: 'middle',
		images: [
			'/project-pics/WizardsTower1.png',
			'/project-pics/WizardsTower2.png',
			'/project-pics/WizardsTower3.png',
			'/project-pics/WizardsTower4.png'
		],
		video: '',
		gameEngine: { name: 'Unity', icon: unity },
		detailLines: [
			'**Role:** Programmer and Designer',
			'**Duration:** September 2026',
			'**Team:** 3 Members'
		],
		supportingIcons: [githubIcon, unity],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				"A 3-room VR escape room game made in Unity. Players must find clues, solve riddles, and complete puzzles to escape the Wizard's Tower (and potentially save their sibling along the way).",
			summaryTitle: 'Project Summary',
			summaryPoints: `
                - **Designed and Implemented** the first level of a VR escape room in Unity.
                - **Programmed** game mechanics and XR interactables using Unity C#.
				- **Utilized** audio assets and particle effects to create visual and auditory cues for players to solve puzzles.
            `
		},
		actions: [
			{
				label: 'GitHub',
				href: 'https://github.com/TheOneAndOlee/MP1B-Wizard-Tower'
			},
			{
				label: 'Itch.io',
				href: 'https://idioticicecube.itch.io/the-wizards-tower'
			}
		]
	},
	{
		id: 10,
		slug: 'magic-garden',
		name: 'The Magic Garden',
		categories: ['VR', 'Game Dev'],
		year: 2026,
		scope: 'Coursework',
		tagline: 'VR simulation featuring building placement, research, and repair systems.',
		visibility: 'public',
		platforms: [oculus],
		image: magicGardenThumbnail,
		imageVerticalAlign: 'middle',
		images: [
			'/project-pics/MagicGarden1.png',
			'/project-pics/MagicGarden2.png',
			'/project-pics/MagicGarden3.png',
			'/project-pics/MagicGarden4.png'
		],
		video: '',
		gameEngine: { name: 'Unity', icon: unity },
		detailLines: [
			'**Role:** Programmer and Designer',
			'**Duration:** October 2026',
			'**Team:** 4 Members'
		],
		supportingIcons: [githubIcon, unity],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				'An VR simulation game made in Unity, where you grow seeds to help the world prosper, learn, research, and defend itself.',
			summaryTitle: 'Project Summary',
			summaryPoints: `
                - **Designed and Implemented** a building placement system using Unity's XR Interaction Toolkit.
                - **Designed and Implemented** a research system, allowing players to research new military buildings.
                - **Designed and Implemented** a building health system, allowing players to repair buildings and see their health.
				- **Utilized** particle systems to indicate when buildings are damaged.
            `
		},
		actions: [
			{
				label: 'GitHub',
				href: 'https://github.com/TheOneAndOlee/MP2---Magic-Garden-Sim'
			},
			{
				label: 'Itch.io',
				href: 'https://idioticicecube.itch.io/mp-2-the-magic-garden'
			}
		]
	},
	{
		id: 11,
		slug: 'seven-seats',
		name: 'Seven Seats',
		categories: ['VR', 'Game Dev'],
		featuredRank: 4,
		year: 2026,
		scope: 'Coursework',
		tagline: 'VR fishing and cooking adventure with day-night loop and ship upgrades.',
		visibility: 'public',
		platforms: [oculus],
		image: sevenSeatsThumbnail,
		imageVerticalAlign: 'middle',
		images: [
			'/project-pics/SevenSeats1.png',
			'/project-pics/SevenSeats2.png',
			'/project-pics/SevenSeats3.png'
		],
		video: '',
		gameEngine: { name: 'Unity', icon: unity },
		detailLines: [
			'**Role:** Programmer and Designer',
			'**Duration:** November - December 2026',
			'**Team:** 6 Members'
		],
		supportingIcons: [githubIcon, unity],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				'An VR fishing/cooking game made in Unity. Become the best fisher-pirate-chef in the world, upgrade your ship, plunder locals, and sail the high seas!',
			summaryTitle: 'Project Summary',
			summaryPoints: `
                - **Implemented** a day-night cycle, enabling different teammate's gameplay mechanics during day and night.
				- **Designed and implemented** a end of day menu, displaying stats like Stardew Valley and giving the player a nightly score.
				- **Implemented and connected** an upgrade menu to the end of day menu and other teammate's gameplay mechanics, allowing players to upgrade their ship and fishing equipment. 
				- **Designed and implemented** a settings menu, allowing players to set their height in VR, enable high constrast mode, set text size, and enable a simpler font.
				- **Utilized** particle systems and audio cues to provide feedback to the player's inputs. 
			`
		},
		actions: [
			{
				label: 'GitHub',
				href: 'https://github.com/Happy-Duck/CS417_OpenProject'
			},
			{
				label: 'Itch.io',
				href: 'https://ryqshaw.itch.io/seven-seats'
			}
		]
	},
	{
		id: 12,
		slug: 'tempo',
		name: 'Tempo',
		categories: ['Software'],
		year: 2026,
		scope: 'Personal Project',
		tagline: 'A developer-oriented productivity app with Git, Diversion, and AI integration',
		visibility: 'public',
		platforms: [windows],
		image: tempoThumbnail,
		imageVerticalAlign: 'middle',
		images: [
			'/project-pics/Tempo1.png',
			'/project-pics/Tempo2.png'
		],
		video: '',
		gameEngine: { name: 'Antigravity', icon: antigravity },
		detailLines: [
			'**Role:** Solo Developer',
			'**Duration:** 2026 - Present',
			'**Team:** Just me'
		],
		supportingIcons: [diversion, githubIcon, antigravity],
		content: {
			introductionTitle: 'Project Introduction',
			introduction:
				'An app for developers that integrates Git, Diversion, and AI to streamline development workflows.',
			summaryTitle: 'Project Summary',
			summaryPoints: `
				- **Directed development** of an entirely LLM-implemented productivity app built to reduce context-switching overwhelm through a local-first "Where You Left Off" brief, focused task management, and Git and Diversion integration.
				- **Wrote** milestone-driven implementation specs and guardrails to guide agents across a Python/FastAPI, SQLite, React/TypeScript, and pywebview stack.
				- **Designed and experimented** with a 4-role agent workflow (Primary Programmer, QA Tester, Accessibility Expert, and Cleanup Programmer), defining explicit responsibilities and handoff formats.
				- **Configured** frontend, React, and accessibility skills (skills-lock.json) along with custom UX and anti-clutter rules to improve agent output quality.
			`
		},
		actions: [
			{
				label: 'GitHub',
				href: 'https://github.com/TheOneAndOlee/Tempo'
			}
		]

	}
];

/** @type {import('$lib/types').Project[]} */
export const projects = projectList.map((project) => ({
	...project,
	categories: /** @type {import('$lib/types').ProjectCategory[]} */ (project.categories ?? []),
	visibility: /** @type {import('$lib/types').ProjectVisibility} */ (
		project.visibility ?? 'public'
	),
	imageVerticalAlign: /** @type {import('$lib/types').ImageVerticalAlign | undefined} */ (
		project.imageVerticalAlign
	),
	detailImageOrientation: /** @type {import('$lib/types').DetailImageOrientation | undefined} */ (
		project.detailImageOrientation
	),
	darkModeInvertedIcons: darkModeInvertedProjectDescriptionIcons,
	actions: /** @type {import('$lib/types').ProjectAction[]} */ (
		(project.actions ?? []).filter((action) => 'label' in action && Boolean(action.label))
	),
	content: project.content
		? {
				...project.content,
				summaryPoints: normalizeSummaryPoints(project.content.summaryPoints)
			}
		: project.content,
	link: `/projects/${project.slug}`
}));

export const publicProjects = projects.filter((project) => project.visibility !== 'pending');
