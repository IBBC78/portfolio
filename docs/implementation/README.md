# Annotated implementation review

## Checklist from the selected references

- [x] Set the two-line name in Newsreader 400 at 118/60 px and the inset lead in Newsreader 300. Use Instrument Sans for navigation and marginal text.
- [x] Use the 1168 px reading area with 220 px labels, fluid copy, 300 px notes and 48 px gutters. Align the name with the base of the illustration.
- [x] Keep the 96/88 px introduction spacing on tall screens, 72 px section rhythm and thin rules. Adapt to shorter screens.
- [x] Follow the paper, petrol, rule and plate hierarchy (roughly 72/18/6/4). Reserve the full petrol field for contact.
- [x] Keep the four visible links and the name at the left of the desktop navigation.
- [x] Replace the unfilled portrait space with an original line study. Give each case its own explanatory graphic.
- [x] Link four marked phrases to persistent notes. Keep the 200 ms response, keyboard, touch and reduced motion in the design.
- [x] Collapse the left rail on tablets, then move notes beneath the narrative on phones. Recompose figures for narrow widths.

Reviewed the original full-page, first-viewport and case study mockups, colour and type board, and HTML specimens in [the research archive](../design-research/). The live references were [Chip Huyen](https://huyenchip.com/), [Hello, Again](https://craigmod.com/essays/hello_again/) and the [Works in Progress archive](https://worksinprogress.co/archive/). The selected mockups take precedence.

## Three review passes

1. **Fidelity.** Compared the rendered homepage and Base for Music article to the two reference sizes. Restored the lead to four desktop lines, separated dates from categories on tablets and phones, and tuned font smoothing. At 1440 × 900 the name starts at x=136, the introduction at x=404 and the illustration at x=1004. The closing rule is at y=861.
2. **Interaction and usability.** Exercised the four navigation links, skip link, back links, project rows and all four note pairs. Strengthened keyboard focus on note targets and enlarged mobile reading links. Terms and notes link in both directions. The desktop and phone figures use separate SVG paths so the flow can change direction. The [active annotation](screenshots/annotation.png) was captured with JavaScript disabled.
3. **Finishing.** Balanced the opening paragraph, kept employer and school names together and adjusted the compact desktop label size. On hover or keyboard focus, the previews draw the regression fits, follow one update to several viewers and trace an AVL pivot. Figures appear over 200 ms on case entry. Reduced motion removes animation, movement and smooth scrolling. Rebuilt and inspected the final renders.

The waveform is a synthetic illustration for a portfolio that connects music analytics and software. The professional figure is conceptual. Neither uses employer assets. CSS handles the interactions and native anchors keep the text and navigation available before hydration.

## Content verification

- The [Urban Economy notebook](https://github.com/cy-tech-projects/urban-economy/blob/HEAD/renduFinal/do/analysis.ipynb) contains the six country fits and pooled model summaries. The site transcribes the saved estimates. The analysis was not rerun. [Contributor history](https://github.com/cy-tech-projects/urban-economy/commits?author=IBBC78) identifies the plotting and regression work.
- The [SmartRace repository](https://github.com/raphael950/SmartFest) describes the product and stack. Personal responsibilities come from the supplied brief.
- The [C-Wire project log](https://github.com/gaspardsaves/genElec-MEF2-B/blob/HEAD/carnet-de-bord.txt) and [contributor history](https://github.com/gaspardsaves/genElec-MEF2-B/commits?author=IBBC78) corroborate shared AVL work and Gnuplot contributions. The rotation uses illustrative keys.

## Production checks

- npm installation completed with zero reported vulnerabilities. npm flagged ESLint 9 as deprecated. It is the major supported by the installed React lint plugin. TypeScript, ESLint and the production build passed. There was no pre-existing test suite.
- Playwright passed 48 route and viewport combinations in headless Chrome. Widths were 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. No horizontal overflow, clipped text in the checked elements, broken internal links or unexpected console errors were detected. Both an unknown path and an unknown study returned 404.
- Checked all 40 distinct link destinations including fragments. The six external addresses were inspected without sending email or interacting with profiles.
- Keyboard, hover, emulated touch and reduced motion passed. Navigation, annotation highlighting and opening and returning from a project also worked without JavaScript.
- Twelve axe scans at 390 and 1440 px found zero violations under the selected WCAG A and AA rules. Contrast measured 11.66:1 for petrol on paper, 5.87:1 for grey on paper and 6.91:1 for light blue on petrol. Automated checks do not establish full WCAG conformance. Physical devices, screen readers and other browser engines were not tested.

### Local Lighthouse results

One run per preset on the production homepage with Lighthouse 13.9.1 and headless Chrome 159. [Recorded measurements](lighthouse-summary.json) use simulated throttling. Deployed performance may differ.

| Preset | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 100 | 100 | 100 | 100 | 0.8 s | 10 ms | 0 |
| Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 ms | 0 |

## Screenshots

| View | 1440 px | 390 px |
| --- | --- | --- |
| Introduction | [Desktop](screenshots/home-desktop-intro.png) | [Mobile](screenshots/home-mobile-intro.png) |
| Full portfolio | [Desktop](screenshots/home-desktop.png) | [Mobile](screenshots/home-mobile.png) |
| Base for Music | [Desktop](screenshots/base-for-music-desktop.png) | [Mobile](screenshots/base-for-music-mobile.png) |
| Urban Economy | [Desktop](screenshots/urban-economy-desktop.png) | [Mobile](screenshots/urban-economy-mobile.png) |
| SmartRace | [Desktop](screenshots/smartrace-desktop.png) | [Mobile](screenshots/smartrace-mobile.png) |
| C-Wire | [Desktop](screenshots/c-wire-desktop.png) | [Mobile](screenshots/c-wire-mobile.png) |
| 404 | [Desktop](screenshots/missing-page-desktop.png) | [Mobile](screenshots/missing-page-mobile.png) |

No deployment was made. Résumé links remain hidden until a PDF is supplied. See the [maintenance guide](../../README.md) for configuration and deployment.
