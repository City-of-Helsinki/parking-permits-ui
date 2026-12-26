# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.7.0](https://github.com/City-of-Helsinki/parking-permits-ui/compare/parking-permits-ui-v1.6.2...parking-permits-ui-v1.7.0) (2026-12-26)


### Features

* Allow second permit with an open-ended primary permit ([749af01](https://github.com/City-of-Helsinki/parking-permits-ui/commit/749af01777ec42f5f0a6ee9cad03b370bcc62f9c))
* Cookie settings page Refs: PV-1003 ([a77d207](https://github.com/City-of-Helsinki/parking-permits-ui/commit/a77d207065ae331105f4ad7aa1e249698f4f83be))
* Display vehicle traficom fetch time ([1443b1a](https://github.com/City-of-Helsinki/parking-permits-ui/commit/1443b1a5a957bb5e1b5cf87859cfcc425d449ab7))
* Enforce second permit date rules ([6b31ca2](https://github.com/City-of-Helsinki/parking-permits-ui/commit/6b31ca21913f8c20836b004d66ac6fc38c3b2418))
* Generate third-party license notices at build time ([91de513](https://github.com/City-of-Helsinki/parking-permits-ui/commit/91de51328098698c8d4c2a10ff3cbc6689bf76b2))
* Generate third-party license notices at build time ([b741c98](https://github.com/City-of-Helsinki/parking-permits-ui/commit/b741c980d574cadd94df88a69bc1068fbe472616))
* Restrict vehicle and address changes during renewal ([db136bf](https://github.com/City-of-Helsinki/parking-permits-ui/commit/db136bf4c0608bf29a5ce12e0d85a1e1dab20807))
* Show dialog for missing checkout email ([98b62ae](https://github.com/City-of-Helsinki/parking-permits-ui/commit/98b62aef4ad22fc601c98b3ad21f4cce59858400))
* Show user name in logout dropdown ([6686ac3](https://github.com/City-of-Helsinki/parking-permits-ui/commit/6686ac3f5e2d3ef7531ccd188a05892248de3560))
* Simplify low-emission-/discount-logic ([7be65e9](https://github.com/City-of-Helsinki/parking-permits-ui/commit/7be65e9cb697c081debe822c4713f0c0cc8fdd0e))
* Upgrade Sentry SDK and configure tracing, replays and sourcemaps ([57ec6e9](https://github.com/City-of-Helsinki/parking-permits-ui/commit/57ec6e9fc7eb781de3270fc4c41882f533c114fe))


### Bug Fixes

* Add guard against malformed values ([5516c77](https://github.com/City-of-Helsinki/parking-permits-ui/commit/5516c77d5c205b7da6fbf8e1b6bfbfee1cb966b0))
* Adjust 'periodic inspection rejected'-text ([8570a4e](https://github.com/City-of-Helsinki/parking-permits-ui/commit/8570a4eb02f6a5aea9dde7431e8dfdf15360580e))
* Adjust EndPermitResult notifications ([177d692](https://github.com/City-of-Helsinki/parking-permits-ui/commit/177d692f676204977caaf448964061606e5672ad))
* Block permit ending when a refund needs review ([8a9be74](https://github.com/City-of-Helsinki/parking-permits-ui/commit/8a9be748fa9d18d95ca1d9872dedf371c5a7782f))
* Calculate permit-ending refunds from prepaid prices ([d99da61](https://github.com/City-of-Helsinki/parking-permits-ui/commit/d99da61970ed62d8697ba8eacf3da099d4a7d2af))
* Consent check for matomo Refs: PV-1003 ([6ab3a70](https://github.com/City-of-Helsinki/parking-permits-ui/commit/6ab3a70982ee66c2bff8bce25c8b55c6bf42d4a4))
* Correct preliminary permit processing ([68c2786](https://github.com/City-of-Helsinki/parking-permits-ui/commit/68c27866a24da51f8ffa8b8c3dc3f9cb99114caf))
* **docker:** Generate runtime env config on UI startup ([38e4ddc](https://github.com/City-of-Helsinki/parking-permits-ui/commit/38e4ddc2472b284b0edc2219f7a17b164c4e9b6a))
* Fall back to Finnish address names when Swedish ones are missing ([eaea170](https://github.com/City-of-Helsinki/parking-permits-ui/commit/eaea1706df2f27f85974003265aa4960cc5a7245))
* Footer cookies link default Refs: PV-1003 ([91245cf](https://github.com/City-of-Helsinki/parking-permits-ui/commit/91245cf7d77ba671d3a40e1f5732ca8481b111f8))
* Footer cookies link navigate Refs: PV-1003 ([39b5693](https://github.com/City-of-Helsinki/parking-permits-ui/commit/39b5693654d3d780ce5d946bd0bdba3bd98dc0a5))
* Handle HTTP 400 error in createOrderRequest and set error state ([eeb6ad0](https://github.com/City-of-Helsinki/parking-permits-ui/commit/eeb6ad08f71846d31690146f1d2315f199de5f83))
* Handle missing permit results ([9b8e130](https://github.com/City-of-Helsinki/parking-permits-ui/commit/9b8e130cb67ab20296c2d7c961015b301e8273f4))
* Match the second permit type to the primary permit ([657bdb6](https://github.com/City-of-Helsinki/parking-permits-ui/commit/657bdb60b753fa4f99812b9c3762df38596e4306))
* Prevent duplicate permit forms on tablet widths ([40f7980](https://github.com/City-of-Helsinki/parking-permits-ui/commit/40f79807c7cab6d6fd4e7c2f73219557b2634dd3))
* Show errors when server data fails to load ([6d661e6](https://github.com/City-of-Helsinki/parking-permits-ui/commit/6d661e6ed4d66aa37e80b7ea846ef9b2c344cf69))
* Show the end time of each permit in the end permit dialog ([1f5f476](https://github.com/City-of-Helsinki/parking-permits-ui/commit/1f5f476fd5d0dc73a56572fcc84a72795354fcfa))
* Stack notification messages ([b4c84b8](https://github.com/City-of-Helsinki/parking-permits-ui/commit/b4c84b8f6572bfc3b8d1d9ec92014be8c31507ad))
* Synchronize permit steps after render ([d34aef8](https://github.com/City-of-Helsinki/parking-permits-ui/commit/d34aef85ec21e2f83dc7923987b7fa80183e1c9a))
* Template load env config Refs: PV-999 ([fbdc41d](https://github.com/City-of-Helsinki/parking-permits-ui/commit/fbdc41d053515d395ce0df1ae0d25243b2850232))
* TemporaryBehicle test timers Refs: PV-1003 ([eac2468](https://github.com/City-of-Helsinki/parking-permits-ui/commit/eac2468d929e9795ba4ef0bb63ac4f0af1ca4c23))
* TemporaryVehicle test lint Refs: PV-1003 ([7c175c6](https://github.com/City-of-Helsinki/parking-permits-ui/commit/7c175c6f844e2fb2efbe51afa3e51a5e7fe739a5))
* Update second permit validity info text ([b582068](https://github.com/City-of-Helsinki/parking-permits-ui/commit/b5820680bfe7ced5645af31847a9e6288a0977e4))
* Use backend quotes for vehicle changes ([0ed2ef4](https://github.com/City-of-Helsinki/parking-permits-ui/commit/0ed2ef4538adffa391f5e743789474e190f48247))
* Use each permit's own update card URL ([8897c21](https://github.com/City-of-Helsinki/parking-permits-ui/commit/8897c21c42a682ca493350866d9aeea2b02606bf))
* Wait for price preview confirmation to finish ([d4c1ab2](https://github.com/City-of-Helsinki/parking-permits-ui/commit/d4c1ab24664220c4850ad6444673fa9f8f85fb8b))


### Dependencies

* Bump cross-spawn from 7.0.6 to 7.1.2 ([0634064](https://github.com/City-of-Helsinki/parking-permits-ui/commit/0634064203608756b092ffa750106b947df01229))
* Bump i18next from 23.12.2 to 26.3.4 ([525b6c2](https://github.com/City-of-Helsinki/parking-permits-ui/commit/525b6c24af6253cbd654d80fd609a06e7c07167a))
* Bump react-leaflet to v5 Refs: PV-1001 ([bc13218](https://github.com/City-of-Helsinki/parking-permits-ui/commit/bc13218f7fae22af146893357a6855f9ecaee603))
* Bump vite from 8.3.5 to 8.3.7 ([6ced527](https://github.com/City-of-Helsinki/parking-permits-ui/commit/6ced527ba4788642df4ce0806b4cf259984fa7eb))
* Eslint to v9 ([2db99ed](https://github.com/City-of-Helsinki/parking-permits-ui/commit/2db99ed9d68d711cdb920f8095be6e507e4b7fbe))
* Hds-react to v6 Refs: PV-1003 ([2490b98](https://github.com/City-of-Helsinki/parking-permits-ui/commit/2490b98e261a85a11ceb6ee5fa282da64e1a911d))
* Hds-react v4 Refs: PV-1003 ([1481262](https://github.com/City-of-Helsinki/parking-permits-ui/commit/1481262c1bdb7e678d814e58cdfd4c5732f1b8d3))
* Hds-react v5 Refs: PV-1003 ([b2fe90c](https://github.com/City-of-Helsinki/parking-permits-ui/commit/b2fe90c51c4f5596d3d7f1e91840fd3bb4fb87bb))
* Migrate Jest to Vitest Refs: PV-999 ([8aa5247](https://github.com/City-of-Helsinki/parking-permits-ui/commit/8aa5247fa6a0ae1af673ef44982d25a4363343b9))
* Migrate React Router to v7.18.2 ([3d50612](https://github.com/City-of-Helsinki/parking-permits-ui/commit/3d5061232e188ce19d4e1d506297070fb4123345))
* Patch vulnerable packages ([f45280f](https://github.com/City-of-Helsinki/parking-permits-ui/commit/f45280f39c0ed22f0ac0d24d66087ced23c92ff5))
* Patch vulnerable packages 10.2.6 ([b377600](https://github.com/City-of-Helsinki/parking-permits-ui/commit/b37760031b7ed41d0e91d46a55fe029a3c867935))
* React react-dom v19 Refs: PV-1001 ([318a567](https://github.com/City-of-Helsinki/parking-permits-ui/commit/318a567f7d55a2dc9380556cb20cda05fb6876f5))
* Remove eslint-plugin-import-x patch ([8e14aa6](https://github.com/City-of-Helsinki/parking-permits-ui/commit/8e14aa6bb43ff2fb4b596129ac35c6e136a13070))
* Replace rsbuild with Vite Refs: PV-999 ([93f5709](https://github.com/City-of-Helsinki/parking-permits-ui/commit/93f5709663e12127c551a7778671cc9fcf9f60bb))
* Vite eslint plugin Refs: PV-999 ([417983f](https://github.com/City-of-Helsinki/parking-permits-ui/commit/417983f3bebb6c657afcce2d80b5e21d7f213146))

## [1.6.2](https://github.com/City-of-Helsinki/parking-permits-ui/compare/parking-permits-ui-v1.6.1...parking-permits-ui-v1.6.2) (2026-09-24)

### Bug Fixes

- Change en & sv translations ([18f750d](https://github.com/City-of-Helsinki/parking-permits-ui/commit/18f750db61aab80011e011b53fc17a8b17eec2a6))
- Fix linter errors ([6fb64b3](https://github.com/City-of-Helsinki/parking-permits-ui/commit/6fb64b329c9bee74072c167bf42d0af7e8f1835a))
- Fix rsbuild assetPrefix-handling ([5dca860](https://github.com/City-of-Helsinki/parking-permits-ui/commit/5dca86048e9e70b32d9af955b4826f6c6e5444c9))
- Remove unused type ([fdbe41b](https://github.com/City-of-Helsinki/parking-permits-ui/commit/fdbe41b44c916868f1590bab8a724a8aaa4d5d5f))
- Update footer links ([079d38d](https://github.com/City-of-Helsinki/parking-permits-ui/commit/079d38dad63f6ba19a2fef4093c1205081c857e2))
- Update privacy statement text in clientUI ([7ae150d](https://github.com/City-of-Helsinki/parking-permits-ui/commit/7ae150db147fafd067d3f2dddf051dd8dff39e2f))

### Dependencies

- Drop typescript to ~5.5.4 ([023c341](https://github.com/City-of-Helsinki/parking-permits-ui/commit/023c341d07a600b0f1537fd537ec76cfbd74447c))
- Pin browserslist to patched version ([616ed49](https://github.com/City-of-Helsinki/parking-permits-ui/commit/616ed49b51cb4f308d551767276d7c3b6cbd599d))
- Pin js-yaml to patched version ([e1eeb79](https://github.com/City-of-Helsinki/parking-permits-ui/commit/e1eeb79935a84e7c5e4d3bb38934f08af29c33c4))
- Pin nanoid to patched version ([edef38c](https://github.com/City-of-Helsinki/parking-permits-ui/commit/edef38ca4cc9cd4eadda40cd3265c6e1482a1f16))
- Pin patched transitive deps ([5f253bd](https://github.com/City-of-Helsinki/parking-permits-ui/commit/5f253bd30b00c8357838d74bf86db5fe9eb61e4b))
- Remove dead dependencies ([f6cf960](https://github.com/City-of-Helsinki/parking-permits-ui/commit/f6cf96031ca72c4c0c6d835fa386d8a1fb3cad84))
- Update @sentry/react to '^8.x' ([c72f3c4](https://github.com/City-of-Helsinki/parking-permits-ui/commit/c72f3c41a38d20a189d57f1c065436a05cdae066))
- Update hds-react and cookie-resolution ([41c1efb](https://github.com/City-of-Helsinki/parking-permits-ui/commit/41c1efb2de1bcfd092f051b95c3fb35869ac6f8f))
- Update oidc-client-ts CDN version ([190cf49](https://github.com/City-of-Helsinki/parking-permits-ui/commit/190cf49c3d1ab6a9239ece2c6cce901b36979877))
- Update TypeScript and ESLint ([ef1e379](https://github.com/City-of-Helsinki/parking-permits-ui/commit/ef1e3796e8fff4260f869381c82e034c35c84c83))

## [1.6.1](https://github.com/City-of-Helsinki/parking-permits-ui/compare/parking-permits-ui-v1.6.0...parking-permits-ui-v1.6.1) (2026-07-21)

### Bug Fixes

- Improve Apollo error handling ([cc6f764](https://github.com/City-of-Helsinki/parking-permits-ui/commit/cc6f764640a668795c0c0a503af6bd70aab43a3e))

## [1.6.0](https://github.com/City-of-Helsinki/parking-permits-ui/compare/parking-permits-ui-v1.5.0...parking-permits-ui-v1.6.0) (2026-04-01)

### Features

- Make map tile URL configurable via environment variable ([e4c2145](https://github.com/City-of-Helsinki/parking-permits-ui/commit/e4c2145d371b30afb0f1a6a44bdbdef77fd91a70))

## [1.5.0](https://github.com/City-of-Helsinki/parking-permits-ui/compare/parking-permits-ui-v1.4.6...parking-permits-ui-v1.5.0) (2025-11-27)

### Features

- Add missing translations ([86d0184](https://github.com/City-of-Helsinki/parking-permits-ui/commit/86d0184adc44a7962d9809d700fb8986b336a889))
- Add refund instruction-notification ([e82b22b](https://github.com/City-of-Helsinki/parking-permits-ui/commit/e82b22bf8f4b94ef3dd02df19d993c10a7e150cb))
- Adjust 'change address'-button text ([ab0c272](https://github.com/City-of-Helsinki/parking-permits-ui/commit/ab0c272cd30dd2dff3da9a6540b146e2cb3475e7))
- Adjust 'change address'-notification ([39c172b](https://github.com/City-of-Helsinki/parking-permits-ui/commit/39c172b8ea187418d91cd90c0bbcd86e39eac919))
- Adjust 'no valid addresses'-message ([836b3d5](https://github.com/City-of-Helsinki/parking-permits-ui/commit/836b3d58ca7ae2b8c671a11db421f7e803e94700))
- Adjust change address-button ([537210b](https://github.com/City-of-Helsinki/parking-permits-ui/commit/537210b18d1916e8422c11329de80dd56810b712))
- Adjust selectable addresses ([7064540](https://github.com/City-of-Helsinki/parking-permits-ui/commit/7064540bffe687f466f4b163d809bb98f61d7394))
- Display error on falsy selectedAddress ([8a36141](https://github.com/City-of-Helsinki/parking-permits-ui/commit/8a361412b9078636f165ef2173db97ab79fe39a8))
- Implement permitsHaveOutdatedAddresses ([1f3e0e0](https://github.com/City-of-Helsinki/parking-permits-ui/commit/1f3e0e0226e2c328b73bc7b1d964d409ff8da297))
- Notification for permit without addresses ([01fcb2c](https://github.com/City-of-Helsinki/parking-permits-ui/commit/01fcb2c1da850bdbeb376c83ed2349285c4d2d4c))
- Notification for unstarted permits ([c64d1a6](https://github.com/City-of-Helsinki/parking-permits-ui/commit/c64d1a67596a109ab61babf2914e5ed86c080a06))

### Bug Fixes

- Add .vscode-folder to .gitignore ([2171527](https://github.com/City-of-Helsinki/parking-permits-ui/commit/2171527e26a68f68d87589fcde7f7dd72e0266b7))
- Add missing back-button ([2e4a1f2](https://github.com/City-of-Helsinki/parking-permits-ui/commit/2e4a1f2a241f0c689ec2f8b5db5a98d6ae10c96f))
- Add missing permit load status check ([ec8fea7](https://github.com/City-of-Helsinki/parking-permits-ui/commit/ec8fea7002fdf3358389800a7ef01f194bd8edf6))
- Add missing swedish translations ([93b2b6d](https://github.com/City-of-Helsinki/parking-permits-ui/commit/93b2b6d361cf9dff4343404f02531c92fee2a75f))
- Address change with temp vehicle ([38060d5](https://github.com/City-of-Helsinki/parking-permits-ui/commit/38060d5f7d2168c14ba2ad63013935190fd039b8))
- Address label primarity in ChangeAddress ([d681608](https://github.com/City-of-Helsinki/parking-permits-ui/commit/d6816089b1470d2eaeeabd6bf3d24f01ce03438d))
- AddressSelector address zones ([d3ce85d](https://github.com/City-of-Helsinki/parking-permits-ui/commit/d3ce85dd592ce827a42d71c01a4d51e07b84ccff))
- ChangeAddress-component address zones ([8485345](https://github.com/City-of-Helsinki/parking-permits-ui/commit/84853453b3e032d6ca8428692e3e980e8ef4c97b))
- Disappearing refund-notification ([b27f8ce](https://github.com/City-of-Helsinki/parking-permits-ui/commit/b27f8ce94665f931ed13587c39fd5b8bc963dab2))
- Display error when sending an order fails ([81d2ded](https://github.com/City-of-Helsinki/parking-permits-ui/commit/81d2ded6bee61eee798da156069174a9645f4595))
- Do not stop at landing page with valid permit ([398e3ed](https://github.com/City-of-Helsinki/parking-permits-ui/commit/398e3ed4913d32eed2bd54e49ef967620339eea4))
- Erroneous use of nullish coalescing ([87cecb4](https://github.com/City-of-Helsinki/parking-permits-ui/commit/87cecb4bbf70cbe73f59cd5987f728d52da43d4a))
- Erroneus notification after changing address ([4c88855](https://github.com/City-of-Helsinki/parking-permits-ui/commit/4c88855d8bf18e8895e85c28c96169bf3bcddee9))
- Hide permit address type label ([207ac47](https://github.com/City-of-Helsinki/parking-permits-ui/commit/207ac478204343dbcc39b4d34a3bf7ab3f82d884))
- Landing page 'no valid addresses'-message ([ce16e03](https://github.com/City-of-Helsinki/parking-permits-ui/commit/ce16e0319a9e67d3bd302f578af8fcf3a2955add))
- Prevent address change without addresses ([b6d6f11](https://github.com/City-of-Helsinki/parking-permits-ui/commit/b6d6f11d2ca55c90be084df2bdd5085535375ba4))
- Refund-notification text when ending permits ([a850a28](https://github.com/City-of-Helsinki/parking-permits-ui/commit/a850a284773f5ce16d124eedba2a9f01e94f45da))
- Text changes ([a2977fe](https://github.com/City-of-Helsinki/parking-permits-ui/commit/a2977fe96e3b3797df7b5445acef70335267be4e))
- Typo in comment ([9ca5a83](https://github.com/City-of-Helsinki/parking-permits-ui/commit/9ca5a83f1e4e99e5db9a42b51c19fe8377cc74f5))
- Typo in translation text ([56499cf](https://github.com/City-of-Helsinki/parking-permits-ui/commit/56499cff7fabb6e454987a7743ee70bfffb38fbb))
- Use nullish coalescing over logical or ([e0dc224](https://github.com/City-of-Helsinki/parking-permits-ui/commit/e0dc224f9e6bd82723d20c55f301b43354200e7b))
- ValidPermits-component address zones ([05fc5fd](https://github.com/City-of-Helsinki/parking-permits-ui/commit/05fc5fd7f8f9cd3578489b347cb5ed6388e77811))

## [Unreleased]

## [1.4.6] - 2025-10-16

### Changed

- Adjust notification text for addresses outside the Helsinki residential parking permit area ([7ad726c](https://github.com/City-of-Helsinki/parking-permits-ui/commit/7ad726cdb6aa390651c4fbc5ef921f87a0fec6db))

## [1.4.5] - 2025-09-25

### Fixed

- Display an error instead of allowing duplicate permit ([7780db5](https://github.com/City-of-Helsinki/parking-permits-ui/commit/7780db5de303f8e3393aae49d5a13a80024fcbd1))
- Redirect to front page when changing vehicle if the price does not change ([7736e52](https://github.com/City-of-Helsinki/parking-permits-ui/commit/7736e520315827c7582a5a80062993299c2ec1d0))
- Display a loading indicator when updating permit vehicle ([1e1c132](https://github.com/City-of-Helsinki/parking-permits-ui/commit/1e1c132047ee855486c9801d98e4a2a9dd7fce38))
- Re-fetch permits from the backend only after a successful vehicle update ([6f2416b](https://github.com/City-of-Helsinki/parking-permits-ui/commit/6f2416b69583fa768ac2515ff01d8d43130ccf0d))

### Changed

- Prevent progress to next step in the vehicle change UI-flow on error ([c7c14f1](https://github.com/City-of-Helsinki/parking-permits-ui/commit/c7c14f1e926373344644333edf69e67c0a738670))

## [1.4.4] - 2025-05-15

### Changed

- Update temporary vehicle title text ([38ca8f6](https://github.com/City-of-Helsinki/parking-permits-ui/commit/38ca8f609ff585bcb7570664fdc12af6b66b81cc))

### Fixed

- Limit temp vehicle max dates to permit maxes ([1ad0caf](https://github.com/City-of-Helsinki/parking-permits-ui/commit/1ad0caf8decfb93c5e31ecef69dfff2f8f99eaa7))

## [1.4.3] - 2025-04-28

### Changed

- Update permit end dialog fi/sv/en-messages ([5609b1b](https://github.com/City-of-Helsinki/parking-permits-ui/commit/5609b1b5d96141f047c2b545e67b2ea6297be37d))
- Update date format ([6322e67](https://github.com/City-of-Helsinki/parking-permits-ui/commit/6322e6788862e0c1154cf89a0818f5d15ff84ba1))

## [1.4.2] - 2024-12-20

### Changed

- Add user parameter to Talpa order creation request ([a1c48a9](https://github.com/City-of-Helsinki/parking-permits-ui/commit/a1c48a92ebcb72af2c6e04f4ca46a6f1110cc669))

## [1.4.1] - 2024-12-19

### Fixed

- Disable month selection until start time is selected ([c3cd509](https://github.com/City-of-Helsinki/parking-permits-ui/commit/c3cd50947d3a411f2b42de0e3379221d8a71aad7))

## [1.4.0] - 2024-12-09

### Added

- Add support for webshop permit preliminary status ([2efc9c4](https://github.com/City-of-Helsinki/parking-permits-ui/commit/2efc9c4303230eefffd8958320593c3839d3688c))

### Changed

- Update HDS to 3.11 ([bda8008](https://github.com/City-of-Helsinki/parking-permits-ui/commit/bda8008c4c63269d38241ae3a96b94783e16a182))
- (apollo-client) ApolloClient as a Login module ([9dbc315](https://github.com/City-of-Helsinki/parking-permits-ui/commit/9dbc31548efaa496670dd9d5db22d37fb8b70265))
- (apollo-client) Add the module to LoginContext ([9ee7b2a](https://github.com/City-of-Helsinki/parking-permits-ui/commit/9ee7b2aec4375d3178fa28fb74963e0a8d42fcb6))
- (apollo-client) Replace usages of the old ApolloClient ([9571e10](https://github.com/City-of-Helsinki/parking-permits-ui/commit/9571e10b76e748d49fdc667a81026a6a05bd7e4c))
- Add missing translations ([725a0df](https://github.com/City-of-Helsinki/parking-permits-ui/commit/725a0dfda510e96d92cf1a7d38b5c33d6de7523a))

## [1.3.0] - 2024-11-25

### Added

- Add missing swedish translations ([ad4ecde](https://github.com/City-of-Helsinki/parking-permits-ui/commit/ad4ecdefced0bd839b9b37b1245975099624239c))

### Changed

- Switch order of radio buttons ([f5d7c5e](https://github.com/City-of-Helsinki/parking-permits-ui/commit/f5d7c5ed319cfaf994fa67ec19c08fd8df6184ed))
- Switch to use Keycloak ([8370d97](https://github.com/City-of-Helsinki/parking-permits-ui/commit/8370d97d9f820d64052b2afe3a1bfcee4150ee2b))

### Fixed

- Fix silent renew so token renewing is handled without issues ([3e937c1](https://github.com/City-of-Helsinki/parking-permits-ui/commit/3e937c15a5a1e7469c0bf3455b642fb7c8fd050b))

## [1.2.0] - 2024-11-14

### Added

- Add customer first name to main titles ([e25ee5c](https://github.com/City-of-Helsinki/parking-permits-ui/commit/e25ee5c2a52941d63cd6292d739f2ee3aa2e8ca3))

### Changed

- Convert to use HDS login component ([853aa10](https://github.com/City-of-Helsinki/parking-permits-ui/commit/853aa10980f72d44c8502e7a2cf429814270a456))
- Update change address functionality ([ab5716f](https://github.com/City-of-Helsinki/parking-permits-ui/commit/ab5716f502cdc519d109ad8aed9725073069bae8))

### Removed

- Remove unused typings ([c31f1b1](https://github.com/City-of-Helsinki/parking-permits-ui/commit/c31f1b1b8be35552f6e4311c9c7038fdb63a9f40))

## [1.1.0] - 2024-08-30

### Added

- Add changelog to project ([e60e16f](https://github.com/City-of-Helsinki/parking-permits-ui/commit/e60e16fd4403ff80a45c1657dd9aee6c4aee2a57))
- Add accessibility report to footer ([7a78c6e](https://github.com/City-of-Helsinki/parking-permits-ui/commit/7a78c6e87af778966f814f4d17e64d996c206210))

### Changed

- Update Azure CI-settings ([15c5fb0](https://github.com/City-of-Helsinki/parking-permits-ui/commit/15c5fb013dc49043b6200e842e5e5bfc6789b44e))
- Update hds-react ([67d8972](https://github.com/City-of-Helsinki/parking-permits-ui/commit/67d897245cdbf0718d394699c1c579d8616b62d4))
- Update react to version 18 ([f5001fd](https://github.com/City-of-Helsinki/parking-permits-ui/commit/f5001fdb6c7ffe8c2e6199737c9662dcfc934b57))
- Update packages ([092cdac](https://github.com/City-of-Helsinki/parking-permits-ui/commit/092cdacf3617da320b7d91b9c9ed2b23c6bff6dd))
- Use AWS ECR Docker image repository ([904104d](https://github.com/City-of-Helsinki/parking-permits-ui/commit/904104d712c1d6f849551521069e1c2a72b022f4))
- Update VAT-texts ([0af17e0](https://github.com/City-of-Helsinki/parking-permits-ui/commit/0af17e01887ed698b6b5a2b4bcca438266e57ccb))

### Fixed

- Hide payment info edit option for fixed permits ([0ccad3e](https://github.com/City-of-Helsinki/parking-permits-ui/commit/0ccad3e07ed14156eb0f1e68ef9a496073ce75dd))
- Show correct product end and start dates when price changes ([dcb8161](https://github.com/City-of-Helsinki/parking-permits-ui/commit/dcb8161466a5dca576c0f3c8b5fead9091958dff))

### Removed

- Remove obsolete Docker Compose version ([8282c6c](https://github.com/City-of-Helsinki/parking-permits-ui/commit/8282c6c3e2a3ae4b57e38b25c7f2dd764c90b05d))

## [1.0.0] - 2024-05-22

- Bootstart react app by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/1
- Docker support by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/2
- Basic page layout setup with Map by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/3
- Oidc client implementation by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/4
- Azure pipeline github commit triggers for ui main branch by @AnttiKoistinen431a in https://github.com/City-of-Helsinki/parking-permits-ui/pull/23
- Remove updating or orderId by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/73
- Update vehicle interface by @mingfeng in https://github.com/City-of-Helsinki/parking-permits-ui/pull/74
- Talpa status change through notification endpoint on the backend by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/72
- Ending valid parking permit by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/75
- Sort the permit with primary first by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/76
- Move talpa order creation to backend by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/77
- Fix text translations by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/78
- Multiple price support by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/79
- Finnish IBAN numbers validation by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/80
- Feature/prevent under age person by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/81
- Update components to handle the error by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/82
- Update scopes and client_id by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/83
- Merge develop to main by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/84
- Implement the editing customer address process by @mingfeng in https://github.com/City-of-Helsinki/parking-permits-ui/pull/85
- Change address extra payment case by @mingfeng in https://github.com/City-of-Helsinki/parking-permits-ui/pull/86
- Traficom integration frontend by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/88
- Address change fix by @mingfeng in https://github.com/City-of-Helsinki/parking-permits-ui/pull/92
- Feat/Traficom check by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/93
- Upgrade packages by @mingfeng in https://github.com/City-of-Helsinki/parking-permits-ui/pull/94
- Merge develop to main by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/96
- Fix invalid imports and properties by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/97
- Fix failing build by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/98
- Use current language as Accept-Langage and Content-Language in request headers by @mingfeng in https://github.com/City-of-Helsinki/parking-permits-ui/pull/100
- Update azure-pipelines-develop.yml by @lorand-ibm in https://github.com/City-of-Helsinki/parking-permits-ui/pull/101
- Update azure-pipelines-release.yml by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/104
- Vehicle changed by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/103
- Vehicle changed with refund and talpa order by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/106
- Fix order id changes by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/107
- Feat/vehicle changed by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/108
- Fix vehicle change price changes by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/109
- Allow customer saving language and load saved language as the default by @mingfeng in https://github.com/City-of-Helsinki/parking-permits-ui/pull/110
- User address changed by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/111
- Use talpa orderId to match the correct related permits with order by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/112
- Send addressId to resolvers when create/update permits by @mingfeng in https://github.com/City-of-Helsinki/parking-permits-ui/pull/114
- Fix address change issue by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/115
- Show proper error on mutation of permit and during the landing page. by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/116
- Add functionality for showing receipt URL by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/117
- Update href of static links at footer by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/119
- Open url to new tab by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/120
- Temporary vehicle support by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/121
- Email templating for temporary vehicles by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/122
- PV-257: Add CookieHub widget (cookie consent) by @danipran in https://github.com/City-of-Helsinki/parking-permits-ui/pull/123
- Revert "PV-257: Add CookieHub widget (cookie consent)" by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/124
- User hds cookie consent component by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/125
- Add pull request template by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/126
- Fix temporary vehicle change issue and handle multiple context with address by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/127
- Add Sentry-integration by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/128
- Bug fixing related to different scenario address by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/135
- Use env template for environment variables by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/136
- Bump terser from 4.8.0 to 4.8.1 by @dependabot in https://github.com/City-of-Helsinki/parking-permits-ui/pull/118
- Bump axios from 0.21.1 to 0.21.2 by @dependabot in https://github.com/City-of-Helsinki/parking-permits-ui/pull/137
- Remove package-lock.json since yarn is used by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/138
- Bug fixes by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/139
- [Snyk] Upgrade axios from 0.21.4 to 0.27.2 by @snyk-bot in https://github.com/City-of-Helsinki/parking-permits-ui/pull/140
- [Snyk] Upgrade eslint-plugin-sonarjs from 0.9.1 to 0.15.0 by @snyk-bot in https://github.com/City-of-Helsinki/parking-permits-ui/pull/141
- UI update for not letting user pay twice for already paid order by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/143
- Filter out null and undefined addresses by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/146
- Add low-emission consent to change vehicle page by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/147
- Add vehicle low-emission consent to vehicle change view by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/151
- Fix permit start and end times by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/152
- PowerType is not required in the webshop side by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/154
- Sort the order of permits with primary first by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/155
- Fix the incorrect refund calculations while ending the permit by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/156
- Remove unnecessary order confirmation dialog by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/157
- Fix ending open ended permit by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/158
- Fix/refund for open ended if not started by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/159
- Update permit end localizations by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/161
- Price change preview for vehicle change with no price difference by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/162
- Disable edit buttons if temporary vehicle is active by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/163
- Fix Refund button label translations by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/164
- Do not allow address change if permit is open ended or not yet started by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/165
- Remove unused Navigation bar links by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/166
- Do not show refund view if open ended permit started by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/167
- Show payment in progress warning message by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/168
- Update permit payment in progress messages by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/169
- Update all prices to have two decimals by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/172
- Prevent permit vehicle change with future start by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/171
- Fix: Closing of permit should ask for iban if there is price by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/174
- Webshop: Better layouts for special login cases by @amanpdyadav in https://github.com/City-of-Helsinki/parking-permits-ui/pull/175
- PV-519: Add end time for open-ended permits by @danipran in https://github.com/City-of-Helsinki/parking-permits-ui/pull/178
- Fix: Calculate refund months correctly by @danipran in https://github.com/City-of-Helsinki/parking-permits-ui/pull/179
- Fix: Add a check for invalid permit times to fix huge refund sums by @danipran in https://github.com/City-of-Helsinki/parking-permits-ui/pull/180
- Add apartment support for addresses by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/185
- Show meaningful error messages by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/186
- Webshop: Add checkout-link to frontpage by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/187
- Update vehicle emission related translations by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/188
- Remove discount calculations from permit forms by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/189
- Use permit start and end dates in period prices by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/191
- Use permit start and end dates in vehicle details card by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/192
- Add times for temp vehicle permit by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/193
- Duration selector: refactor translation calls by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/194
- Payment success page: only show receipt link if available by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/195
- Skip dialog when deleting permit by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/197
- Use session storage as OIDC-storage by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/199
- Add Traficom copyright-markings to Webshop vehicle fields by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/198
- Hide add secondary vehicle button for open ended permit by @mhieta in https://github.com/City-of-Helsinki/parking-permits-ui/pull/201
- Pv 678 use permit dates by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/202
- Pv 689 change vehicle summary fixes by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/203
- Calculate unit price per vehicle based on product unit price and low by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/204
- Show positive values in IBAN refund form by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/205
- Calculate discount price in changing vehicles based on new discount and by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/206
- Fix routing to show price preview for open ended permits by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/207
- Add check for editing vehicle or address of permit by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/208
- Show traficom restrictions by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/210
- Add canBeRefunded check when issuing refunds on change vehicle or ending by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/211
- Check refund amount when ending permit or changing vehicle by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/212
- Updated translations and messaging for Traficom restrictions etc by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/213
- Add updated Swedish and English translations by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/214
- Updated low emission link by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/217
- Remove copyright messages from vehicle error notifications by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/219
- Add VAT and net price calculations by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/222
- Add extra state to handle two sets of radio buttons by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/223
- Only show Traficom copyright notice if the vehicle has been updated from by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/224
- Pv 779 extend fixed permits by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/226
- Handles new maxExtensionMonthCount permit setting by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/227
- Set minimum start/end dates for temp vehicles to current date/time. by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/228
- Add credit card update link to permit page by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/229
- Add credit card update link to permit page by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/230
- Add registration help text by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/231
- Handle refund calculation taking into account end of period by @danjacob-anders in https://github.com/City-of-Helsinki/parking-permits-ui/pull/232
- Change search vehicle button finnish translation by @tonipel in https://github.com/City-of-Helsinki/parking-permits-ui/pull/233
- Change address has changed -notification texts by @tonipel in https://github.com/City-of-Helsinki/parking-permits-ui/pull/234
- Add text when purchasing permits by @tonipel in https://github.com/City-of-Helsinki/parking-permits-ui/pull/235

## New Contributors

- @lorand-ibm made their first contribution in https://github.com/City-of-Helsinki/parking-permits-ui/pull/101
- @danipran made their first contribution in https://github.com/City-of-Helsinki/parking-permits-ui/pull/123
- @dependabot made their first contribution in https://github.com/City-of-Helsinki/parking-permits-ui/pull/118
- @snyk-bot made their first contribution in https://github.com/City-of-Helsinki/parking-permits-ui/pull/140
- @danjacob-anders made their first contribution in https://github.com/City-of-Helsinki/parking-permits-ui/pull/186
- @Nukasev made their first contribution in https://github.com/City-of-Helsinki/parking-permits-ui/pull/264

**Full Changelog**: https://github.com/City-of-Helsinki/parking-permits-ui/commits/release-1.0.0
