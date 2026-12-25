import { createRoot } from 'react-dom/client';
import { OpenFeature, OpenFeatureProvider, useBooleanFlagDetails } from '@openfeature/react-sdk';
import { OFREPWebProvider } from '@openfeature/ofrep-web-provider';

const { VITE_FLAGS_URL, VITE_FLAGS_APP_KEY } = import.meta.env;

function Checkout() {
  const { value, reason, errorCode } = useBooleanFlagDetails('new_checkout', false);
  return (
    <p role="status">
      {value ? 'Express checkout' : 'Standard checkout'} ({errorCode ?? reason})
    </p>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<p role="status">Loading checkout…</p>);

try {
  if (!VITE_FLAGS_URL || !VITE_FLAGS_APP_KEY) throw new Error('Set VITE_FLAGS_URL and VITE_FLAGS_APP_KEY in .env.local');
  await OpenFeature.setContext({ targetingKey: 'device-1' });
  await OpenFeature.setProviderAndWait(new OFREPWebProvider({
    baseUrl: VITE_FLAGS_URL,
    headers: [['Authorization', `Bearer ${VITE_FLAGS_APP_KEY}`]],
    timeoutMs: 3000,
    cacheMode: 'disabled',
  }));
  root.render(
    <OpenFeatureProvider>
      <Checkout />
    </OpenFeatureProvider>,
  );
} catch (error) {
  console.error(error);
  root.render(<p role="status">Standard checkout (flags unavailable)</p>);
}
