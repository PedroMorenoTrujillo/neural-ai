import type { ComponentProps } from 'react';
import { NeuInputOtp } from '@neural-ui/react-native/input-otp';

export function InputOtpExample({ onCompleted }: Pick<ComponentProps<typeof NeuInputOtp>, 'onCompleted'>) {
  return (
    <NeuInputOtp label="Code" onCompleted={onCompleted} />
  );
}
