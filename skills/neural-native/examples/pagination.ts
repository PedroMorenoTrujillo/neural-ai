import { Component, signal } from '@angular/core';
import { View, Text, ScrollView } from '@ng-native/components';
import { NeuPaginationComponent } from '@neural-ui/native/pagination';

@Component({
  selector: 'example-pagination',
  imports: [View, Text, ScrollView, NeuPaginationComponent],
  template: `
    <scroll-view class="scroll"><view class="screen">
      <view><text class="kicker">NORTH STUDIO   /   FINANCE</text><text class="heading">Transactions</text></view>
      <view class="hero">
        <text class="meta">December expenses</text>
        <text class="figure">{{ currency(sum) }}</text>
        <text class="meta">{{ records.length }} payments</text>
      </view>
      <view class="paper">
        @for (record of visible(); track record.id) {
          <view class="line payment">
            <text class="date">{{ record.day }}</text>
            <text class="title grow">{{ record.label }}</text>
            <text class="title">{{ currency(record.cost) }}</text>
          </view>
        }
      </view>
      <neu-pagination [(page)]="page" [pageSize]="3" [total]="records.length" />
    </view></scroll-view>`,
  styles: `
    :host, .scroll { flex: 1; min-height: 0; }
    .screen { gap: 16px; padding: 16px 16px 24px; }
    .line { flex-direction: row; align-items: center; justify-content: space-between; gap: 10px; }
    .title { color: var(--neu-text, #172033); font-weight: 600; font-size: 16px; flex-shrink: 1; }
    .heading { font-size: 28px; line-height: 34px; font-weight: 700; color: var(--neu-text, #172033); flex-shrink: 1; }
    .caption { font-size: 14px; line-height: 20px; color: var(--neu-muted, #596477); }
    .kicker { font-size: 12px; line-height: 18px; font-weight: 700; letter-spacing: 1.4px; color: var(--neu-accent, #3155d9); }
    .hero { border-radius: 20px; padding: 20px; gap: 10px; }
    .paper { background-color: var(--neu-surface, #fff); border-radius: 18px; }
    .figure { font-size: 28px; line-height: 34px; font-weight: 700; }
    .meta { font-size: 14px; font-weight: 600; }
    .hero { background-color: #402687; }
    .meta { color: #e2d8ff; }
    .figure { color: #ffffff; }
    .payment { padding: 13px 14px; }
    .date { font-size: 15px; font-weight: 700; border-radius: 10px; padding: 9px; color: #402687; background-color: #eee8ff; }
    .grow { flex: 1; }
  `,
})
export class ExampleComponent {
  readonly page = signal(1);
  readonly records = ['Studio rent', 'Catering', 'Print shop', 'Lens rental', 'Film', 'Travel', 'Web hosting',
    'Frames', 'Props', 'Taxi', 'Paper', 'Lighting', 'Delivery', 'Insurance', 'Supplies', 'Cleaning', 'Sound'].map(
    (label, i) => ({ id: i, label, day: 31 - i, cost: [860, 75, 120, 84, 40, 260, 22, 128, 45, 28, 16, 86, 21, 54, 38, 70, 72][i] }));
  readonly sum = this.records.reduce((n, item) => n + item.cost, 0);
  visible() { return this.records.slice((this.page() - 1) * 3, this.page() * 3); }
  currency(value: number) { return '$' + value.toLocaleString('en-US'); }
}
