# Dota Squad Leaderboard

Rankings, awards and funny stats for a group of Dota 2 friends, pulled live from the public [OpenDota](https://www.opendota.com) API every time the page opens.

## Add players
Edit the `SQUAD` list near the top of the `<script>` in `index.html`:

```js
const SQUAD = [
  { steamId: "76561198037061955", nickname: "Hossa" },
  { steamId: "7656119xxxxxxxxxx" },
];
```

Each player needs **Expose Public Match Data** turned on in Dota 2 settings.

## Phone
Open the site and use **Add to Home Screen** (Safari share menu / Chrome menu).
