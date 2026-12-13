# REAL City

Run `npm ci` and `npm start` here with Node and Python 3 installed. Open http://127.0.0.1:8090 in a desktop WebGL 2 browser.

## Deployment

Run `npm ci`, `npm test`, and `npm run build` with Node 22. Publish the contents of `dist/` to a static host. Vercel uses the included configuration. The game needs no backend, API keys, Python runtime in production, or checkout of the landing page.

## Controls

Move with WASD or the arrow keys and aim with the mouse. If mouse capture is unavailable, drag to look. Shift sprints. Press Space twice for a double jump, or keep moving into a wall with Space held to scale it. E dashes in the direction you face, including midair. Escape pauses and R returns to the starting rooftop. Crossing the outer city boundary also respawns you.

The GLB is a standalone copy of the landing asset. The renderer, Midnight settings, window and ground textures, and billboard media are copied from real-landing. Only when deliberately updating the bundled assets, run `node sync-city.mjs ../real-landing` from the project root. This optional step overwrites the local renderer and asset copies. The title screen uses the landing camera, then gameplay takes over the camera pose. The collision mesh loads independently to keep raycasting changes out of the renderer. Collision probes sample the model at several heights, so narrow ledges and overhangs can catch the player.

Audio starts on entry and pauses with the game. Press M during play to cycle through music and effects, effects only, and muted. The original 120 BPM electronic score “Night Transit” and movement sounds use Web Audio, with no streamed audio. The elevated train crosses the starting view shortly after entry. Its sound follows the nearest car. The railway, drifting particles and rooftop warning lights are scenery.

Two avenues carry ambient traffic with directional motor and tire sounds. Cars and pedestrians are non-blocking scenery. Rooftop ventilation units are solid, so you can climb onto them and jump from the fan grilles. Run `node --test *.test.js` in this directory to check the game logic.
