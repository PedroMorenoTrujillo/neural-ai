import { NeuDashboardGrid, NeuDashboardTile, NeuBadge } from '@neural-ui/react-native';

export function DashboardGridExample() {
  return (
    <NeuDashboardGrid><NeuDashboardTile id="a" label="Orders"><NeuBadge label="3" /></NeuDashboardTile></NeuDashboardGrid>
  );
}
