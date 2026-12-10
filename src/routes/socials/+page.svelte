<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import Header from '$lib/components/Header.svelte';
	import ContactButton from '$lib/components/ContactButton.svelte';
	import { colors } from '$lib/data/colors';
	import type { ContactItem } from '$lib/types';

	const { TextWhite, BackgroundBlack } = colors;
	const pageStyle = `background-color: ${BackgroundBlack}; color: ${TextWhite};`;
	const headingStyle = `color: ${TextWhite};`;

	const contacts: ContactItem[] = [
		{ name: 'GitHub', icon: '/socials/github.png', link: 'https://github.com/TheOneAndOlee' },
		{ name: 'LinkedIn', icon: '/socials/LinkedIn.png', link: 'https://linkedin.com/in/toao' },
		{ name: 'Itch.io', icon: '/platforms/ItchioDark.svg', link: 'https://idioticicecube.itch.io' },
		{ name: 'Email', icon: '/socials/email.png', link: 'mailto:toaodeveloper@gmail.com' }
	];
</script>

<svelte:head>
	<title>Socials | Osmond Lee</title>
</svelte:head>

<div class="min-h-screen" style={pageStyle}>
	<Header />

	<main class="flex flex-col items-center pt-8 pb-16">
		<h1
			class="page-title mb-12 text-4xl font-normal md:mb-16 md:text-5xl lg:text-6xl"
			style={headingStyle}
		>
			Socials
		</h1>

		<div class="w-full px-4 sm:px-8 md:px-12 lg:px-[15%] xl:px-[20%]">
			<div class="grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-10 lg:grid-cols-4 lg:gap-6 xl:gap-8">
				{#each contacts as contact, index (contact.name)}
					<div data-reveal use:reveal={{ delay: index * 80 }}>
						<ContactButton name={contact.name} icon={contact.icon} link={contact.link} />
					</div>
				{/each}
			</div>
		</div>
	</main>
</div>
