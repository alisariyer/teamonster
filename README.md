<img src="./docs/images/teamonster-banner.png" alt="Teamonster - Random Team Generator" width="100%">

# Teamonster

*One list. Endless teams.*

Teamonster is a random team generator in development for classrooms, workshops and game nights. The goal is to turn a list of names into teams whose sizes differ by at most one.

**v0.3.0 · Participant form preview**

The form counts names as you type, skips blank lines and trims whitespace around each name. Enable **Remove duplicate names** to count identical names once. Matching is case-sensitive, so John and john remain separate. The original text stays intact.

**Generate teams** checks the list and team count. A valid form displays “Ready to create teams.” Team assignment, reshuffling and copying are still in development.

## Try it locally

Open `index.html` in a browser. No installation or build step is required.

1. Enter John, David and Meryem on separate lines. The counter shows 3 names.
2. Choose 3 teams and submit. The form confirms that the list is ready.
3. Enable duplicate removal. The counter drops to 2 names and the message clears.
4. Submit again. The form reports that there are too many teams.
5. Choose 2 teams and submit to see the ready message again.

## Roadmap

- [x] Build a responsive form with visible keyboard focus and reduced motion support.
- [x] Count participants and optionally remove exact duplicates.
- [x] Validate the form and display feedback next to the submit button.
- [ ] Shuffle participants and distribute them evenly.
- [ ] Reshuffle teams and copy results.

## Built with

HTML, CSS and vanilla JavaScript.

See the [changelog](CHANGELOG.md) for the release history.
