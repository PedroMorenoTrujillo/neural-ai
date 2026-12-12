import { Component } from '@angular/core';
import { SafeAreaProvider, SafeAreaView, ScrollView } from '@ng-native/components';
import { NeuThemeComponent } from '@neural-ui/native/theme';
import { NativeFormsExample } from '../../skills/neural-native/examples/forms';
import { NativeCollectionsExample } from '../../skills/neural-native/examples/collections';
import { NativeNavigationExample } from '../../skills/neural-native/examples/navigation';
import { NativeOverlaysExample } from '../../skills/neural-native/examples/overlays';
import { NativeThemeExample } from '../../skills/neural-native/examples/theme';
import { NativeHapticsExample } from '../../skills/neural-native/examples/haptics';

import { ExampleComponent as AdaptiveBreadcrumb } from '../../skills/neural-native/examples/breadcrumb';
import { ExampleComponent as AdaptivePagination } from '../../skills/neural-native/examples/pagination';
import { ExampleComponent as AdaptiveDetailList } from '../../skills/neural-native/examples/detail-list';
import { ExampleComponent as AdaptiveCommandPalette } from '../../skills/neural-native/examples/command-palette';
import { ExampleComponent as AdaptiveTable } from '../../skills/neural-native/examples/table';
import { ExampleComponent as AdaptiveScheduler } from '../../skills/neural-native/examples/scheduler';
import { ExampleComponent as AdaptiveKanban } from '../../skills/neural-native/examples/kanban';
import { ExampleComponent as AdaptiveDashboardGrid } from '../../skills/neural-native/examples/dashboard-grid';

@Component({
  selector: 'native-test-host',
  imports: [SafeAreaProvider, SafeAreaView, ScrollView, NeuThemeComponent,
    NativeFormsExample, NativeCollectionsExample, NativeNavigationExample, NativeOverlaysExample, NativeThemeExample, NativeHapticsExample,
    AdaptiveBreadcrumb, AdaptivePagination, AdaptiveDetailList, AdaptiveCommandPalette, AdaptiveTable, AdaptiveScheduler, AdaptiveKanban, AdaptiveDashboardGrid],
  template: `
    <safe-area-provider>
      <neu-theme scheme="light">
        <safe-area-view class="screen">
          <scroll-view class="screen" [contentContainerStyle]="{ flexGrow: 1 }" keyboardShouldPersistTaps="handled">
            @switch (example) {
              @case ('collections') { <native-collection-example /> }
              @case ('navigation') { <native-navigation-example /> }
              @case ('overlays') { <native-overlay-example /> }
              @case ('theme') { <native-theme-example /> }
              @case ('haptics') { <native-haptics-example /> }
              @case ('breadcrumb') { <example-breadcrumb /> }
              @case ('pagination') { <example-pagination /> }
              @case ('detail-list') { <example-detail-list /> }
              @case ('command-palette') { <example-command-palette /> }
              @case ('table') { <example-table /> }
              @case ('scheduler') { <example-scheduler /> }
              @case ('kanban') { <example-kanban /> }
              @case ('dashboard-grid') { <example-dashboard-grid /> }
              @default { <native-profile-example /> }
            }
          </scroll-view>
        </safe-area-view>
      </neu-theme>
    </safe-area-provider>
  `,
  styles: `:host, .screen { flex: 1; }`,
})
export class NativeTestHost {
  readonly example = new URLSearchParams(location.search).get('example') ?? 'forms';
}
