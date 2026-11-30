import { ApolloError } from '@apollo/client';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { FetchStatus } from '../../../client/types';
import { PermitStateContext } from '../../../hooks/permitProvider';
import { UserProfileContext } from '../../../hooks/userProfileProvider';
import en from '../../../i18n/en.json';
import fi from '../../../i18n/fi.json';
import sv from '../../../i18n/sv.json';
import {
  ParkingContractType,
  Permit,
  PermitActions,
  ProfileActions,
  Product,
  ROUTES,
  STEPPER,
  UserAddress,
  UserProfile,
} from '../../../types';
import DurationSelector from '../DurationSelector';

const missingEmailTranslations: Record<
  'en' | 'fi' | 'sv',
  Record<string, string>
> = { en, fi, sv };
const missingEmailTranslationKeys = [
  'pages.durationSelector.DurationSelector.missingEmail.title',
  'pages.durationSelector.DurationSelector.missingEmail.message',
  'pages.durationSelector.DurationSelector.missingEmail.profileLink',
  'pages.durationSelector.DurationSelector.missingEmail.close',
];

vi.mock('../../../common/permit/Permit', () => ({
  default: ({ permits }: { permits: Permit[] }) => (
    <div>valid permits: {permits.length}</div>
  ),
}));

vi.mock('../../../common/permitType/PermitType', () => ({
  default: (props: {
    updatePermitData: (p: Partial<Permit>, id?: string) => void;
    updateContractType: (p: Partial<Permit>, id: string) => void;
    updateStartType: (p: Partial<Permit>, id: string) => void;
    mainPermitToUpdate: Permit;
  }) => (
    <>
      <button
        onClick={() =>
          props.updateContractType({}, props.mainPermitToUpdate.id)
        }>
        set contract
      </button>
      <button
        onClick={() => props.updateStartType({}, props.mainPermitToUpdate.id)}>
        set start
      </button>
      <button
        onClick={() =>
          props.updatePermitData({
            startTime: props.mainPermitToUpdate.startTime,
          })
        }>
        reselect date
      </button>
    </>
  ),
}));

const address = { zone: { name: 'Z1' } } as UserAddress;

const product: Product = {
  name: 'test product',
  vat: 0,
  quantity: 1,
  startDate: '2026-01-02',
  endDate: '2026-02-01',
  unitPrice: 30,
  totalPrice: 45.5,
  basePrice: 0,
  discountPrice: 0,
  lowEmissionDiscount: 0,
};

const createPermit = (overrides: Partial<Permit> = {}): Permit =>
  ({
    id: 'permit-1',
    status: 'DRAFT',
    contractType: ParkingContractType.FIXED_PERIOD,
    primaryVehicle: true,
    products: [product],
    startTime: '2026-01-02',
    endTime: '2026-02-01',
    currentPeriodEndTime: '2026-02-01',
    monthCount: 1,
    vehicle: {
      registrationNumber: 'TEST-1',
      manufacturer: 'Make',
      model: 'Model',
      updatedFromTraficomOn: null,
    },
    ...overrides,
  } as unknown as Permit);

const createContext = (draft: Permit[], valid: Permit[] = []) => ({
  getStep: vi.fn<() => number>(() => STEPPER.DURATION_SELECTOR),
  setStep: vi.fn(),
  getSelectedAddress: vi.fn<() => UserAddress | undefined>(() => address),
  getDraftPermits: vi.fn(() => draft),
  getValidPermits: vi.fn(() => valid),
  getStatus: vi.fn<() => FetchStatus>(() => 'loaded'),
  getErrorMessage: vi.fn(() => 'test error'),
  clearErrorMessage: vi.fn(),
  updatePermit: vi.fn(),
  createOrderRequest: vi.fn(),
});

const renderPage = (
  context: ReturnType<typeof createContext>,
  profile: { email: string | undefined } = { email: 'test@example.com' },
  profileStatus: FetchStatus = 'loaded',
  profileError?: string
) =>
  render(
    <MemoryRouter initialEntries={['/test']}>
      <PermitStateContext.Provider value={context as unknown as PermitActions}>
        <UserProfileContext.Provider
          value={
            {
              getProfile: () => profile as UserProfile,
              getStatus: () => profileStatus,
              getErrorMessage: () => profileError,
            } as unknown as ProfileActions
          }>
          <Routes>
            <Route path="/test" element={<DurationSelector />} />
            <Route path={ROUTES.ADDRESS} element={<div>address page</div>} />
            <Route
              path={ROUTES.PERMIT_PRICES}
              element={<div>prices page</div>}
            />
          </Routes>
        </UserProfileContext.Provider>
      </PermitStateContext.Provider>
    </MemoryRouter>
  );

