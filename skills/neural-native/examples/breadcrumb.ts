import { Component, signal } from '@angular/core';
import { View, Text, ScrollView } from '@ng-native/components';
import { NeuBreadcrumbComponent } from '@neural-ui/native/breadcrumb';
import { NeuButtonComponent } from '@neural-ui/native/button';
@Component({
  selector: 'example-breadcrumb',
  imports: [View, Text, ScrollView, NeuBreadcrumbComponent, NeuButtonComponent],
  template: `
    <scroll-view class="scroll"><view class="screen">
      <view><text class="kicker">NORTH STUDIO   /   LIBRARY</text><text class="heading">Project files</text></view>
      <neu-breadcrumb [items]="path.slice(0, depth() + 1)" (selected)="depth.set(path.indexOf($event))" />
      <view class="hero">
        <view class="line"><text class="meta">CURRENT FOLDER</text><text class="meta">{{ depth() === 3 ? '3 files' : '1 folder' }}</text></view>
        <text class="figure">{{ path[depth()].label }}</text>
      </view>
      @if (depth() === 3) {
        <view class="paper">
          @for (file of files; track file.name) {
            <view class="line file"><text class="type" [style.backgroundColor]="file.color">{{ file.type }}</text>
              <text class="title grow">{{ file.name }}</text><text class="caption">{{ file.size }}</text></view>
          }
        </view>
      } @else {
        <neu-button [label]="'Open ' + path[depth() + 1].label" variant="tonal" (pressed)="depth.set(depth() + 1)" />
      }
      <text class="caption">Choose a parent folder in the path to go back.</text>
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
    .hero { background-color: #ffdaa8; }
    .figure, .meta { color: #683511; }
    .file { padding: 14px; }
    .type { color: #202545; font-size: 13px; font-weight: 700; border-radius: 9px; text-align: center; padding: 9px; min-width: 52px; }
    .grow { flex: 1; }
  `,
})
export class ExampleComponent {
  readonly depth = signal(3);
  readonly path = ['Studio', 'Files', 'Campaigns', 'Summer'].map((label, i) => ({ id: String(i), label }));
  readonly files = [
    { type: 'PDF', name: 'Art direction', color: '#ffddd6', size: '2.4 MB' },
    { type: 'JPG', name: 'Cover photo', color: '#d8e6ff', size: '4.1 MB' },
    { type: 'TXT', name: 'Credits', color: '#bdf1df', size: '12 KB' },
  ];
}
