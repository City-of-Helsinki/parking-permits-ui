import { useCallback, useContext, useEffect, useState } from 'react';
import { useAuthenticatedUser } from 'hds-react';
import { ApiFetchError, FetchStatus } from '../client/types';
import {
  changeAddress,
  createDraftPermit,
  createOrder,
  deleteDraftPermit,
  endPermits,
  getAllPermits,
  getChangeAddressPriceChanges,
  updateDraftPermit,
} from '../graphql/permitGqlClient';
import {
  ParkingPermitError,
  Permit,
  PermitActions,
  PermitStatus,
  PermitUpdatePayload,
  UserAddress,
} from '../types';
import { formatErrors, dateAsNumber, getEnvValue } from '../utils';
import { UserProfileContext } from './userProfileProvider';

const usePermitState = (): PermitActions => {
  const profileCtx = useContext(UserProfileContext);
  const [status, setStatus] = useState<FetchStatus>('waiting');
  const [step, setStep] = useState<number>(0);
  const [permits, setPermits] = useState<Permit[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<
    UserAddress | undefined
  >(undefined);
  const [error, setError] = useState<ApiFetchError>();
  const user = useAuthenticatedUser();
  const profile = profileCtx?.getProfile();

  const onError = (errors: ParkingPermitError[] | string | string[]) => {
    setStatus('error');
    setError(formatErrors(errors));
  };

  const fetchPermits = useCallback(async () => {
    setStatus('loading');

    await getAllPermits()
      .then(userPermits => {
        setPermits(userPermits || []);
        if (userPermits?.length) {
          setSelectedAddress(
            profileCtx
              ?.getAddresses()
              .find(address => address?.id === userPermits[0].address.id)
          );
        } else if (!selectedAddress) {
          setSelectedAddress(profileCtx?.getAddresses()[0]);
        }
        setStatus('loaded');
      })
      .catch(onError);
  }, [profileCtx, selectedAddress]);

  const updatePermit = useCallback(
    async (payload: PermitUpdatePayload, permitId: string | undefined) => {
      setStatus('loading');
      updateDraftPermit(payload, permitId).then(fetchPermits).catch(onError);
    },
    [fetchPermits]
  );

  const createPermit = useCallback(
    async (registration: string) => {
      setStatus('loading');
      createDraftPermit(selectedAddress as UserAddress, registration)
        .then(fetchPermits)
        .catch(onError);
    },
    [selectedAddress, fetchPermits]
  );

  const deletePermit = useCallback(
    async (permitId: string) => {
      setStatus('loading');
      deleteDraftPermit(permitId).then(fetchPermits).catch(onError);
    },
    [fetchPermits]
  );

  const endValidPermits = useCallback(
    async (permitIds: string[], endType: string, iban: string) => {
      setStatus('loading');
      return endPermits(permitIds, endType, iban)
        .then(async ended => {
          await fetchPermits();
          return ended;
        })
        .catch(errors => {
          onError(errors);
          return false;
        });
    },
    [fetchPermits]
  );

  const createOrderRequest = useCallback(async () => {
    setStatus('loading');
    const profileUser = user?.profile?.sub;
    try {
      const order = await createOrder();
      if (order.checkoutUrl) {
        window.open(`${order.checkoutUrl}?user=${profileUser}`, '_self');
      }
    } catch (errors) {
      onError(errors as ParkingPermitError[]);
      throw errors;
    }
  }, [user]);

  const changeAddressRequest = useCallback(
    async (addressId: string, iban: string | undefined) => {
      setStatus('loading');
      const { checkoutUrl } = await changeAddress(addressId, iban);
      if (checkoutUrl) {
        window.open(`${checkoutUrl}`, '_self');
      } else {
        await fetchPermits();
      }
    },
    [fetchPermits]
  );

  useEffect(() => {
    const allowedAgeLimit = getEnvValue('REACT_APP_ALLOWED_AGE_LIMIT') || 0;
    if (status === 'waiting' && profile && profile.age >= +allowedAgeLimit) {
      // Deferred so fetchPermits does not set state synchronously in the effect.
      Promise.resolve().then(fetchPermits);
    }
  }, [fetchPermits, status, profile]);

  const getValidPermits = () =>
    permits.filter(
      permit =>
        [PermitStatus.VALID, PermitStatus.PAYMENT_IN_PROGRESS].includes(
          permit.status
        ) ||
        ((permit.status === PermitStatus.DRAFT ||
          permit.status === PermitStatus.PRELIMINARY) &&
          permit.isOrderConfirmed)
    );

  // Note that the list of permits is NOT taken from the state of the hook.
  const permitsHaveStarted = (permitsToCheck: Permit[]) =>
    permitsToCheck.every(
      p => p.startTime && dateAsNumber(p.startTime) < new Date().valueOf()
    );

  return {
    getStatus: () => status,
    getStep: () => step,
    getSelectedAddress: () => selectedAddress,
    permitExists: registration =>
      permits.some(
        p => p.vehicle.registrationNumber === registration.toUpperCase()
      ),
    setSelectedAddress: userAddress => setSelectedAddress(userAddress),
    getPermits: () => permits,
    permitsHaveStarted: (permitsToCheck: Permit[]) =>
      permitsHaveStarted(permitsToCheck),
    fetchPermits: (): Promise<void> => fetchPermits(),
    getDraftPermits: () =>
      permits
        .filter(
          permit =>
            permit.status === PermitStatus.DRAFT ||
            permit.status === PermitStatus.PRELIMINARY
        )
        .sort(a => (a.primaryVehicle ? -1 : 1)),
    getValidPermits: () => getValidPermits(),
    getChangeAddressPriceChanges,
    changeAddress: (addressId, iban) => changeAddressRequest(addressId, iban),
    // For all permits, check if the permit has address changed-flag
    // on. (Which in turn is based on comparison to the users'
    // addresses.) As the permits _should_ have the same address, a
    // single outdated address is enough.
    permitsHaveOutdatedAddresses: () =>
      getValidPermits().some(p => p.addressChanged),
    setStep: count => setStep(count),
    updatePermit: (payload, permitId) => updatePermit(payload, permitId),
    deletePermit: permitId => deletePermit(permitId),
    endValidPermits: (permitIds, endType, iban) =>
      endValidPermits(permitIds, endType, iban),
    createPermit: registration => createPermit(registration),
    createOrderRequest: () => createOrderRequest(),
    clearErrorMessage: () => {
      setStatus('loaded');
      setError('');
    },
    getErrorMessage: () => {
      if (!error) {
        return undefined;
      }
      return error;
    },
  } as PermitActions;
};

export default usePermitState;