const continueButton = () =>
  screen.getByRole('button', { name: /actionBtn.continue/ });

describe('DurationSelector', () => {
  it.each(['en', 'fi', 'sv'] as const)(
    'has missing-email dialog translations in %s',
    language => {
      for (const key of missingEmailTranslationKeys) {
        expect(missingEmailTranslations[language][key]).toBeTruthy();
      }
    }
  );

  it('redirects without an address or without draft permits', () => {
    const noAddress = createContext([createPermit()]);
    noAddress.getSelectedAddress.mockReturnValue(undefined);
    const { unmount } = renderPage(noAddress);
    expect(screen.getByText('address page')).toBeInTheDocument();
    unmount();

    renderPage(createContext([]));
    expect(screen.getByText('prices page')).toBeInTheDocument();
  });

  it.each(['waiting', 'loading'] as const)(
    'keeps checkout blocked while the profile is %s',
    async profileStatus => {
      const context = createContext([createPermit()]);
      renderPage(context, { email: undefined }, profileStatus);

      const button = continueButton();
      expect(button).toBeDisabled();

      await userEvent.click(button);

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(context.createOrderRequest).not.toHaveBeenCalled();
    }
  );

  it('shows the profile error instead of the missing-email dialog', async () => {
    const context = createContext([createPermit()]);
    renderPage(context, { email: undefined }, 'error', 'Profile unavailable');

    expect(screen.getByText('Profile unavailable')).toBeInTheDocument();
    expect(continueButton()).toBeDisabled();

    await userEvent.click(continueButton());

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(context.createOrderRequest).not.toHaveBeenCalled();
  });

  it('renders zone, car details, error and vehicle copyright', () => {
    const context = createContext([
      createPermit({
        vehicle: {
          ...createPermit().vehicle,
          updatedFromTraficomOn: '2026-01-01T10:00:00',
        },
      }),
    ]);
    context.getStatus.mockReturnValue('error');
    renderPage(context);

    expect(screen.getByText('Z1')).toBeInTheDocument();
    expect(screen.getByText('TEST-1 Make Model')).toBeInTheDocument();
    expect(screen.getByText('sectionLabel')).toBeInTheDocument();
    expect(screen.getByText('test error')).toBeInTheDocument();
    expect(screen.getByText(/vehicleCopyright/)).toBeInTheDocument();
    expect(screen.queryByText(/permitCount/)).not.toBeInTheDocument();
  });

  it('sets the duration step when entered from another step', () => {
    const context = createContext([createPermit()]);
    context.getStep.mockReturnValue(STEPPER.PERMIT_PRICES);
    renderPage(context);

    expect(context.setStep).toHaveBeenCalledWith(STEPPER.DURATION_SELECTOR);
  });

  it('numbers multiple drafts and lists valid permits', () => {
    const primary = createPermit({ id: 'valid-1' });
    const context = createContext(
      [
        createPermit({ id: 'draft-1', primaryVehicle: false }),
        createPermit({ id: 'draft-2', primaryVehicle: true }),
      ],
      [primary]
    );
    renderPage(context);

    expect(screen.getByText('secondPermitLabel')).toBeInTheDocument();
    expect(screen.getByText(/validPermitCount/)).toBeInTheDocument();
    expect(screen.getByText('valid permits: 1')).toBeInTheDocument();
    expect(screen.getByText('permitCount {"count":1}')).toBeInTheDocument();
    expect(screen.getByText('permitCount {"count":2}')).toBeInTheDocument();
  });

  it('shows total price and dates for fixed period permits', () => {
    renderPage(createContext([createPermit()]));

    expect(screen.getAllByText('(2.1.2026 - 1.2.2026)')).toHaveLength(2);
    expect(screen.getAllByText('45.50 €')).toHaveLength(2);
  });

  it('shows monthly price and no month input for open ended permits', () => {
    renderPage(
      createContext([
        createPermit({ contractType: ParkingContractType.OPEN_ENDED }),
      ])
    );

    expect(screen.getAllByText('30.00 common.pricePerMonth')).toHaveLength(2);
    expect(screen.getByText('openEndedAssistiveText')).toBeInTheDocument();
    expect(screen.queryByRole('spinbutton')).not.toBeInTheDocument();
  });

  it('enables the month input after start type is set and updates the permit', async () => {
    const context = createContext([createPermit({ id: 'draft-1' })]);
    renderPage(context);

    expect(screen.getByRole('spinbutton')).toBeDisabled();
    expect(screen.getByText(/fixedPeriodAssistiveText/)).toHaveTextContent(
      '"max":12'
    );

    await userEvent.click(screen.getByText('set start'));
    fireEvent.change(screen.getByRole('spinbutton'), {
      target: { value: '5' },
    });

    expect(screen.getByRole('spinbutton')).toBeEnabled();
    expect(context.updatePermit).toHaveBeenCalledWith(
      { monthCount: 5, contractType: ParkingContractType.FIXED_PERIOD },
      'draft-1'
    );

    fireEvent.change(screen.getByRole('spinbutton'), {
      target: { value: '' },
    });

    expect(context.updatePermit).toHaveBeenLastCalledWith(
      { monthCount: 5, contractType: ParkingContractType.FIXED_PERIOD },
      'draft-1'
    );
  });

  describe('max months of a second permit', () => {
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2026-01-01T00:00:00'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it.each([
      // Partial final months are not purchasable
      { endTime: '2026-04-15T00:00:00', max: 3 },
      // primary permit ends exactly after three months
      { endTime: '2026-04-02T00:00:00', max: 3 },
    ])('is $max when primary ends $endTime', ({ endTime, max }) => {
      const primary = createPermit({ id: 'valid-1', endTime });
      const secondary = createPermit({ id: 'draft-1', primaryVehicle: false });
      renderPage(createContext([secondary], [primary]));

      expect(screen.getByText(/fixedPeriodAssistiveText/)).toHaveTextContent(
        `"max":${max}`
      );
      expect(screen.getByRole('spinbutton')).toHaveAttribute(
        'max',
        String(max)
      );
    });

    it('is 12 when the primary permit is open ended', () => {
      const primary = createPermit({
        id: 'valid-1',
        contractType: ParkingContractType.OPEN_ENDED,
      });
      const secondary = createPermit({ id: 'draft-1', primaryVehicle: false });
      renderPage(createContext([secondary], [primary]));

      expect(screen.getByRole('spinbutton')).toHaveAttribute('max', '12');
    });
  });

  it('requires contract and start type before continuing, then orders', async () => {
    const context = createContext([createPermit()]);
    renderPage(context);

    expect(continueButton()).toBeDisabled();
    await userEvent.click(screen.getByText('set contract'));
    expect(continueButton()).toBeDisabled();
    await userEvent.click(screen.getByText('set start'));

    const button = continueButton();
    expect(button).toBeEnabled();
    expect(button.querySelector('svg')).not.toBeNull();
    await userEvent.click(button);

    expect(context.createOrderRequest).toHaveBeenCalledTimes(1);
    expect(button).toBeDisabled();
    expect(button).toHaveTextContent('actionBtn.continue');
    expect(button.querySelector('svg')).toBeNull();
  });

  it('clears the order spinner and shows an error when checkout fails', async () => {
    const context = createContext([createPermit()]);
    const requestError = new ApolloError({
      networkError: new Error(
        'Response not successful: Received status code 400'
      ),
    });
    context.createOrderRequest.mockImplementation(() => {
      context.getStatus.mockReturnValue('error');
      context.getErrorMessage.mockReturnValue(requestError.message);
      return Promise.reject(requestError);
    });
    renderPage(context);

    await userEvent.click(screen.getByText('set contract'));
    await userEvent.click(screen.getByText('set start'));
    await userEvent.click(continueButton());

    expect(await screen.findByText(requestError.message)).toBeInTheDocument();
    expect(continueButton()).toBeEnabled();
  });

  it.each([
    'Email is required to create an order',
    'Sähköpostiosoite on pakollinen tilausta tehtäessä.',
    'En e-postadress krävs för att skapa en beställning.',
  ])(
    'shows the missing email dialog for API error "%s"',
    async errorMessage => {
      const context = createContext([createPermit()]);
      context.createOrderRequest.mockImplementation(() => {
        context.getStatus.mockReturnValue('error');
        context.getErrorMessage.mockReturnValue(errorMessage);
        context.clearErrorMessage.mockImplementation(() => {
          context.getStatus.mockReturnValue('loaded');
        });
        return Promise.reject([{ message: errorMessage }]);
      });
      renderPage(context);

      await userEvent.click(screen.getByText('set contract'));
      await userEvent.click(screen.getByText('set start'));
      await userEvent.click(continueButton());

      expect(await screen.findByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('message')).toBeInTheDocument();
      expect(context.clearErrorMessage).toHaveBeenCalledOnce();
      expect(continueButton()).toBeEnabled();
    }
  );

  it.each(['', '   ', undefined])(
    'blocks checkout and links to the profile when email is missing (%s)',
    async email => {
      const originalEnv = window['_env_'];
      const profileUrl = 'https://profile.example.test';
      window['_env_'] = {
        ...originalEnv,
        REACT_APP_PROFILE_UI_URL: profileUrl,
      };

      try {
        const context = createContext([createPermit()]);
        renderPage(context, { email });

        await userEvent.click(screen.getByText('set contract'));
        await userEvent.click(screen.getByText('set start'));
        await userEvent.click(continueButton());

        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText('message')).toBeInTheDocument();
        expect(
          screen.getByRole('link', { name: 'profileLink' })
        ).toHaveAttribute('href', profileUrl);
        expect(context.createOrderRequest).not.toHaveBeenCalled();
        expect(continueButton()).toBeEnabled();

        await userEvent.click(screen.getByRole('button', { name: 'close' }));
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      } finally {
        window['_env_'] = originalEnv;
      }
    }
  );

  it('navigates back to permit prices', async () => {
    renderPage(createContext([createPermit()]));

    await userEvent.click(
      screen.getByRole('button', { name: /actionBtn.back/ })
    );

    expect(screen.getByText('prices page')).toBeInTheDocument();
  });
});

