<script lang="ts">
	import { onMount } from 'svelte';
	import { reveal } from '$lib/actions/reveal';
	import FeaturedProjects from '$lib/components/FeaturedProjects.svelte';
	import Header from '$lib/components/Header.svelte';
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import ProjectControls, {
		type CategoryFilter,
		type ProjectsViewMode
	} from '$lib/components/ProjectControls.svelte';
	import ProjectIndex from '$lib/components/ProjectIndex.svelte';
	import { colors } from '$lib/data/colors';
	import { publicProjects } from '$lib/data/projects.js';
	import { PROJECT_CATEGORIES, type ProjectCategory } from '$lib/types';

	const { TextWhite, BackgroundBlack, AccentGold } = colors;
	const pageStyle = `background-color: ${BackgroundBlack}; color: ${TextWhite};`;
	const headingStyle = `color: ${TextWhite};`;
	const cardBorderStyle = `border-color: ${AccentGold};`;

	let selectedCategory = $state<CategoryFilter>('All');
	let viewMode = $state<ProjectsViewMode>('grid');

	const featuredProjects = $derived(
		publicProjects
			.filter((project) => typeof project.featuredRank === 'number')
			.sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))
	);

	const filteredProjects = $derived(
		selectedCategory === 'All'
			? publicProjects
			: publicProjects.filter((project) =>
					project.categories.includes(selectedCategory as ProjectCategory)
				)
	);

	const viewKey = $derived(`${viewMode}-${selectedCategory}`);

	function isProjectCategory(value: string): value is ProjectCategory {
		return (PROJECT_CATEGORIES as readonly string[]).includes(value);
	}

	function syncQueryParams(): void {
		if (typeof window === 'undefined') {
			return;
		}

		const url = new URL(window.location.href);

		if (selectedCategory === 'All') {
			url.searchParams.delete('category');
		} else {
			url.searchParams.set('category', selectedCategory);
		}

		if (viewMode === 'grid') {
			url.searchParams.delete('view');
		} else {
			url.searchParams.set('view', viewMode);
		}

		window.history.replaceState(window.history.state, '', url);
	}

	function handleCategoryChange(next: CategoryFilter): void {
		selectedCategory = next;
		syncQueryParams();
	}

	function handleViewModeChange(next: ProjectsViewMode): void {
		viewMode = next;
		syncQueryParams();
	}

	onMount(() => {
		const params = new URLSearchParams(window.location.search);
		const categoryParam = params.get('category');
		const viewParam = params.get('view');

		if (categoryParam && isProjectCategory(categoryParam)) {
			selectedCategory = categoryParam;
		}

		if (viewParam === 'grid' || viewParam === 'index') {
			viewMode = viewParam;
		}
	});
</script>

<svelte:head>
	<title>My Work | Osmond Lee</title>
</svelte:head>

<div class="min-h-screen" style={pageStyle}>
	<Header />

	<main class="flex flex-col items-center pt-8 pb-20">
		<h1
			class="page-title mb-12 text-4xl font-normal md:mb-16 md:text-5xl lg:text-6xl"
			style={headingStyle}
		>
			My Work
		</h1>

		<div class="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 sm:px-8 lg:px-12">
			{#if featuredProjects.length > 0}
				<div data-reveal use:reveal>
					<FeaturedProjects projects={featuredProjects} />
				</div>
			{/if}

			<section aria-labelledby="all-work-heading" class="flex flex-col gap-6">
				<div>
					<h2 id="all-work-heading" class="text-2xl font-normal sm:text-3xl">All Work</h2>
					<!-- <p class="mt-1 text-sm opacity-75">
						Browse everything by discipline or switch to the compact index view.
					</p> -->
				</div>

				<ProjectControls
					projects={publicProjects}
					{selectedCategory}
					{viewMode}
					onCategoryChange={handleCategoryChange}
					onViewModeChange={handleViewModeChange}
				/>

				{#key viewKey}
					<div class="projects-transition">
						{#if filteredProjects.length === 0}
							<p class="py-12 text-center text-sm opacity-75">
								No projects match the "{selectedCategory}" category yet.
							</p>
						{:else if viewMode === 'grid'}
							<div class="overflow-hidden">
								<div class="-mr-0.5 -mb-0.5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
									{#each filteredProjects as project, index (project.id)}
										<div
											class="grid-item-enter border-r-0 border-b-2 border-solid p-6 md:border-r-2 lg:p-7"
											style={`${cardBorderStyle} --item-delay: ${Math.min(index * 25, 150)}ms;`}
										>
											<ProjectCard
												name={project.name}
												platforms={project.platforms}
												image={project.image}
												imageVerticalAlign={project.imageVerticalAlign}
												gameEngine={project.gameEngine}
												link={project.link}
												categories={project.categories}
												year={project.year}
												scope={project.scope}
												featured={typeof project.featuredRank === 'number'}
											/>
										</div>
									{/each}
								</div>
							</div>
						{:else}
							<ProjectIndex projects={filteredProjects} />
						{/if}
					</div>
				{/key}
			</section>
		</div>
	</main>
</div>

<style>
	.projects-transition {
		animation: view-enter 220ms cubic-bezier(0.16, 1, 0.3, 1) both;
	}

	.grid-item-enter {
		animation: item-enter 260ms cubic-bezier(0.16, 1, 0.3, 1) var(--item-delay, 0ms) both;
	}

	@keyframes view-enter {
		from {
			opacity: 0;
			transform: translateY(0.45rem);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes item-enter {
		from {
			opacity: 0;
			transform: translateY(0.35rem);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
</style>
