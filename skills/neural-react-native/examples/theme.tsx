import { NeuTheme, NeuThemeScope, type NeuTokens, NeuStatsCard } from '@neural-ui/react-native';

const metrics: Partial<NeuTokens> = { metricSize: 32, metricLine: 38 };

export function Metrics() {
  return (
    <NeuTheme scheme="system" tokens={{ spacing: 16 }}>
      <NeuThemeScope tokens={metrics}>
        <NeuStatsCard label="Open orders" value={12} />
      </NeuThemeScope>
    </NeuTheme>
  );
}