it('blocks checkout when the requested second-permit duration does not fit', async () => {
  const primary = createPermit({
    id: 'valid',
    startTime: '2099-01-01',
    endTime: '2099-02-01',
  });
  const secondary = createPermit({
    id: 'secondary',
    primaryVehicle: false,
    startTime: '2099-01-02',
    monthCount: 2,
  });
  const context = createContext([secondary], [primary]);
  renderPage(context);
  await userEvent.click(screen.getByText('set contract'));
  await userEvent.click(screen.getByText('set start'));
  expect(
    screen.getByRole('button', { name: /actionBtn.continue/ })
  ).toBeDisabled();
  expect(context.createOrderRequest).not.toHaveBeenCalled();
});

it('allows selecting two months when both permits share a future start date', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-11-13T12:00:00+02:00'));
  try {
    const primary = createPermit({
      id: 'valid',
      startTime: '2026-11-14T00:00:00+02:00',
      endTime: '2027-01-13T23:59:59+02:00',
      monthCount: 2,
    });
    const secondary = createPermit({
      id: 'secondary',
      primaryVehicle: false,
      startTime: primary.startTime,
      endTime: '2026-12-13T23:59:59.999999+02:00',
      monthCount: 1,
    });
    const context = createContext([secondary], [primary]);
    renderPage(context);
    await userEvent.click(screen.getByText('set contract'));
    await userEvent.click(screen.getByText('set start'));
    const duration = screen.getByRole('spinbutton');
    expect(duration).toHaveAttribute('max', '2');
    await userEvent.click(
      screen.getByRole('button', { name: 'Increase by one' })
    );
    expect(context.updatePermit).toHaveBeenCalledWith(
      { monthCount: 2, contractType: ParkingContractType.FIXED_PERIOD },
      'secondary'
    );
  } finally {
    vi.useRealTimers();
  }
});

