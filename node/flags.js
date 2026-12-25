import { OpenFeature } from '@openfeature/server-sdk';
import { OFREPProvider } from '@openfeature/ofrep-provider';

const { FLAGS_URL, FLAGS_API_KEY } = process.env;
if (!FLAGS_URL || !FLAGS_API_KEY) throw new Error('Set FLAGS_URL and FLAGS_API_KEY');

try {
  await OpenFeature.setProviderAndWait(new OFREPProvider({
    baseUrl: FLAGS_URL,
    timeoutMs: 1500,
    headers: [['Authorization', `Bearer ${FLAGS_API_KEY}`]],
  }));

  const result = await OpenFeature.getClient().getBooleanDetails('new_checkout', false, {
    targetingKey: 'device-1',
  });
  console.log('new_checkout', result.value, result.errorCode ?? result.reason);
  if (result.errorCode) process.exitCode = 1;
} finally {
  await OpenFeature.close();
}
