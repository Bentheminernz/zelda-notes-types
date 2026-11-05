# Zelda Notes Types
TypeScript types for Zelda Notes, WIP

## Usage
- Types for each query are exported from `zelda-notes-types/types` 
- Functions for parsing the Next.js Server Components/Actions are exported from `zelda-notes-types/rsc`.
- Headers for `next-router-state-tree` and `next-action` for each deployment are exported from `zelda-notes-types/deployments`

Example for fetching a specific amiibo for The Legend of Zelda: Tears of the Kingdom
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

## AI Usage Disclosure
I would like to disclose that I did use AI Models for assistance when writing parts of this library. Particulary the RSC decoding tools (not the per API decoders) and the SaveDataFlags helper utilities. 
<br> The rest of this project was written by me :)

This project is **not** affiliated with Nintendo
