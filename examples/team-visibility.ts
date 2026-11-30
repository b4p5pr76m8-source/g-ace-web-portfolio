/** 掲載先を決めるルールの説明用。実データは含みません。 */
type Team = 'international' | 'study';
type Organizer = Team | 'joint' | 'organization';
type Article = { kind: 'events' | 'news'; published: boolean; organizer: Organizer };

/** 1件の記事を、担当する班のページからも参照します。 */
export function visibleOnTeam(article: Article, team: Team): boolean {
  return article.published && (article.organizer === team || article.organizer === 'joint');
}
