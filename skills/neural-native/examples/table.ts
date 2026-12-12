import { Component, signal } from '@angular/core';
import { View, Text, ScrollView } from '@ng-native/components';
import { NeuTableComponent, type NeuTableColumn } from '@neural-ui/native/table';

interface Order { id: string; client: string; total: number; status: string; }

@Component({
  selector: 'example-table',
  imports: [View, Text, ScrollView, NeuTableComponent],
  template: `
    <scroll-view class="scroll"><view class="screen">
      <view><text class="kicker">NORTH STUDIO   /   SALES</text><text class="heading">Orders</text></view>
      <view class="hero">
        <view class="line"><text class="white">{{ active()?.client || 'Total this week' }}</text>
          <text class="pill">{{ active()?.status || '5 orders' }}</text></view>
        <text class="figure">{{ currency(active()?.total ?? total) }}</text>
        <text class="sub">{{ selected() || 'December 7 – 13' }}</text>
      </view>
      <text class="caption">Sort by a heading or open an order.</text>
      <neu-table [columns]="columns" [rows]="orders" [(selection)]="selected" />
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
    .hero { background-color: #133f3d; } .sub { color: #b7f5d6; font-size: 14px; }
  `,
})
export class ExampleComponent {
  readonly selected = signal('');
  readonly orders: Order[] = [
    { id: 'NS-142', client: 'Nori Atelier', total: 1240, status: 'Paid' },
    { id: 'NS-143', client: 'Alba Works', total: 865, status: 'Pending' },
    { id: 'NS-144', client: 'Luna Lab', total: 2180, status: 'Paid' },
    { id: 'NS-145', client: 'Cove Studio', total: 350, status: 'Pending' },
    { id: 'NS-146', client: 'Atlas', total: 945, status: 'Paid' },
  ];
  readonly total = this.orders.reduce((sum, order) => sum + order.total, 0);
  readonly columns: NeuTableColumn<Order>[] = [
    { key: 'name', label: 'Client', value: row => row.client },
    { key: 'status', label: 'Status', value: row => row.status },
    { key: 'total', label: 'Total', align: 'end', value: row => row.total, format: row => this.currency(row.total) },
  ];
  active() { return this.orders.find(row => row.id === this.selected()); }
  currency(value: number) { return '$' + value.toLocaleString('en-US'); }
}
