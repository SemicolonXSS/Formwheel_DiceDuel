# Dice Duel v2 Firebase contract

Only add these two new paths to the complete current Realtime Database Rules:
`diceDuel/v2` and `formwheelMatchmaking/diceDuelV2`, using
`dice-v2.rules.patch.json`. Do not replace the project's complete Rules with
this fragment. Legacy room data stays untouched and denied.

Anonymous Authentication must remain enabled. Room ownership and player IDs are
Firebase Auth UIDs. Random matching relies on atomic room joining rather than
a separately claimed queue. Queue writes belong to its room owner. Once play
starts, only the two players can read the room. Hosts remain responsible for
client-side round resolution, so this is a casual non-monetary game and not a
server-verified competition. The four-digit invitation code remains guessable;
waiting-room nicknames are visible to authenticated clients who know a code.

Integration requires applying the exact reviewed additive Rules before testing
in production. No global statistics, real-money or shared leaderboard writes.
