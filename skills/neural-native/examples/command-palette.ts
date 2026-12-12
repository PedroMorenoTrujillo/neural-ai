import { Component, signal } from '@angular/core';
import { View, Text, ScrollView } from '@ng-native/components';
import { NeuCommandPaletteComponent } from '@neural-ui/native/command-palette';

@Component({
  selector: 'example-command-palette',
  imports: [View, Text, ScrollView, NeuCommandPaletteComponent],
  template: `
    <scroll-view class="scroll" keyboardShouldPersistTaps="handled"><view class="screen">
      <view><text class="kicker">FOCUS   /   LIGHTING</text><text class="heading">Studio scenes</text></view>
      <view class="hero" [style.backgroundColor]="scene().color">
        <view class="line"><text class="meta">ACTIVE SCENE</text><text class="meta">{{ scene().temp }}</text></view>
        <text class="figure">{{ scene().label }}</text>
        <view class="swatches">
          @for (swatch of scene().shades; track swatch) { <view class="swatch" [style.backgroundColor]="swatch" /> }
        </view>
      </view>
      <neu-command-palette [commands]="scenes" placeholder="Try warm or cool" [(query)]="query"
        (commandAction)="selected.set($event.id); query.set('')" />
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
    .meta, .figure { color: #fff; }
    .swatches { flex-direction: row; gap: 5px; }
    .swatch { height: 22px; border-radius: 6px; flex: 1; }
  `,
})
export class ExampleComponent {
  readonly selected = signal('blue');
  readonly query = signal('');
  readonly scenes = [
    { id: 'sun', label: 'Golden hour', detail: 'Warm · Portraits', color: '#773b29', temp: '3,200 K',
      shades: ['#ff944b', '#ffbc6e', '#ffd58c', '#ffe8c9'] },
    { id: 'blue', label: 'Blue hour', detail: 'Cool · Editorial', color: '#22265e', temp: '7,000 K',
      shades: ['#6580ff', '#879cff', '#a8d1ff', '#d2f3ff'] },
    { id: 'soft', label: 'Soft daylight', detail: 'Neutral · Product', color: '#175053', temp: '5,500 K',
      shades: ['#72c6aa', '#9cddc6', '#d9f3d9', '#fbf7da'] },
  ];
  scene() { return this.scenes.find(item => item.id === this.selected()) ?? this.scenes[0]; }
}
