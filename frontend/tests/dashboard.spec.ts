import { test, expect } from './fixtures/test-fixtures';
import { waitForPageReady, VIEWPORTS } from './helpers/page-utils';

const GAP_CELL = 'td:nth-child(5)';
const LEAGUE_NAME = 'FPL League';

// =============================================================================
// Dashboard Page Tests
// =============================================================================

test.describe('Dashboard - Responsive Layout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForPageReady(page);
  });

  test('renders without horizontal overflow', async ({ page }) => {
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 5);
  });

  test('page title is correct', async ({ page }) => {
    await expect(page).toHaveTitle(LEAGUE_NAME);
    const manifest = await page.request.get('/site.webmanifest');
    expect(await manifest.json()).toMatchObject({ name: LEAGUE_NAME, short_name: LEAGUE_NAME });
  });

  test('header is visible', async ({ page }) => {
    const header = page.locator('header');
    await expect(header).toBeVisible();
  });

  test('hamburger menu button is visible', async ({ page }) => {
    const menuButton = page.locator('button[aria-label*="menu"]');
    await expect(menuButton).toBeVisible();
  });
});

test.describe('Dashboard - Mobile', () => {
  test.use({ viewport: VIEWPORTS.MOBILE });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForPageReady(page);
  });

  test('no horizontal overflow on mobile', async ({ page }) => {
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 5);
  });

  test('app container has no mobile padding', async ({ page }) => {
    const appPadding = await page.locator('div.app').evaluate((el) => {
      return window.getComputedStyle(el).padding;
    });
    expect(appPadding).toBe('0px');
  });

  test('header displays logo', async ({ page }) => {
    const logo = page.locator('[class*="logo"]');
    await expect(logo).toBeVisible();
    await expect(logo).toContainText(LEAGUE_NAME);
  });

  test('hamburger menu opens and closes', async ({ page }) => {
    const menuButton = page.locator('button[aria-label*="menu"]');
    const nav = page.locator('nav[class*="nav"]');

    // Menu should be hidden initially
    await expect(nav).not.toBeVisible();

    // Open menu
    await menuButton.click();
    await expect(nav).toBeVisible();

    await expect(nav.getByRole('link', { name: 'Analytics', exact: true })).toHaveCount(0);
    await expect(nav.getByRole('link', { name: 'Roadmap', exact: true })).toHaveCount(0);
    await expect(nav.getByRole('link', { name: "What's New", exact: true })).toHaveCount(0);
    await expect(page.getByTestId('release-notification')).toHaveCount(0);

    // Close menu
    await menuButton.click();
    await expect(nav).not.toBeVisible();
  });

  test('menu closes when clicking outside', async ({ page }) => {
    const menuButton = page.locator('button[aria-label*="menu"]');
    const nav = page.locator('nav[class*="nav"]');

    // Open menu
    await menuButton.click();
    await expect(nav).toBeVisible();

    // Click outside (on the header logo area)
    await page.locator('[class*="logo"]').click();
    await expect(nav).not.toBeVisible();
  });

  test('league standings table is visible', async ({ page }) => {
    const table = page.locator('table');
    await expect(table).toBeVisible({ timeout: 5000 });
  });

  test('captain names and chip badges stay on one line', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Captains', exact: true })).toBeHidden();
    await page.setViewportSize({ width: 430, height: 844 });
    const table = page.getByTestId('standings-table');
    const captain = table.locator('tbody tr').first().locator('td:nth-child(7) span');
    await expect(captain).toBeVisible();
    for (const name of ['Haaland', 'João Pedro', 'Alexander-Arnold']) {
      await captain.evaluate((el, text) => {
        el.textContent = text;
      }, name);
      await expect(captain).toHaveCSS('white-space', 'nowrap');
      expect(
        await captain.evaluate(
          (el) => el.getBoundingClientRect().width <= el.parentElement!.clientWidth
        )
      ).toBe(true);
    }
    const chip = table.locator('tbody tr').first().locator('td:nth-child(8) span');
    await expect(chip).toHaveCSS('white-space', 'nowrap');
    expect(await chip.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  });

  for (const width of [320, 390, 430]) {
    test(`leader gaps fit the table at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      const table = page.getByTestId('standings-table');
      await expect(table.getByRole('columnheader', { name: 'Points behind leader' })).toBeVisible();
      const rows = table.locator('tbody tr');
      const totals = await rows.locator('td:nth-child(4)').allTextContents();
      const gaps = await rows.locator(GAP_CELL).allTextContents();
      expect(totals.length).toBeGreaterThan(1);
      expect(gaps).toEqual(
        totals.map((total) => {
          const gap = Number(totals[0]) - Number(total);
          return gap === 0 ? '0' : `+${gap}`;
        })
      );
      const fits = await table.evaluate((el) => {
        const bounds = el.getBoundingClientRect();
        return [...el.querySelectorAll('th, td')].every((cell) => {
          const rect = cell.getBoundingClientRect();
          return (
            rect.width === 0 ||
            (rect.left >= bounds.left &&
              rect.right <= bounds.right + 1 &&
              cell.scrollWidth <= cell.clientWidth + 1)
          );
        });
      });
      expect(fits).toBe(true);
    });
  }

  test('visual snapshot - mobile dashboard', async ({ page }) => {
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot('dashboard-mobile.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.15,
    });
  });
});

for (const width of [390, 1280]) {
  test(`manager selection updates signed, colored gaps at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await waitForPageReady(page);
    const table = page.getByTestId('standings-table');
    const rows = table.locator('tbody tr');
    const totals = (await rows.locator('td:nth-child(4)').allTextContents()).map(Number);

    await rows.nth(1).click({ position: { x: 8, y: 12 } });
    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(rows.nth(1).locator(GAP_CELL)).toHaveText('0');
    const comparisonButton = rows.nth(2).getByRole('button', { name: /Compare points with/ });
    await comparisonButton.focus();
    await page.keyboard.press('Enter');
    await expect(comparisonButton).toHaveAttribute('aria-pressed', 'true');
    await expect(rows.nth(2).locator(GAP_CELL)).toHaveText('0');
    await expect(page.getByRole('dialog')).not.toBeVisible();

    for (const selectedIndex of [1, 2]) {
      await rows.nth(selectedIndex).getByTestId('team-name-button').click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).not.toBeVisible();

      for (const [index, total] of totals.entries()) {
        const gap = totals[selectedIndex] - total;
        const cell = rows.nth(index).locator(GAP_CELL);
        await expect(cell).toHaveText(gap > 0 ? `+${gap}` : String(gap));
        if (gap !== 0) {
          const expectedColor = await cell.evaluate(
            (el, variable) => {
              const probe = document.createElement('span');
              probe.style.color = `var(${variable})`;
              el.append(probe);
              const color = getComputedStyle(probe).color;
              probe.remove();
              return color;
            },
            gap < 0 ? '--color-error' : '--color-success'
          );
          await expect(cell).toHaveCSS('color', expectedColor);
        }
      }
    }
  });
}

