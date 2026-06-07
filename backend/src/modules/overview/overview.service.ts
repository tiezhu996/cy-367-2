import { overviewData } from "./overview.data";
import { starService } from "./overview.stars";

export class OverviewService {
  getOverview() {
    const records = overviewData.records.map((record) => ({
      ...record,
      starred: starService.isStarred(record.key),
    }));
    return {
      ...overviewData,
      records,
    };
  }

  toggleStar(key: string) {
    const starred = starService.toggleStar(key);
    return { key, starred };
  }
}
