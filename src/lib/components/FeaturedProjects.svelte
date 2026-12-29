<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Pathname } from '$app/types';
	import { colors } from '$lib/data/colors';
	import type { ImageVerticalAlign, Project } from '$lib/types';

	interface Props {
		projects: Project[];
	}

	let { projects }: Props = $props();

	const { AccentGold } = colors;
	const borderStyle = `border-color: ${AccentGold};`;

	const objectPositionClassByAlign: Record<ImageVerticalAlign, string> = {
		top: 'object-top',
		middle: 'object-center',
		bottom: 'object-bottom'
	};

	function getObjectPosition(align: unknown): string {
		if (align === 'top' || align === 'bottom' || align === 'middle') {
			return objectPositionClassByAlign[align];
		}

		return objectPositionClassByAlign.middle;
	}

	function getBentoSpanClass(index: number): string {
		// Balanced 2-row asymmetric bento for 4 featured projects: 7/5 then 5/7.
		const pattern = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];
		return pattern[index % pattern.length];
	}
</script>

<section aria-labelledby="featured-heading" class="w-full">
	<div class="mb-6 border-b-2 pb-3" style={borderStyle}>
		<h2 id="featured-heading" class="text-2xl font-normal sm:text-3xl">Featured Work</h2>
		<!-- <p class="mt-1 text-sm opacity-75">
			Highlights across VR, mobile software, and game development.
		</p> -->
	</div>

	<div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
		{#each projects as project, index (project.id)}
			{@const isWide = index % 4 === 0 || index % 4 === 3}
			<article
				class={`bento-card group relative flex flex-col overflow-hidden border-2 ${getBentoSpanClass(index)}`}
				style={borderStyle}
			>
				<a
					href={resolve(project.link as Pathname)}
					aria-label={`View ${project.name} project`}
					class={`media-slot relative block w-full overflow-hidden border-b-2 ${
						isWide
							? 'aspect-video lg:aspect-[16/8.5]'
							: 'aspect-video lg:aspect-auto lg:h-[16.5rem]'
					}`}
					style={`${borderStyle} background-color: var(--color-control-bg);`}
				>
					{#if project.image}
						<img
							src={project.image}
							alt={project.name}
							class={`bento-image block h-full w-full ${
								project.detailImageOrientation === 'portrait'
									? 'object-contain p-3'
									: 'object-cover'
							} ${getObjectPosition(project.imageVerticalAlign)}`}
						/>
					{/if}

					{#if project.gameEngine?.icon}
						<span class="engine-badge absolute right-3 bottom-3 px-2 py-1">
							<img
								src={project.gameEngine.icon}
								alt={project.gameEngine.name}
								title={project.gameEngine.name}
								class="h-8 w-auto object-contain sm:h-9"
							/>
						</span>
					{/if}
				</a>

				<div class="flex flex-1 flex-col gap-2.5 p-5 sm:p-6">
					<div class="flex items-start justify-between gap-3">
						<div class="min-w-0">
							<a
								href={resolve(project.link as Pathname)}
								class="featured-title text-xl leading-tight font-normal sm:text-2xl"
							>
								{project.name}
							</a>
							{#if project.scope || project.year}
								<p class="mt-0.5 text-xs opacity-70">
									{#if project.scope && project.year}
										{project.scope} · {project.year}
									{:else if project.year}
										{project.year}
									{:else}
										{project.scope}
									{/if}
								</p>
							{/if}
						</div>

						{#if project.platforms.length > 0}
							<div class="flex shrink-0 items-center gap-1.5 pt-0.5">
								{#each project.platforms as platform (platform)}
									<img
										src={platform}
										alt="platform"
										class="invertible-image h-5 w-5 object-contain"
									/>
								{/each}
							</div>
						{/if}
					</div>

					{#if project.tagline}
						<p class="text-sm leading-relaxed opacity-85">{project.tagline}</p>
					{/if}

					<div class="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
						<div class="flex flex-wrap items-center gap-1.5">
							{#each project.categories as category (category)}
								<span class="category-chip border px-2 py-0.5 text-xs leading-tight">
									{category}
								</span>
							{/each}
						</div>

						<a href={resolve(project.link as Pathname)} class="view-link text-sm">
							View project →
						</a>
					</div>
				</div>
			</article>
		{/each}
	</div>
</section>

<style>
	.bento-card {
		background-color: var(--color-bg);
		transition:
			box-shadow 260ms cubic-bezier(0.16, 1, 0.3, 1),
			transform 260ms cubic-bezier(0.16, 1, 0.3, 1);
	}

	.bento-card:hover,
	.bento-card:focus-within {
		box-shadow: 0.4rem 0.4rem 0 color-mix(in srgb, var(--color-accent) 72%, transparent);
		transform: translate(-0.2rem, -0.2rem);
	}

	.bento-image {
		transition: transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
	}

	.bento-card:hover .bento-image {
		transform: scale(1.025);
	}

	.category-chip {
		border-color: color-mix(in srgb, var(--color-text) 28%, transparent);
		color: var(--color-text);
	}

	.view-link {
		text-decoration: underline;
		text-decoration-color: var(--color-accent);
		text-decoration-thickness: 2px;
		text-underline-offset: 0.2em;
		white-space: nowrap;
	}

	.featured-title:hover {
		text-decoration: underline;
		text-decoration-color: var(--color-accent);
		text-decoration-thickness: 2px;
		text-underline-offset: 0.16em;
	}
</style>
