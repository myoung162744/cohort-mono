import { DiscordSDK } from '@discord/embedded-app-sdk';

let _sdk: DiscordSDK | null = null;
export function getDiscordSdk(clientId: string) {
  if (!_sdk) {
    _sdk = new DiscordSDK(clientId);
  }
  return _sdk;
}

