import { decodeTotkProfileRsc, decodeTotkProfileAchievementDetailRsc } from "./APIMethods/TotkProfile.rsc.js";
import { decodeTotkAmiiboRsc, decodeTotkAmiiboResponseRsc } from "./APIMethods/TotkAmiibo.rsc.js";
import { decodeTotkPlayReportRsc } from "./APIMethods/TotkPlayReport.rsc.js";
import { decodeTotkSchemaStonesRsc } from "./APIMethods/TotkSchemaStones.rsc.js";
import { decodeTotkItemBoxRsc } from "./APIMethods/TotkItemBox.rsc.js";
import { decodeTotkVoiceMemoriesRsc } from "./APIMethods/TotkVoiceMemories.rsc.js";
import { decodeTotkCompleteGuideRsc } from "./APIMethods/TotkCompleteGuide.rsc.js";

import { decodeBotwProfileRsc } from "./APIMethods/BotwProfile.rsc.js";
import {
    decodeBotwCompleteGuideRsc,
    decodeBotwPorterSessionRsc,
} from "./APIMethods/BotwCompleteGuide.rsc.js";

export {
    decodeBotwCompleteGuideRsc,
    decodeBotwPorterSessionRsc,
} from "./APIMethods/BotwCompleteGuide.rsc.js";

export const BotwRsc = {
    decodeProfile: decodeBotwProfileRsc,
    decodeCompleteGuide: decodeBotwCompleteGuideRsc,
    decodeBotwPorterSession: decodeBotwPorterSessionRsc,
};

export const TotkRsc = {
    decodeProfile: decodeTotkProfileRsc,
    decodeSpecificAmiibo: decodeTotkAmiiboRsc,
    decodeAmiiboResponse: decodeTotkAmiiboResponseRsc,
    decodeProfileAchievementDetail: decodeTotkProfileAchievementDetailRsc,
    decodePlayReport: decodeTotkPlayReportRsc,
    decodeSchemaStones: decodeTotkSchemaStonesRsc,
    decodeItemBox: decodeTotkItemBoxRsc,
    decodeVoiceMemories: decodeTotkVoiceMemoriesRsc,
    decodeCompleteGuide: decodeTotkCompleteGuideRsc,
};
