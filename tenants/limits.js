// One flag, four customers. Lumen and Bolt are brands of Globex, so they follow Globex until they get a value of
// their own. The code only says who is asking: the values and the family tree live in CompanyFlags.
import { OpenFeature } from '@openfeature/server-sdk';
import { OFREPProvider } from '@openfeature/ofrep-provider';

const { FLAGS_URL, FLAGS_API_KEY } = process.env;
if (!FLAGS_URL || !FLAGS_API_KEY) throw new Error('Set FLAGS_URL and FLAGS_API_KEY');

const customers = [
  ['Acme', { company: 'acme' }],
  ['Globex', { company: 'globex' }],
  ['Lumen, a brand of Globex', { brand: 'lumen' }],
  ['Bolt, a brand of Globex', { brand: 'bolt' }],
];

try {
  await OpenFeature.setProviderAndWait(new OFREPProvider({
    baseUrl: FLAGS_URL,
    timeoutMs: 1500,
    headers: [['Authorization', `Bearer ${FLAGS_API_KEY}`]],
  }));
  const flags = OpenFeature.getClient();

  for (const [name, tenant] of customers) {
    const result = await flags.getNumberDetails('max_upload_mb', 100, { targetingKey: 'device-1', ...tenant });
    console.log(`${name}: ${result.value} MB (${result.errorCode ?? result.reason})`);
    if (result.errorCode) process.exitCode = 1;
  }
} finally {
  await OpenFeature.close();
}
