# Manual test plan

## HTML milestone

- Open the page. The tab title includes Teamonster and the page has one main heading.
- Click each visible label. Its control should receive focus or toggle.
- Press Tab through the controls. Focus should follow the reading order.
- Verify that the team count starts at 2. Try 1 and 2.5 using native form validation.
- Before a team is generated, the results area should explain what to do next.

## JavaScript milestones

Use one name per line. Check membership and team sizes, not a particular random order.

| Input | Teams | Expected outcome |
| --- | --- | --- |
| Empty or whitespace only | 2 | Show a prompt and clear previous results |
| Emma, Liam, Sofia, Noah, Mia, Lucas | 2 | Two teams of three |
| Emma, Liam, Sofia, Noah, Mia | 2 | One team of three and one of two |
| Emma, Liam | 3 | Explain that there are too few participants |
| Emma, Emma, Liam | 2 | Keep both Emmas by default, remove one only if requested |
| Emma, emma, Liam | 2 | With duplicate removal enabled, keep the first spelling and Liam |
| Emma, blank line, Liam | 2 | Ignore the blank line and show two names |
| Emma, Liam | 1 or 2.5 | Reject the team count |

After shuffling again, each retained entry must still appear exactly once. A repeated arrangement is possible.
