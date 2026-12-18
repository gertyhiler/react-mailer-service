import { requestUpdate } from '../../../packages/emails/src/emails/support/requests/request-update.js';
export default function Preview() {
  return requestUpdate.create(requestUpdate.example);
}
