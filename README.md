# REAL City

Use Node 22 or newer. Run `npm ci` and `npm start`, then open http://127.0.0.1:8090 in a desktop WebGL 2 browser. Enter an optional display name of up to 16 characters. Press Escape to change your name or outfit, then select Back to City. The browser remembers your choice. Press Start Game to join the one shared city. Up to 20 players can play at once. An empty city starts with its first player and resets when the last connection closes. The city stays live in the menu. Your character stops receiving movement input and your vehicle brakes. Close the tab to leave.

For a LAN playtest use `HOST=0.0.0.0 npm start` and open the host computer’s LAN address on port 8090 on each device. Test the simulation and socket admission with `npm test`.

## Deployment

Run one persistent Node process for the whole city. Each process holds its own world in memory. Run `npm ci`, build with `npm run build`, and start with `node server.mjs`. Set `PORT` to listen on all interfaces. Forward HTTP and WebSocket upgrades at `/city` through the same HTTPS host. The server serves only the files under `dist/` and loads its collision mesh from the project root.

For a separate static frontend, keep the existing Vercel build and set `CITY_SOCKET_URL=wss://your-game-server.example/city` at build time. Set `CITY_ORIGIN=https://your-frontend.example` on the Node host to allow that exact browser origin. Without a configured URL the game connects to its own host. A static deployment alone cannot run the simulation. Keep a single server even when scaling the frontend.

The server assigns temporary player numbers, validates movement range and speed, and simulates traffic, car controls, vehicle collisions and fallen fixtures. Walking and jumping use local collision prediction. Other players on foot are nonblocking. Cosmetic effects, pedestrians and guide discoveries remain local. There are no accounts or persistent saves on the server.

## Referral Beta Launch Party

Look left from the starting rooftop for the floating REAL logo. The party is across the avenue at street level. Dance on the luminous floor with **B** then **4** to unlock Founders Violet. Select it under **Esc → Customize suit**. This cosmetic unlock is saved in the current browser. It is independent of the referral program.

