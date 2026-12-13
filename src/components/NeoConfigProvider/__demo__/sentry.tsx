/**
 * title: sentry 接入
 * description:
 */
import { NeoConfigProvider } from 'antd-neo';

const App = () => {
  return (
    <NeoConfigProvider
      sentryInfo={{
        dsns: {
          'online-sentry-dsn': '',
          'offline-sentry-dsn': '',
        },
        release: '1.0.1-beta.1',
      }}
    >
      <></>
    </NeoConfigProvider>
  );
};

export default App;
