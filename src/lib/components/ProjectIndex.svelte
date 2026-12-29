<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Pathname } from '$app/types';
	import { colors } from '$lib/data/colors';
	import type { Project } from '$lib/types';

	interface Props {
		projects: Project[];
	}

	let { projects }: Props = $props();

	let activeProjectId = $state<number | null>(null);

	const previewProject = $derived(
		projects.find((project) => project.id === activeProjectId) ?? projects[0] ?? null
	);

	const { AccentGold } = colors;
	const borderStyle = `border-color: ${AccentGold};`;
</script>

<div class="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
	<div class="w-full overflow-x-auto">
		<table class="index-table w-full border-collapse text-left">
			<thead>
				<tr class="border-b-2 text-xs tracking-wide uppercase opacity-70" style={borderStyle}>
					<th scope="col" class="py-3 pr-4 font-normal">Year</th>
					<th scope="col" class="py-3 pr-4 font-normal">Project</th>
					<th scope="col" class="hidden py-3 pr-4 font-normal sm:table-cell">Categories</th>
					<th scope="col" class="hidden py-3 pr-4 font-normal md:table-cell">Scope</th>
					<th scope="col" class="hidden py-3 font-normal xl:table-cell">Tech</th>
				</tr>
			</thead>
			<tbody>
				{#each projects as project (project.id)}
					<tr
						class="index-row relative border-b transition-colors"
						class:is-active={previewProject?.id === project.id}
						style={borderStyle}
						onmouseenter={() => (activeProjectId = project.id)}
						onfocusin={() => (activeProjectId = project.id)}
					>
						<td class="py-4 pr-4 align-top text-sm whitespace-nowrap opacity-75">
							{project.year ?? '—'}
						</td>
						<td class="py-4 pr-4 align-top">
							<a
								href={resolve(project.link as Pathname)}
								class="row-link text-base font-normal sm:text-lg"
							>
								{project.name}
							</a>
							{#if project.tagline}
								<p class="mt-1 max-w-xl text-xs leading-relaxed opacity-75 sm:text-sm">
									{project.tagline}
								</p>
							{/if}
							<div class="mt-2 flex flex-wrap gap-1.5 sm:hidden">
								{#each project.categories as category (category)}
									<span class="mini-tag border px-1.5 py-0.5 text-[11px] leading-tight">
										{category}
									</span>
								{/each}
							</div>
						</td>
						<td class="hidden py-4 pr-4 align-top sm:table-cell">
							<div class="flex flex-wrap gap-1.5">
								{#each project.categories as category (category)}
									<span class="mini-tag border px-2 py-0.5 text-xs leading-tight whitespace-nowrap">
										{category}
									</span>
								{/each}
							</div>
						</td>
						<td
							class="hidden py-4 pr-4 align-top text-sm whitespace-nowrap opacity-80 md:table-cell"
						>
							{project.scope ?? '—'}
						</td>
						<td class="hidden py-4 align-top text-sm whitespace-nowrap opacity-80 xl:table-cell">
							{project.gameEngine?.name ?? 'Design Doc'}
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	{#if previewProject}
		<aside class="hidden lg:block" aria-label="Selected project preview">
			<div class="sticky top-28 border-2 p-3" style={borderStyle}>
				<a
					href={resolve(previewProject.link as Pathname)}
					class="block aspect-video w-full overflow-hidden border"
					style={`${borderStyle} background-color: var(--color-control-bg);`}
				>
					{#if previewProject.image}
						<img
							src={previewProject.image}
							alt={previewProject.name}
							class={`h-full w-full ${
								previewProject.detailImageOrientation === 'portrait'
									? 'object-contain p-2'
									: 'object-cover'
							}`}
						/>
					{/if}
				</a>
				<div class="mt-3 space-y-1.5">
					<p class="text-base leading-tight">{previewProject.name}</p>
					{#if previewProject.tagline}
						<p class="text-xs leading-relaxed opacity-80">{previewProject.tagline}</p>
					{/if}
					<a
						href={resolve(previewProject.link as Pathname)}
						class="preview-link inline-block pt-1 text-xs"
					>
						Open project →
					</a>
				</div>
			</div>
		</aside>
	{/if}
</div>

<style>
	.index-row {
		border-bottom-color: color-mix(in srgb, var(--color-accent) 45%, transparent);
	}

	.index-row:hover,
	.index-row.is-active {
		background-color: color-mix(in srgb, var(--color-accent) 10%, transparent);
	}

	.row-link {
		text-decoration: none;
	}

	.row-link::after {
		position: absolute;
		inset: 0;
		content: '';
	}

	.row-link:hover,
	.row-link:focus-visible {
		text-decoration: underline;
		text-decoration-color: var(--color-accent);
		text-decoration-thickness: 2px;
		text-underline-offset: 0.16em;
	}

	.mini-tag {
		border-color: color-mix(in srgb, var(--color-text) 28%, transparent);
		color: var(--color-text);
	}

	.preview-link {
		text-decoration: underline;
		text-decoration-color: var(--color-accent);
		text-decoration-thickness: 2px;
		text-underline-offset: 0.2em;
	}
</style>
