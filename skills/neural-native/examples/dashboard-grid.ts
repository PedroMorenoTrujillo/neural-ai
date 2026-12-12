import { Component, signal } from '@angular/core';
import { View, Text, ScrollView } from '@ng-native/components';
import { NeuDashboardGridComponent, NeuDashboardTileDirective } from '@neural-ui/native/dashboard-grid';
import { NeuButtonComponent } from '@neural-ui/native/button';

@Component({
  selector: 'example-dashboard-grid',
  imports: [View, Text, ScrollView, NeuDashboardGridComponent, NeuDashboardTileDirective, NeuButtonComponent],
  template: `
    <scroll-view class="scroll"><view class="screen">
      <view class="line">
        <view class="section"><text class="kicker">NORTH STUDIO   /   DEC 7–13</text><text class="heading">Overview</text></view>
        <neu-button size="sm" variant="tonal" [label]="editing() ? 'Done' : 'Edit'" (pressed)="editing.set(!editing())" />
      </view>
      <neu-dashboard-grid [(order)]="order" [editing]="editing()" [minTileWidth]="145" [framed]="false">
        <ng-template neuDashboardTile="revenue" label="Revenue" [span]="2">
          <view class="hero">
            <view class="line"><text class="white">Revenue</text><text class="pill">+18.4%</text></view>
            <text class="figure">$24,860</text>
            <view class="bars">@for (bar of bars; track $index; let last = $last) {
              <view class="bar" [class.today]="last" [style.height]="bar"></view>
            }</view>
            <view class="line"><text class="white">Mon</text><text class="white">Sun</text></view>
          </view>
        </ng-template>
        @for (stat of stats; track stat.id) {
          <ng-template [neuDashboardTile]="stat.id" [label]="stat.title">
            <view class="metric" [style.backgroundColor]="stat.color">
              <text class="mini">{{ stat.title }}</text><text class="value">{{ stat.value }}</text>
              <text class="note">{{ stat.note }}</text>
            </view>
          </ng-template>
        }
      </neu-dashboard-grid>
      <text class="caption">{{ editing() ? 'Use the arrows to move each tile.' : 'Edit to change the order of your tiles.' }}</text>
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
    .section { flex-shrink: 1; }
    .hero { background-color: #192e69; flex-grow: 1; }
    .bars { gap: 8px; flex-direction: row; align-items: flex-end; }
    .bar { flex: 1; background-color: #809fff; border-radius: 5px; }
    .today { background-color: #91f1cb; }
    .metric { padding: 16px; border-radius: 18px; gap: 4px; flex-grow: 1; }
    .mini, .note { color: #263757; font-size: 14px; }
    .mini { font-weight: 600; }
    .value { color: #132449; font-size: 27px; font-weight: 700; }
  `,
})
export class ExampleComponent {
  readonly order = signal<readonly string[]>(['revenue', 'orders', 'clients', 'returns', 'visits']);
  readonly editing = signal(false);
  readonly bars = [26, 34, 30, 52, 48, 64, 76];
  readonly stats = [
    { id: 'orders', title: 'Orders', value: '184', note: '32 today', color: '#bdf1df' },
    { id: 'clients', title: 'Clients', value: '96', note: '12 new', color: '#ded8ff' },
    { id: 'returns', title: 'Returns', value: '3', note: '2 resolved', color: '#ffdecc' },
    { id: 'visits', title: 'Visits', value: '8,416', note: '1,205 today', color: '#d3e6ff' },
  ];
}
