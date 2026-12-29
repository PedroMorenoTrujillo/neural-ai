import { NeuImageViewer } from '@neural-ui/react-native/image-viewer';

export function ImageViewerExample({ uri }: { uri: string }) {
  return (
    <NeuImageViewer items={[{ id: "a", uri, label: "Cover" }]} defaultOpen />
  );
}
