# Build Mindi કોટ: Friend Setup + AI Prompt

This guide gives you two ways to get the same game:

1. **Fastest:** fork the existing project and make your own Firebase copy for online rooms.
2. **Build it with AI:** give the prompt below to a coding assistant and ask it to inspect the existing project first. It includes the complete product and rule requirements.

## Fastest route: fork the existing game

1. Open [the Mindi કોટ repository](https://github.com/ddhairya/mindikot) and choose **Fork**.
2. In your fork, enable **GitHub Pages** from **Settings → Pages**, using the **main** branch and root folder.
3. Solo practice works without setting up Firebase. To enable online rooms, create your own Firebase project, register a web app, enable **Anonymous Authentication** and **Realtime Database**, then add your own Firebase web config to your fork. Never reuse another person's Firebase credentials or database rules.
4. Add your GitHub Pages URL under Firebase Authentication → Settings → Authorized domains. Configure Realtime Database rules so signed-in room members can read the room and only the permitted host/player actions can update it. Do not leave the database open to everyone.
5. Open your Pages URL and try solo mode first, then test a room with two browsers/devices.

The project is a static web app. The main files are **index.html**, **app.js**, **gameEngine.js**, and **GAME_RULES.md**. The visible site is served from GitHub Pages. If you only need the existing game, forking is much easier than rebuilding it.

## Copy-ready prompt for a coding assistant

Copy the full prompt below into your coding assistant. Give it access to your fork or repository when possible. Ask it to work in the repository, preview changes locally, and explain each Firebase setup step as it goes.

~~~text
Build or reproduce the complete Mindi કોટ web card game described below. If I provide access to the existing repository at https://github.com/ddhairya/mindikot, inspect its current files and behavior first, then preserve and improve that project instead of replacing it with a different implementation. If the repository is unavailable, create the complete working app from scratch.

GOAL
Create a polished, mobile-friendly browser game for Mindi Coat / Mindi Koat, branded exactly as “Mindi કોટ”. It must support solo practice against bots and online rooms where four real people can play together from separate devices. Make gameplay understandable at a glance, keep the table centered, and preserve the rules below. The game must be playable, not just a visual mockup.

DELIVERY AND TEACHING
- Keep the app easy to host as a static site on GitHub Pages.
- Prefer the existing project structure if provided: index.html, app.js, gameEngine.js, and GAME_RULES.md. Keep game rules and game logic clear and maintainable; do not duplicate rule logic in UI code.
- Give me the exact Firebase console steps as they are needed: create project, register web app, enable Anonymous Authentication, create Realtime Database, set region, configure secure rules, add authorized domain, and insert my own web config. Do not invent or reuse credentials. Do not expose secrets in commits.
- Keep solo mode usable without Firebase being configured. Clearly report whether online mode is configured and what setup remains.
- Preview locally before publishing. Do not publish or change production without my explicit instruction.
- Explain the changes and provide the local run and GitHub Pages deployment steps in plain language.

PLAYERS, TEAMS, AND SEATS
- Support 4, 6, or 8 players. Team A occupies even seat numbers (0, 2, 4, ...); Team B occupies odd seat numbers (1, 3, 5, ...). Keep the alternating team order around the table.
- Seat 0 is the solo human player; fill remaining seats with computer bots in solo practice. Let the user enter their own name, maximum 8 characters. Do not ask them to rename bot players.
- In online rooms, let the host create a room and share a short room code. Other people join from their own device. Assign one person per seat and enforce turn ownership. Show waiting/connected status and handle a player disconnect or refresh without corrupting the round.
- Clearly mark the human player's partner with “P”. In the rules, explain that P means partner. Show each player's round Hath wins using a small “H” badge; explain that H means Haths. Do not show how many cards remain in each player box.

DECK AND DEALING
- Use one standard 52-card deck for 4 or 6 players; use two standard decks (104 cards) for 8 players.
- Deal equally. If the deck is not evenly divisible by the number of players, remove 2s until it is (for 6 players, remove four 2s, leaving 48 cards / 8 cards each).
- Keep card rank order 2 through Ace. Every 10 is a Mindi. Support duplicate cards when using two decks.

HATH / TRICK RULES
- A Hath is one turn by every player, with one card each.
- Players must follow the led suit if they have it.
- The highest trump wins. If no trump is played, the highest card of the led suit wins.
- In two-deck play, if the same exact card is tied for highest, the second identical card played wins.
- The individual Hath winner collects the cards for their team and leads the next Hath.
- Show all played cards in a centered circular formation around the table center, with the first card centered on both axes (position the card by its center, not its upper-left corner). Rotate seat/card placements with the seats so they remain beside the corresponding player. Keep this readable at mobile widths.

TRUMP MODES
1. Cut Trump: no trump exists initially. The first time a player cannot follow the led suit, the off-suit they play becomes trump for the rest of the round.
2. Hide Trump: the player immediately after the dealer (dealer + 1 modulo player count) selects one card from their hand and hides it face down. When another player cannot follow suit, they can reveal the hidden trump or skip revealing and play any off-suit card. On reveal, announce the trump suit; a player who can follow the trump must play trump, otherwise they may play any card. The player who hid the card cannot request its reveal. If the hidden card was never revealed, handle the end of the round consistently and return it to the hider's hand before the final Hath if that is how the existing game implements it.

ROUND SCORING AND PERSISTENT STATES
- Track each team's collected 10s and Haths separately. Show team 10 counts and Hath counts in the top scoreboard. Below each team's 10 count, show only which 10 cards/suits that team collected; do not show a count of other suits or ranks.
- Track two persistent match states: coat_holding_team and bavaniyo_holding_team, initially NONE.
- Bavaniyo: a team wins every Hath in a round. This is the ultimate sweep and includes every 10. The opposing team remains in Bavaniyo penalty and keeps losing/dealing in later rounds until it wins a full sweep of every Hath itself. Partial 10s or Haths do not clear Bavaniyo.
- Mindi Coat: when no Bavaniyo is active, a team wins all 10s but not every Hath. While Coat is active, the defending team wins the round as soon as it captures one 10; Coat stays active until that defending team captures all 10s in one round.
- Normal play: the team with more 10s wins. If 10s tie, more Haths wins.
- Keep the rule resolution in a single, testable game-engine path so UI, bots, and online clients agree.

DEALER AND ROUND FLOW
- Round one dealer is seat 0.
- If the current dealing team loses, that same team continues dealing; rotate to its next teammate: (current_dealer + 2) modulo player_count.
- If the dealing team wins, it escapes dealing; pass the deal to the losing team: (current_dealer + 1) modulo player_count.
- In Hide Trump, dealer + 1 hides the card and dealer + 2 leads the first Hath.
- Provide a custom in-app Start Over confirmation dialog. Cancel keeps the current game. Confirm returns to the main menu and clears the active local/room game appropriately. Do not use a browser-native alert/confirm box.
- Do not allow switching modes or leaving a live game through a mode button. Use Start Over for an intentional reset.

UI AND EXPERIENCE
- Main menu includes a Rules button immediately above the Solo vs Online Room choice. It opens the rules in the app, using GAME_RULES.md as the source where practical.
- Use a responsive table layout: rounded rectangle for 4 players, rounded hexagon for 6, rounded octagon for 8. Keep all player boxes visible beside their seat and keep the table and player arrangement centered in the available viewport. Ensure teammates alternate around the table; partners must never appear next to each other.
- Keep player boxes compact and dynamic in width, centrally align their contents, and cap player names at 8 characters. Use mobile-friendly sizing. The user's hand is at the bottom in one compact row where space allows, wrapping only when necessary.
- Highlight the card/player currently winning the active Hath with a clear yellow visual highlight, without a “Winning Hath” text box/label.
- Remove noisy card-pending counts. Show only the compact P and H markers described above.
- Display standard, clean Jack, Queen, and King cards; do not add cartoon faces to them.
- Add a subtle card-on-table sound and short delay for other players' cards. Keep these durations as named, easy-to-adjust constants. Current reference timing values are CARD_LANDING_DELAY_MS = 140, HATH_COLLECTION_DELAY_MS = 900, BOT_TURN_DELAY_MS = 650, and ROUND_START_DELAY_MS = 500. Make it clear where to adjust the landing delay and between-round delay.
- Keep accessibility in mind: legible contrast, touch-sized controls, and clear indication of whose turn it is and which team each player belongs to.

ENGINEERING AND VERIFICATION
- Preserve existing working behavior where possible. Avoid changing scoring or deck rules while doing UI work.
- Validate all supported player counts and both trump modes. Verify teams alternate around the table, card placements stay centered, and the active-card positions follow their seat. Verify Start Over cancel/confirm behavior and main-menu return.
- Verify scoring cases: normal win by 10s, 10 tie resolved by Haths, Coat activation and clearing, Bavaniyo activation and clearing, and dealer rotation for win/loss.
- For online play, test host and guest in separate browser sessions/devices, including turn enforcement and synchronization. Use secure Firebase rules and never claim online play works until a real two-client test passes.
- Do not add tests unless I request them. If you do not run a verification, say exactly what remains unverified instead of claiming it passed.
- Before finishing, summarize changed files, Firebase setup actions I must perform, how to preview, and how to deploy.
~~~

## Acceptance checklist

- [ ] Solo practice starts with one named human and bots in all other seats.
- [ ] Four, six, and eight player seats alternate teams, with a rounded table shape for each count.
- [ ] Both Cut Trump and Hide Trump work according to the rules.
- [ ] Team scoreboard counts only 10s and Haths; the display identifies which 10s each team collected.
- [ ] The table, cards, and player seats stay centered and fit phone screens.
- [ ] Start Over uses the in-app confirmation and returns to the main menu after confirmation.
- [ ] Online rooms sync turns across devices with secure Firebase rules.
- [ ] The Rules button opens the complete rules.
- [ ] The site builds and can be deployed on GitHub Pages.

## Timing controls

These are the current reference values in **app.js**. Change them there to adjust animation pacing:

| Constant | What it controls | Reference value |
| --- | --- | ---: |
| CARD_LANDING_DELAY_MS | Small pause between other players placing cards | 140 ms |
| HATH_COLLECTION_DELAY_MS | Pause before collected Hath cards are cleared | 900 ms |
| BOT_TURN_DELAY_MS | Bot thinking / turn pacing | 650 ms |
| ROUND_START_DELAY_MS | Delay before the next round begins | 500 ms |

If the actual fork has different values, inspect the current code and keep those values as the source of truth. Never commit Firebase secrets. The Firebase web config is browser-visible by design, but database access must still be protected by Authentication and Realtime Database rules.
