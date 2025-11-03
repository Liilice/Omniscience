import {ScrollView} from 'react-native';
import ProfilCard from '../../components/cards/profils/Profil';
import Settings from '../../components/cards/profils/Settings';
import {SafeAreaView} from 'react-native-safe-area-context';
import {FetchUtils} from '../../constants/fetchUtils';
import {AuthContext} from '../../../App';
import {useContext, useEffect, useState} from 'react';
import {ProfilData} from '../../type/ProfilScreen';
import {getApiPath} from '../../constants/apiConstant';

const ProfilPage = () => {
  const {userToken} = useContext(AuthContext);
  const [profilData, setProfilData] = useState<ProfilData | null>(null);

  const fetchData = async (token: string) => {
    return await FetchUtils({
      url: `${getApiPath().urlNest}/users/ownData`,
      method: 'GET',
      bearer: token,
    });
  };

  useEffect(() => {
    if (!userToken) return;

    (async () => {
      try {
        const data = await fetchData(userToken);
        setProfilData(data);
      } catch (err) {
        console.error('fetch error', err);
      }
    })();
  }, [userToken]);

  return (
    <SafeAreaView edges={['top']}>
      <ScrollView>
        <ProfilCard profilData={profilData} />
        <Settings />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfilPage;
