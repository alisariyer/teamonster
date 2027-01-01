# Changelog

All notable changes to Teamonster will be documented here.

## [Unreleased]

## [0.4.0] - 2027-01-01

### Added

- Random team generation using a Fisher–Yates shuffle and round-robin distribution.
- Responsive team cards with numbered headings and member lists.
- JavaScript tests for balanced team sizes and participant preservation.

### Changed

- **Generate teams** now displays the teams and announces how many were created.
- Editing the participant list, team count or duplicate setting clears the previous teams and status message.

## [0.3.0] - 2026-12-27

### Added

- Live participant count with singular and plural labels.
- Whitespace trimming, blank line removal and optional case-sensitive duplicate removal.
- Validation for at least two participants and a whole number of teams between two and the participant count.
- Inline feedback in a polite live region that clears when the form is edited.

### Changed

- Moved the status message below the submit button so it stays near the form on small screens.

### Notes

- Submitting the form checks the inputs. Team generation is planned for a later release.

## [0.2.0] - 2026-12-26

### Added

- A responsive two-panel layout that stacks on narrow screens.
- Shared CSS variables for colors, spacing, typography, shadows and corner radii.
- Form field, checkbox and button styles with visible keyboard focus and active label highlighting.
- Button press feedback and color transitions that respect reduced motion preferences.
- A page description for search engines.

### Changed

- Adjusted panel spacing and heading sizes on small screens.
- Aligned panel actions and let the results area fill available vertical space.

### Fixed

- Long, unbroken participant names can now wrap inside the results panel.

### Notes

- This release covers the interface. Live counting, duplicate removal, team generation, reshuffling and copying are still planned.

## [0.1.0] - 2026-12-23

### Added

- Semantic HTML page structure
- Header and introduction sections
- Participant input form
- Team count configuration
- Duplicate removal checkbox
- Participant counter markup
- Team results panel
- Accessible form labels and descriptions
- Live status region for team generation
- Footer and copyright information

### Notes

- HTML foundation completed.
- CSS styling and responsive layout are planned.
- JavaScript functionality is not implemented yet.
