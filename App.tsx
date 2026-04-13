import React from 'react';

export default function App() {
  const isStorybookEnabled = process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === 'true';

  if (isStorybookEnabled) {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const StorybookUI = require('./.rnstorybook').default as React.ComponentType;
    return <StorybookUI />;
  }

  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { MainApp } = require('./src/presentation/MainApp') as typeof import('./src/presentation/MainApp');
  return <MainApp />;
}
