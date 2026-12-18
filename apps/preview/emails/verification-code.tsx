import { verificationCode } from '../../../packages/emails/src/emails/account/auth/verification-code.js';
export default function Preview() {
  return verificationCode.create(verificationCode.example);
}
