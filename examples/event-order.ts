/** 設計説明用。実データ・認証・保存処理は含みません。 */
export type EventCard = { id: string; date?: string; manualOrder?: number };

/** 日付による自動順を作り、手動指定のあるカード同士だけを並べ替えます。 */
export function orderEvents(cards: EventCard[]): EventCard[] {
  const automatic = [...cards].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
  const ranked = (card: EventCard) =>
    typeof card.manualOrder === 'number' && Number.isSafeInteger(card.manualOrder) && card.manualOrder >= 0;
  const manual = automatic.filter(ranked).sort((a, b) => a.manualOrder! - b.manualOrder!);
  let index = 0;
  return automatic.map(card => ranked(card) ? manual[index++] : card);
}

/** 自動順への復帰では、保存されている手動順を取り除きます。 */
export function resetOrder(cards: EventCard[]): EventCard[] {
  return cards.map(({manualOrder: _manualOrder, ...card}) => card);
}