test.describe('Dashboard - Tablet', () => {
  test.use({ viewport: VIEWPORTS.TABLET });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForPageReady(page);
  });

  test('no horizontal overflow on tablet', async ({ page }) => {
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 5);
  });

  test('app container has desktop padding at tablet width', async ({ page }) => {
    const appPadding = await page.locator('div.app').evaluate((el) => {
      return window.getComputedStyle(el).padding;
    });
    expect(appPadding).toMatch(/24px/);
  });

  test('visual snapshot - tablet dashboard', async ({ page }) => {
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot('dashboard-tablet.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.15,
    });
  });
});

test.describe('Dashboard - Desktop', () => {
  test.use({ viewport: VIEWPORTS.DESKTOP });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForPageReady(page);
  });

  test('captains panel is visible on desktop', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Captains', exact: true })).toBeVisible();
  });

  test('app container has desktop padding', async ({ page }) => {
    const appPadding = await page.locator('div.app').evaluate((el) => {
      return window.getComputedStyle(el).padding;
    });
    expect(appPadding).toMatch(/24px/);
  });

  test('no horizontal overflow on desktop', async ({ page }) => {
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 5);
  });

  test('visual snapshot - desktop dashboard', async ({ page }) => {
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot('dashboard-desktop.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.15,
    });
  });
});