it('resets the duration in the same request when the date is reselected', async () => {
  const primary = createPermit({
    id: 'valid',
    startTime: '2099-11-14T00:00:00+02:00',
    endTime: '2100-01-13T23:59:59+02:00',
    monthCount: 2,
  });
  const secondary = createPermit({
    id: 'secondary',
    primaryVehicle: false,
    startTime: primary.startTime,
    endTime: primary.endTime,
    monthCount: 2,
  });
  const context = createContext([secondary], [primary]);
  renderPage(context);
  expect(screen.getByRole('spinbutton')).toHaveValue(2);
  await userEvent.click(screen.getByText('reselect date'));
  expect(context.updatePermit).toHaveBeenCalledExactlyOnceWith(
    {
      startTime: secondary.startTime,
      contractType: ParkingContractType.FIXED_PERIOD,
      monthCount: 1,
    },
    undefined
  );
});

it('rechecks the second-permit dates with the current time on submit', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-11-13T12:00:00+02:00'));
  try {
    const primary = createPermit({
      id: 'valid',
      startTime: '2026-11-14T00:00:00+02:00',
      endTime: '2026-12-13T23:59:59+02:00',
    });
    const secondary = createPermit({
      id: 'secondary',
      primaryVehicle: false,
      startTime: primary.startTime,
      monthCount: 1,
    });
    const context = createContext([secondary], [primary]);
    renderPage(context);
    await userEvent.click(screen.getByText('set contract'));
    await userEvent.click(screen.getByText('set start'));
    const button = screen.getByRole('button', { name: /actionBtn.continue/ });
    expect(button).toBeEnabled();

    vi.setSystemTime(new Date('2026-11-15T00:30:00+02:00'));
    await userEvent.click(button);

    expect(context.createOrderRequest).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
    expect(screen.getByText('secondaryPermitDates')).toBeInTheDocument();
  } finally {
    vi.useRealTimers();
  }
});
