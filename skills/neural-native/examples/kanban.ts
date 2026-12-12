import { Component, signal } from '@angular/core';
import { View, Text, ScrollView } from '@ng-native/components';
import { NeuKanbanComponent, type NeuKanbanCard } from '@neural-ui/native/kanban';

@Component({
  selector: 'example-kanban',
  imports: [View, Text, ScrollView, NeuKanbanComponent],
  template: `
    <scroll-view class="scroll"><view class="screen">
      <view><text class="kicker">PRODUCT   /   SPRINT 07</text><text class="heading">Launch board</text></view>
      <view class="hero">
        <view class="line"><text class="summary">Sprint progress</text><text class="ratio">{{ done() }} of {{ cards.length }} done</text></view>
        <view class="meter">@for (card of cards; track card.id; let i = $index) {
          <view class="tick" [class.filled]="i < done()"></view>
        }</view>
      </view>
      <text class="caption">Choose a task to change its stage.</text>
      <neu-kanban [columns]="lanes" [(cards)]="cards" (cardMove)="moved.set($event.id)" />
    </view></scroll-view>`,
  styles: `
    :host, .scroll { flex: 1; min-height: 0; }
    .screen { gap: 16px; padding: 16px 16px 24px; }
    .line { flex-direction: row; align-items: center; justify-content: space-between; gap: 10px; }
    .heading { font-size: 28px; line-height: 34px; font-weight: 700; color: var(--neu-text, #172033); flex-shrink: 1; }
    .caption { font-size: 14px; line-height: 20px; color: var(--neu-muted, #596477); }
    .kicker { font-size: 12px; line-height: 18px; font-weight: 700; letter-spacing: 1.4px; color: var(--neu-accent, #3155d9); }
    .hero { border-radius: 20px; padding: 20px; gap: 7px; }
    .figure { font-size: 32px; line-height: 39px; font-weight: 700; color: #ffffff; }
    .white { color: #ffffff; font-weight: 600; font-size: 15px; }
    .pill { font-size: 13px; font-weight: 600; color: #104532; background-color: #b7f5d6; padding: 5px 9px; border-radius: 10px; }
    .hero { background-color: #ffe0d2; gap: 16px; }
    .summary, .ratio { font-size: 15px; color: #772f20; font-weight: 600; }
    .meter { flex-direction: row; gap: 5px; }
    .tick { height: 10px; border-radius: 6px; flex: 1; background-color: #ffffff; }
    .filled { background-color: #bf472d; }
  `,
})
export class ExampleComponent {
  readonly moved = signal('');
  readonly lanes = [{ id: 'todo', label: 'To do' }, { id: 'doing', label: 'Doing', limit: 3 }, { id: 'done', label: 'Done' }];
  cards: readonly NeuKanbanCard[] = [
    { id: 'story', title: 'Launch story', column: 'todo', tag: 'Editorial', description: 'Mia Chen · Dec 9' },
    { id: 'icons', title: 'App icons', column: 'todo', tag: 'Design', description: 'Leo Cruz · Dec 10' },
    { id: 'tour', title: 'Product tour', column: 'doing', tag: 'Design', description: 'Ana Ruiz · Dec 8' },
    { id: 'qa', title: 'Keyboard review', column: 'doing', tag: 'Quality', description: 'Zoe Allen · Dec 8' },
    { id: 'photos', title: 'Studio photos', column: 'done', tag: 'Editorial', description: 'Sam Lee · Dec 6' },
    { id: 'copy', title: 'Store listing', column: 'done', tag: 'Editorial', description: 'Mia Chen · Dec 7' },
  ];
  done() { return this.cards.filter(card => card.column === 'done').length; }
}