Press **E** at the Bring Your Crew terminal to open the [REAL referral dashboard](https://app.real.xyz/rewards) in a separate tab. The DJ rotates through three 128 BPM tracks by Kevin MacLeod with four-bar crossfades. Each fresh city picks an opening track, and everyone hears the same point in the set. The stage speakers stay audible nearby in **FX only** mode. **Muted** silences them. See [audio credits](SOUND-CREDITS.md).

Set `partyEnabled` to `false` in `party.js` and redeploy both the frontend and multiplayer server to remove the venue and its collision geometry. The city model stays unchanged and unlocked suits remain available.

## Chat and emotes

Press **T** or **Enter** to chat with everyone connected. Enter sends a message of up to 160 characters and Escape cancels. Open chat again to scroll through the last 50 lines received in this tab. Chat is public within the city. New arrivals do not receive past messages.

Press **B** and choose **1** Wave, **2** Salute, **3** Cheer or **4** Dance. You can also click a gesture. Drivers show reactions above their cars. Opening either panel clears movement inputs while the world keeps running. A moving car can coast.

## Controls

Press **Q** on foot to switch between first person (default) and third person. Press **X** in third person to swap shoulders. The browser remembers the selected view. In tight spaces the camera moves closer, switching temporarily to first person if necessary. Grapples still launch from the runner, so cover can block a shot.

Move with WASD or the arrow keys and aim with the mouse. If mouse capture is unavailable, drag to look. Aim at a wall or rooftop within 125 metres and hold the left mouse button to grapple. Release early to carry momentum into another grapple, or keep holding to land automatically. Shift sprints. Press Space twice for a double jump, or keep moving into a wall with Space held to scale it. Away from vehicles, E dashes in the direction you face, including midair. Escape toggles the menu and R returns to the starting rooftop. At the city boundary you can move along the edge or turn back. Respawn is manual.

Follow the numbered street signs through Perps, Crypto, Liquidity, RWA and Oracles. Each rooftop illustrates a market concept, from the funding clock above the candlestick chart to the miniature real estate portfolio at Token Towers. All market visuals are decorative and use no live prices.

Press F to toggle a guide to the nearest undiscovered landmark. Its arrow follows your heading and shows the horizontal distance and height difference in meters. Reach the rooftop to register a visit. Discoveries are saved in this browser when local storage is available.

The GLB is a standalone copy of the landing asset. The renderer, Midnight settings, window and ground textures, and billboard media are copied from real-landing. Only when deliberately updating the bundled assets, run `node sync-city.mjs ../real-landing` from the project root. This optional step overwrites the local renderer and asset copies. The title screen uses the landing camera, then gameplay takes over the camera pose. The collision mesh loads independently to keep raycasting changes out of the renderer. Collision probes sample the model at several heights, so narrow ledges and overhangs can catch the player.

Audio starts on entry and fades to a lower volume while the menu is open. Press M during play to cycle through music and effects, effects only, and muted. The original 120 BPM electronic score “Night Transit” and movement sounds use Web Audio, with no streamed audio. The elevated train crosses the starting view shortly after entry. Its sound follows the nearest car. You can land on the elevated track and run along it. Walk across the seven blue-edged glass skybridges. Use the grapple to reach the Skyrail platform. Wait for the boarding prompt and step onto a passing roof, or land on a train from above. Walk around on the car and press Space to jump off. If you ride to the city edge, the train passes under you and you land on the walkway. The train sides remain non-blocking.

Press E near a moving or parked vehicle to drive it. A sports car is parked on the avenue below the starting rooftop. W accelerates, S brakes and then reverses, and A/D steer. The arrow keys also work. Hold Shift to boost, Space to handbrake, or C to look behind. Move the mouse to orbit the chase camera. Press E again to stop and step out on a clear side. R returns you to the rooftop.

Cars can cross low steps, sidewalks and plazas. Streetlights and railings fall on impact and stay down until the shared city empties. Buildings and the outer boundary remain solid. Vehicle impacts transfer momentum according to weight, speed and contact angle. A sideways hit can spin a car into nearby traffic. Skid marks fade after a few seconds. Traffic uses five routes. Parked vehicles are solid, and moving traffic yields to the vehicle you drive. On foot you can pass through moving traffic and pedestrians. Rooftop ventilation units are solid, so you can climb onto them and jump from the fan grilles. Run `node --test *.test.js` in this directory to check the game logic.

## Link previews

The build writes absolute canonical, Open Graph and X card URLs into dist/index.html. Vercel builds use VERCEL_PROJECT_PRODUCTION_URL, falling back to VERCEL_URL. To use a custom domain or another host, set SITE_URL to the full public origin (for example, https://game.example.com) before building. Local builds default to http://127.0.0.1:8090.

## After Dark — Rooftop Rush

Press **G** on foot to arm or cancel a local time trial. From the starting view, hold **W** to vault the vents and line up with the first gate. Steering sideways or turning away overrides the assist. Timing begins at the first gate. Sprint along the bridge, turn left toward the east span, double jump across the break, then jump off the far end toward Funding Clock. Follow the cyan gates in order. The timer keeps running in the menu. **R** cancels the run and returns to the roof. The best time is saved in this browser when storage is available. Press **P** to toggle the frame rate display during gameplay.

## After Dark — Weather

Each browser session begins clear. Every 3–5 minutes of dry gameplay there is a 30% chance of a 35–65 second shower. Pavement dries over several seconds. Reduced motion hides falling streaks and freezes the ripple animation. Rain audio follows the effects mix and softens while driving. Wet lighting uses approximate lamp, lane and vehicle reflections, without an extra camera pass.

## Parkour

Tap **C** on foot above 10 m/s to slide. Sprint parallel to a wall and jump to run along it for up to 1.3 seconds. Press **Space** during the run to kick away. Move toward a ledge on descent to catch it automatically, then press **Space** to mantle or **S** to drop. Hold the **right mouse button** on a higher anchor to swing, steer with movement keys and release to launch. Left click still pulls you to a roof.

## City map and GPS

Press **V** to open the north-up city map. Press **1–5** to pin a district rooftop, or **V** to close without changing your destination. Pinning a new destination cancels an active time trial. **F** clears a pin or toggles guidance to the closest undiscovered roof. Rooftop Rush temporarily overrides existing guidance until the run ends. The city clock and race timer continue while the map is open.

The minimap rotates with the camera. White marks your position, pink dots show other players and gold squares mark parked vehicles. Solid mint lines lead to a nearby street approach, with a dashed bearing for the final climb. Above street level the dashed line points straight at the objective. Ground directions use an approximate three-metre grid of building footprints and traffic lanes. Moving traffic, individual posts and small barriers are not modeled.

## Neon Circuit

Enter a vehicle with **E** and press **G** to arm the street time trial. The first sports car faces the starting line, 31 metres east. Cross the amber gate heading east, follow the gold loop on the radar and cross the seven timed gates in order. Traffic stays live. After finishing, press **G** while “Continue lap” is visible to count the next lap from the previous crossing. Best times are local and separate from Rooftop Rush. Cancel with **G**, leave the car, reset, or select a new map destination to end the run.

For a sustained drift, accelerate above 33 km/h in a car and hold **W + A or D + Space**. Release Space to regain grip. Straight handbraking and bike controls are unchanged. Body roll, pitch and impact deformation are visual. Front and rear damage is shared in the current city and clears when an abandoned vehicle is recovered.
