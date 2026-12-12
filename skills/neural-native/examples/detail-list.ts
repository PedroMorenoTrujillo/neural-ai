import { Component, signal } from '@angular/core';
import { View, Text, ScrollView } from '@ng-native/components';
import { NeuDetailListComponent } from '@neural-ui/native/detail-list';

@Component({
  selector: 'example-detail-list',
  imports: [View, Text, ScrollView, NeuDetailListComponent],
  template: `
    <scroll-view class="scroll"><view class="screen">
      <view><text class="kicker">RAIL   /   JOURNEY 08</text><text class="heading">Your ticket</text></view>
      <view class="hero">
        <view class="line"><text class="meta">FRI   18 DEC</text><text class="meta">DIRECT</text></view>
        <view class="line"><text class="figure">MAD</text><view class="track" /><text class="figure">BCN</text></view>
        <view class="line"><text class="meta">Madrid · 09:00</text><text class="meta">Barcelona · 11:45</text></view>
      </view>
      <view class="paper">
        <neu-detail-list [items]="details" (action)="expanded.set(!expanded())" />
      </view>
      @if (expanded()) {
        <view class="note"><text class="info">Seat 14A · Window</text><text class="info">Quiet coach, left side facing forward.</text></view>
      }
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
    .hero { background-color: #144e4c; }
    .figure { color: #ffffff; }
    .meta { color: #d7fff1; flex-shrink: 1; }
    .track { height: 2px; background-color: #62cbb2; flex: 1; }
    .note { background-color: #cff6e7; border-radius: 16px; padding: 14px; gap: 6px; }
    .info { color: #174e42; font-size: 15px; font-weight: 600; }
  `,
})
export class ExampleComponent {
  readonly expanded = signal(false);
  readonly details = [
    { id: 'ref', label: 'Booking', value: 'R6Y8Q' }, { id: 'name', label: 'Passenger', value: 'Ada Lane' },
    { id: 'train', label: 'Train', value: '06412' }, { id: 'coach', label: 'Coach', value: '04' },
    { id: 'seat', label: 'Seat', value: '14A', action: 'Details' }, { id: 'fare', label: 'Fare', value: 'Flex' },
  ];
}
