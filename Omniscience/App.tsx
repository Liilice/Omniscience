import React, { useEffect } from 'react';
import Tabs from './src/navigation/Tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = (): React.JSX.Element => {
  return (
    <SafeAreaProvider>
      <Tabs />
    </SafeAreaProvider>
  );
};

export default App;
