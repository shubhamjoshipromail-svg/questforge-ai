# QuestForge AI Agent Notes

- Keep the Phaser starter scene flow intact: `Boot -> Preloader -> MainMenu -> Game -> GameOver`.
- Keep `src/game/main.ts` structure stable unless the user explicitly asks for a scene-flow change.
- Prefer small, beginner-readable TypeScript edits that follow the template style.
- Do not change package versions, run `npm audit fix`, add AI APIs, add assets, or create a backend unless requested.
- For the current prototype, keep runtime-mod ideas simple and validated before applying them in game state.
- Verify meaningful code changes with `npm run build` or an equivalent local check.
