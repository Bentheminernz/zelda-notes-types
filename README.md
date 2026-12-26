# Zelda Notes Types
TypeScript types and utilities for the Zelda Notes API, used by the Nintendo Switch 2 Zelda Notes companion service for **Breath of the Wild**, **Tears of the Kingdom**, and **Ocarina of Time**.

## Usage
Everything is exported from subpath entry points:

- `zelda-notes-types/types` — types for API endpoints
- `zelda-notes-types/rsc` — tools for parsing the nextjs Server Components/Action responses
- `zelda-notes-types/deployments` — `next-action` and `next-router-state-tree` headers for each (known) deployment
- `zelda-notes-types/utils` — helper utilities:
    - **Coordinate to region** — circular regions for BotW (villages, stables, towers) and TotK (villages, stables, Skyview Towers, abandoned mines, sky archipelagos, surface/sky/depths layers)
    - **OoT locations** — resolve a location from the map sync message's `stageId`/`zoneId`
    - **Location names & images** — display names and Zelda Wiki image URLs for every (supported) BotW, TotK and OoT location
    - **Save data flags** — decoding of serialized flag data and place progress calculation for BotW and TotK
    - **Porter session IDs** — `createPorterSessionId()`

### Example: fetching a TotK amiibo
```javascript
import { decodeTotkAmiiboRsc } from 'zelda-notes-types/rsc';
import type { TotkAmiibo } from 'zelda-notes-types/types';
import { getLatestDeployment } from 'zelda-notes-types/deployments';

const LATEST_DEPLOYMENT = getLatestDeployment();

const data = await fetch(`/totk/amiibo/${amiiboId}`, {
    method: 'POST',
    headers: {
        'Cookie': `a5_token=${a5_token}; lang=en-GB;`,
        'next-action': LATEST_DEPLOYMENT.actions.getAmiiboAction.action,
        'next-router-state-tree': LATEST_DEPLOYMENT.actions.getAmiiboAction.stateTree({ id: amiiboId }),
    },
    body: JSON.stringify(["1", amiiboId])
});

return decodeTotkAmiiboRsc(data).data;
```

### Example: resolving a location from a map sync message
```javascript
import { getOotLocation, getOotLocationName, getOotLocationImage } from 'zelda-notes-types/utils';

const location = getOotLocation(message.stageId, message.zoneId);

if (location) {
    getOotLocationName(location.locationId);
    getOotLocationImage(location.locationId);
}
```

## AI Usage Disclosure
  I would like to disclose that I did use LLMs for assistance when writing **parts** of this library. Particularly the RSC decoding tools (not the per API decoders), and the SaveDataFlags helper utilities.
<br>The rest of this project was written by me :)

This project is **not** affilated with Nintendo

**Note**: The Zelda Notes API is intentionally undocumented, please look into and understand how Zelda Notes works. You should look into how requests are made within the web app and match the behaviour of Nintendo's official products. I will not provide assistance with building requests for these endpoints.
