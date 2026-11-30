import { ApolloError } from '@apollo/client';
import { ApolloQueryResult } from '@apollo/client/core/types';
import { isEmpty } from 'lodash';
import { getApiTokensFromStorage } from 'hds-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ApiFetchError, FetchStatus } from '../client/types';
import { GraphQLClient } from '../graphql/graphqlClient';
import myProfileQueryDocument from '../graphql/myProfileQuery';
import updateLanguageDocument from '../graphql/updateLanguage';
import {
  ProfileActions,
  ProfileQueryResult,
  UpdateLanguageResult,
  UserProfile,
} from '../types';
import { formatErrors } from '../utils';
import { useIsAuthorizationReady } from '../client/useIsAuthReady';
import { getGqlClient } from './graphqlClientModule';

const useProfile = (): ProfileActions => {
  const tokens = getApiTokensFromStorage();
  const [isLoginReady, loginInProgress] = useIsAuthorizationReady();
  const profileGqlClient = getGqlClient() as GraphQLClient;
  const { i18n } = useTranslation();
  const [status, setStatus] = useState<FetchStatus>('waiting');
  const [profile, setProfile] = useState<UserProfile | undefined>(undefined);
  const [error, setError] = useState<ApiFetchError>();

  let hasApiToken = false;
  if (tokens) {
    hasApiToken = true;
  }

  const profileLoaded = !isEmpty(profile);

  const updateLanguage = (lang: string) => {
    if (profileGqlClient) {
      profileGqlClient.mutate<UpdateLanguageResult>({
        mutation: updateLanguageDocument,
        variables: { lang },
        errorPolicy: 'all',
      });
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      setStatus('loading');
      try {
        const result: ApolloQueryResult<ProfileQueryResult> =
          await profileGqlClient?.query({
            errorPolicy: 'all',
            query: myProfileQueryDocument,
          });
        if (result.errors) {
          setStatus('error');
          setError(formatErrors(result.errors));
        } else {
          setError(undefined);
          const { profile: userProfile } = result.data;
          setStatus('loaded');
          setProfile(userProfile);
          i18n.changeLanguage(userProfile.language);
        }
      } catch (error) {
        setStatus('error');
        let errorMessage = 'common.genericError';
        if (error instanceof ApolloError) {
          errorMessage = formatErrors(error);
        } else if (error instanceof Error) {
          errorMessage = error.message;
        }
        setError(errorMessage);
      }
    };
    if (hasApiToken && !profileLoaded) {
      fetchProfile();
    }
  }, [
    profileGqlClient,
    hasApiToken,
    profileLoaded,
    i18n,
    isLoginReady,
    loginInProgress,
  ]);

  return {
    getProfile: () => profile,
    getAddresses: () =>
      [profile?.primaryAddress, profile?.otherAddress].filter(
        address => !!address
      ),
    getStatus: () => status,
    getErrorMessage: () => {
      if (!error) {
        return undefined;
      }
      return error;
    },
    getLanguage: () => profile?.language,
    updateLanguage,
  } as ProfileActions;
};

export default useProfile;
