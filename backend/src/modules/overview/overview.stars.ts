export class StarService {
  private starredKeys: Set<string> = new Set();

  getStarredKeys(): string[] {
    return Array.from(this.starredKeys);
  }

  isStarred(key: string): boolean {
    return this.starredKeys.has(key);
  }

  toggleStar(key: string): boolean {
    if (this.starredKeys.has(key)) {
      this.starredKeys.delete(key);
      return false;
    } else {
      this.starredKeys.add(key);
      return true;
    }
  }
}

export const starService = new StarService();
