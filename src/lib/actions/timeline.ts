const TIMELINE_ITEM_SELECTOR = '[data-timeline-item]';

function getDotCenterY(rect: DOMRect): number {
	return rect.top + Math.min(rect.height / 2, 12);
}

export function timeline(node: HTMLElement) {
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const revealContainer = node.closest<HTMLElement>('[data-reveal]');
	let animationFrame = 0;
	let resizeObserver: ResizeObserver | undefined;

	function getItems(): HTMLElement[] {
		return Array.from(node.querySelectorAll<HTMLElement>(TIMELINE_ITEM_SELECTOR));
	}

	function syncTrackGeometry(items: HTMLElement[]): { start: number; end: number } | null {
		if (items.length === 0) {
			node.style.setProperty('--timeline-line-height', '0px');
			return null;
		}

		const nodeRect = node.getBoundingClientRect();
		const firstRect = items[0].getBoundingClientRect();
		const lastRect = items[items.length - 1].getBoundingClientRect();
		const start = getDotCenterY(firstRect);
		const end = getDotCenterY(lastRect);
		const lineTop = Math.max(0, start - nodeRect.top);
		const lineHeight = items.length > 1 ? Math.max(0, end - start) : 0;

		node.style.setProperty('--timeline-line-top', `${lineTop.toFixed(1)}px`);
		node.style.setProperty('--timeline-line-height', `${lineHeight.toFixed(1)}px`);

		return { start, end };
	}

	function revealAll(items: HTMLElement[]) {
		syncTrackGeometry(items);
		node.style.setProperty('--timeline-progress', '1');
		items.forEach((item) => (item.dataset.timelineVisible = 'true'));
	}

	function getEffectiveReadingLine(): number {
		const viewportHeight = window.innerHeight;
		const baseReadingLine = viewportHeight * 0.78;
		const bottomZone = Math.max(1, viewportHeight - baseReadingLine);
		const maxScrollY = Math.max(0, document.documentElement.scrollHeight - viewportHeight);
		const rawRemaining = Math.max(0, maxScrollY - Math.max(0, window.scrollY));
		const remainingScroll = rawRemaining <= 2 ? 0 : rawRemaining;
		const bottomProgress = 1 - Math.min(1, remainingScroll / bottomZone);

		return baseReadingLine + bottomZone * bottomProgress;
	}

	function update() {
		animationFrame = 0;
		const items = getItems();

		if (reducedMotion.matches || items.length === 0) {
			revealAll(items);
			return;
		}

		const geometry = syncTrackGeometry(items);
		if (!geometry) {
			return;
		}

		const readingLine = getEffectiveReadingLine();
		const { start, end } = geometry;
		const progress =
			items.length === 1
				? readingLine >= start
					? 1
					: 0
				: Math.min(1, Math.max(0, (readingLine - start) / Math.max(1, end - start)));

		node.style.setProperty('--timeline-progress', progress.toFixed(3));

		items.forEach((item) => {
			if (getDotCenterY(item.getBoundingClientRect()) <= readingLine) {
				item.dataset.timelineVisible = 'true';
			}
		});
	}

	function scheduleUpdate() {
		if (!animationFrame) {
			animationFrame = window.requestAnimationFrame(update);
		}
	}

	window.addEventListener('scroll', scheduleUpdate, { passive: true });
	window.addEventListener('resize', scheduleUpdate, { passive: true });
	reducedMotion.addEventListener('change', scheduleUpdate);
	revealContainer?.addEventListener('transitionend', scheduleUpdate);

	if (typeof ResizeObserver !== 'undefined') {
		resizeObserver = new ResizeObserver(scheduleUpdate);
		resizeObserver.observe(node);
		resizeObserver.observe(document.documentElement);
	}

	scheduleUpdate();

	return {
		destroy() {
			window.removeEventListener('scroll', scheduleUpdate);
			window.removeEventListener('resize', scheduleUpdate);
			reducedMotion.removeEventListener('change', scheduleUpdate);
			revealContainer?.removeEventListener('transitionend', scheduleUpdate);
			resizeObserver?.disconnect();
			window.cancelAnimationFrame(animationFrame);
		}
	};
}
