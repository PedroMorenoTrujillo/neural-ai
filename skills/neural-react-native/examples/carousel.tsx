import { NeuCarousel } from '@neural-ui/react-native/carousel';

export function CarouselExample({ uri }: { uri: string }) {
  return (
    <NeuCarousel items={[{ id: "a", uri, label: "Cover" }]} />
  );
}
