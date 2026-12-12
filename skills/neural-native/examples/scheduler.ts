import { Component, signal } from '@angular/core';
import { View, Text, ScrollView } from '@ng-native/components';
import { NeuSchedulerComponent, type NeuSchedulerEvent } from '@neural-ui/native/scheduler';

@Component({
  selector: 'example-scheduler',
  imports: [View, Text, ScrollView, NeuSchedulerComponent],
  template: `
    <scroll-view class="scroll"><view class="screen">
      <view><text class="kicker">STUDIO   /   BOOKINGS</text><text class="heading">Your schedule</text></view>
      <view class="hero">
        <text class="heroTitle">{{ appointment()?.title || 'Portrait sessions' }}</text>
        <text class="heroText">{{ appointment()?.detail || 'Choose a session to see its details.' }}</text>
      </view>
      <neu-scheduler [events]="events" [(date)]="date" [(selection)]="selected" />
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
    .hero { background-color: #e7e1ff; } .heroTitle { color: #332064; font-size: 20px; font-weight: 700; } .heroText { color: #504079; font-size: 15px; }
  `,
})
export class ExampleComponent {
  readonly selected = signal('');
  readonly date = signal('2026-12-09');
  readonly events: NeuSchedulerEvent[] = [
    { id: 'light', date: '2026-12-09', start: '09:00', end: '09:45', title: 'Light tests', detail: 'Studio A · Sam Lee' },
    { id: 'film', date: '2026-12-09', start: '11:00', end: '12:30', title: 'Film portraits', detail: 'Studio B · Mia Chen' },
    { id: 'prints', date: '2026-12-09', start: '15:00', end: '16:00', title: 'Print review', detail: 'Gallery · Leo Cruz' },
    { id: 'color', date: '2026-12-10', start: '10:00', end: '11:30', title: 'Color workshop', detail: 'Studio A · Zoe Allen' },
    { id: 'cover', date: '2026-12-08', start: '13:00', end: '14:00', title: 'Cover shoot', detail: 'Studio B' },
    { id: 'edit', date: '2026-12-11', start: '16:00', end: '17:00', title: 'Final edits', detail: 'Studio B' },
    { id: 'expo', date: '2026-12-16', start: '17:00', end: '20:00', title: 'Exhibition', detail: 'Gallery' },
  ];
  appointment() { return this.events.find(event => event.id === this.selected()); }
}
