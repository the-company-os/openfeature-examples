import 'server-only';
import { OpenFeature } from '@openfeature/server-sdk';
import { OFREPProvider } from '@openfeature/ofrep-provider';

async function connect() {
  const { FLAGS_URL, FLAGS_API_KEY } = process.env;
  if (!FLAGS_URL || !FLAGS_API_KEY) throw new Error('Missing flag settings');
  await OpenFeature.setProviderAndWait(new OFREPProvider({
    baseUrl: FLAGS_URL,
    headers: [['Authorization', `Bearer ${FLAGS_API_KEY}`]],
    timeoutMs: 1500,
  }));
  return OpenFeature.getClient();
}

let ready: ReturnType<typeof connect> | undefined;

export async function readCheckout(targetingKey: string) {
  try {
    const flags = await (ready ??= connect());
    const result = await flags.getBooleanDetails('new_checkout', false, { targetingKey });
    console.log('new_checkout', result.value, result.errorCode ?? result.reason);
    return result.value;
  } catch {
    ready = undefined;
    console.error('Check FLAGS_URL and FLAGS_API_KEY');
    return false;
  }
}
