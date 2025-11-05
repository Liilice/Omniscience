import {ActivityIndicator, ScrollView} from 'react-native';
import ProfilCard from '../../components/cards/profils/Profil';
import Settings from '../../components/cards/profils/Settings';
import {SafeAreaView} from 'react-native-safe-area-context';
import {FetchUtils} from '../../constants/fetchUtils';
import {AuthContext} from '../../../App';
import {useContext, useEffect, useState} from 'react';
import {ProfilData} from '../../type/ProfilScreen';
import {getApiPath} from '../../constants/apiConstant';
import NetInfo from '@react-native-community/netinfo';
import {useApi} from '../../hooks/isConnect';
import NetworkDown from '../../components/networkDown';
import AppBackground from '../../components/AppBackground';

const ProfilPage = () => {
  const {isConnectNeoApi, isConnectNestApi} = useApi();
  const {userToken} = useContext(AuthContext);
  const [profilData, setProfilData] = useState<ProfilData | null>(null);
  const [status, setStatus] = useState<{
    status: 'loading' | 'error' | 'success';
  }>({status: 'loading'});

  const fetchData = async (token: string) => {
    return await FetchUtils({
      url: `${getApiPath().urlNest}/users/ownData`,
      method: 'GET',
      bearer: token,
    });
  };

  useEffect(() => {
    if (!userToken) return;

    NetInfo.addEventListener(async state => {
      const pingNest = await isConnectNestApi();
      const pingNeo = await isConnectNeoApi();
      const isConnected = state.isConnected;

      if (!pingNest.ok || !pingNeo.ok || isConnected === false) {
        setStatus({status: 'error'});
        return;
      }

      try {
        const data = await fetchData(userToken);
        if (data) {
          setProfilData(data);
          setStatus({status: 'success'});
        }
      } catch (err) {
        console.error('fetch error', err);
      }
    });
  }, [userToken]);

  if (status.status === 'loading') {
    return (
      <SafeAreaView
        style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (status.status === 'error') {
    return <NetworkDown />;
  }

  return (
    <AppBackground>
      <SafeAreaView edges={['top']}>
        <ScrollView>
          <ProfilCard profilData={profilData} />
          <Settings />
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
};

export default ProfilPage;
