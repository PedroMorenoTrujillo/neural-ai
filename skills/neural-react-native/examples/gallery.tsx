import { NeuGallery } from '@neural-ui/react-native/gallery';

export function GalleryExample({ uri }: { uri: string }) {
  return (
    <NeuGallery items={[{ id: "a", uri, label: "Cover" }]} />
  );
}
