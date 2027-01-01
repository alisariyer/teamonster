<img src="./docs/images/teamonster-banner.png" alt="Teamonster - Random Team Generator" width="100%">

# Teamonster

*One list. Endless teams.*

Teamonster turns a list of names into random teams for classrooms, workshops and game nights. Team sizes differ by at most one person.

**v0.4.0 · Team generation**

## Try it locally

Open `index.html` in a browser. No installation or build step is required.

1. Enter one name per line. Try the five lines below.
2. Choose **2** teams and select **Generate teams**. One team gets three people and the other gets two.
3. Enable **Remove duplicate names**. The count drops to four and the old cards disappear.
4. Select **Generate teams** again. Each team now has two people.

```text
John
David
Meryem
John
Ada
```

Leave duplicate removal off if two people share a name. Matching is case-sensitive, so `John` and `john` count separately.

## How it works

- The live counter skips blank lines and trims whitespace around names. The text you entered stays intact.
- Choose a whole number of teams from two up to the current participant count.
- A Fisher–Yates shuffle randomizes a copy of the list. Teamonster then deals one name to each team in turn.
- Responsive cards display the results. Editing the names, team count or duplicate setting clears the previous result.

## Roadmap

- [x] Build a responsive form with visible keyboard focus and reduced motion support.
- [x] Count participants and optionally remove exact duplicates.
- [x] Validate the form and display feedback next to the submit button.
- [x] Shuffle participants and distribute them evenly across team cards.
- [ ] Enable **Shuffle again** and **Copy results**.

## Built with

HTML, CSS and vanilla JavaScript.

See the [changelog](CHANGELOG.md) for the release history.
