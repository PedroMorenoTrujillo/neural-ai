import { NeuUploader, type NeuUploaderProps } from '@neural-ui/react-native';

export function UploaderExample({ upload }: Pick<NeuUploaderProps, 'upload'>) {
  return (
    <NeuUploader upload={upload} />
  );
}
