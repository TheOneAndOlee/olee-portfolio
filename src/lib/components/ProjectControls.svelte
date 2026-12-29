<script lang="ts">
	import { colors } from '$lib/data/colors';
	import { PROJECT_CATEGORIES, type Project, type ProjectCategory } from '$lib/types';

	export type CategoryFilter = 'All' | ProjectCategory;
	export type ProjectsViewMode = 'grid' | 'index';

	interface Props {
		projects: Project[];
		selectedCategory: CategoryFilter;
		viewMode: ProjectsViewMode;
		onCategoryChange: (next: CategoryFilter) => void;
		onViewModeChange: (next: ProjectsViewMode) => void;
	}

	let { projects, selectedCategory, viewMode, onCategoryChange, onViewModeChange }: Props =
		$props();

	const { AccentGold } = colors;
	const borderStyle = `border-color: ${AccentGold};`;

	const categoryCounts = $derived.by(() => {
		const counts: Record<ProjectCategory, number> = {
			'Game Dev': 0,
			VR: 0,
			Mobile: 0,
			Software: 0,
			Design: 0,
			'Game Jam': 0
		};
		for (const project of projects) {
			for (const category of project.categories) {
				counts[category] = (counts[category] ?? 0) + 1;
			}
		}
		return counts;
	});

	const visibleCategories = $derived(
		PROJECT_CATEGORIES.filter((category) => categoryCounts[category] > 0)
	);
</script>

<div
	class="flex flex-col gap-4 border-b-2 pb-4 sm:flex-row sm:items-end sm:justify-between"
	style={borderStyle}
>
	<div
		class="flex flex-wrap items-center gap-2"
		role="group"
		aria-label="Filter projects by category"
	>
		<button
			type="button"
			class="filter-chip border px-3 py-1.5 text-xs sm:text-sm"
			class:active={selectedCategory === 'All'}
			aria-pressed={selectedCategory === 'All'}
			onclick={() => onCategoryChange('All')}
		>
			All <span class="opacity-70">({projects.length})</span>
		</button>

		{#each visibleCategories as category (category)}
			<button
				type="button"
				class="filter-chip border px-3 py-1.5 text-xs sm:text-sm"
				class:active={selectedCategory === category}
				aria-pressed={selectedCategory === category}
				onclick={() => onCategoryChange(category)}
			>
				{category} <span class="opacity-70">({categoryCounts[category]})</span>
			</button>
		{/each}
	</div>

	<div
		class="inline-flex shrink-0 self-start border sm:self-auto"
		style={borderStyle}
		role="group"
		aria-label="Project display mode"
	>
		<button
			type="button"
			class="mode-btn px-3 py-1.5 text-xs tracking-wide uppercase"
			class:active={viewMode === 'grid'}
			aria-pressed={viewMode === 'grid'}
			onclick={() => onViewModeChange('grid')}
		>
			Grid
		</button>
		<button
			type="button"
			class="mode-btn border-l px-3 py-1.5 text-xs tracking-wide uppercase"
			style={borderStyle}
			class:active={viewMode === 'index'}
			aria-pressed={viewMode === 'index'}
			onclick={() => onViewModeChange('index')}
		>
			Index
		</button>
	</div>
</div>

<style>
	.filter-chip {
		cursor: pointer;
		border-color: color-mix(in srgb, var(--color-text) 30%, transparent);
		background-color: transparent;
		color: var(--color-text);
		transition:
			background-color 150ms ease-in-out,
			border-color 150ms ease-in-out,
			color 150ms ease-in-out,
			transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
	}

	.filter-chip:hover {
		border-color: var(--color-accent);
		background-color: color-mix(in srgb, var(--color-accent) 16%, transparent);
		transform: translateY(-1px);
	}

	.filter-chip.active {
		border-color: var(--color-accent);
		background-color: var(--color-accent);
		color: #1c1e1e;
	}

	.mode-btn {
		cursor: pointer;
		background-color: transparent;
		color: var(--color-text);
		transition:
			background-color 150ms ease-in-out,
			color 150ms ease-in-out;
	}

	.mode-btn:hover {
		background-color: color-mix(in srgb, var(--color-accent) 18%, transparent);
	}

	.mode-btn.active {
		background-color: var(--color-accent);
		color: #1c1e1e;
	}
</style>
