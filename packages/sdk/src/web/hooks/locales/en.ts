/** English (default) strings for DaimoModal UI. */
export const en = {
  // ConfirmationPage
  confirmYourPayment: "Confirm Your Payment",
  reopenPayment: "Reopen payment",
  waitingForYourPayment: "Waiting for Your Payment",
  paymentReceived: "Payment Received",
  processingYourPayment: "Processing Your Payment...",
  paymentCompleted: "Payment Completed",
  paymentFailed: "Payment Failed",
  refundingYourPayment: "Refunding Your Payment",
  paymentRefunded: "Payment Bounced",
  returnToApp: "Return to App",
  onChain: "on",

  // ExpiredPage
  expired: "Expired",
  paymentSessionExpired: "This payment session has expired",

  // withdrawal flow
  withdrawalAction: "Withdraw",
  withdrawalDestinationQuestion: "Where do you want to withdraw?",
  withdrawalIdentifierPlaceholder: "EVM address, ENS, or Solana address",
  withdrawalResolving: "Resolving…",
  withdrawalAddDestination: "Add a new destination",
  withdrawalSavedDestinations: "Saved",
  withdrawalRemoveDestinationConfirm: "Remove this destination?",
  withdrawalCancel: "Cancel",
  withdrawalRemove: "Remove",
  withdrawalUnsupported: "Unsupported",
  withdrawalRemoveDestinationLabel: (identifier: string) =>
    `Remove ${identifier}`,
  withdrawalChooseStablecoin: "Choose stablecoin",
  withdrawalChooseNetwork: "Choose network",
  withdrawalReview: "Review withdrawal",
  withdrawalRecipient: "Recipient",
  withdrawalResolvedAddress: "Resolved address",
  withdrawalStablecoin: "Stablecoin",
  withdrawalNetwork: "Network",
  withdrawalSaveRoute: "Save this route for next time",
  withdrawalCreating: "Creating withdrawal…",
  withdrawalNotSubmitted: "Withdrawal not submitted",
  withdrawalConfirm: "Confirm your withdrawal",
  withdrawalConfirmInWallet: "Confirm in your wallet",
  withdrawalWaitingForTransfer: "Waiting for your transfer",
  withdrawalInProgress: "Withdrawal in progress",
  withdrawalCompleted: "Withdrawal completed",
  withdrawalRefunded: "Withdrawal refunded",
  withdrawalCancelled: "Withdrawal cancelled",
  withdrawalRetry: "Try withdrawal again",
  withdrawalExpired: "Withdrawal expired",
  withdrawalSessionExpired: "This withdrawal session expired.",
  withdrawalCompleteTransferInWallet:
    "Complete the transfer in your wallet to continue.",
  withdrawalFundsBeingDelivered: "Funds were received and are being delivered.",
  withdrawalReachedDestination:
    "The stablecoins reached the selected destination.",
  withdrawalDeliveryFailedRefunded:
    "The transfer could not be delivered and was refunded.",
  withdrawalNoTransferBeforeExpiry:
    "No transfer was detected before this session expired.",
  withdrawalAutoUpdate:
    "Your withdrawal will update automatically when funds arrive.",
  withdrawalSolanaUnavailable: "USDC withdrawals on Solana are unavailable.",
  withdrawalSavedRouteUnsupported: "This saved route is no longer supported.",
  withdrawalInvalidIdentifier:
    "Enter a valid EVM address, Solana address, or ENS name.",
  withdrawalInvalidEns: "Enter a valid ENS name.",
  withdrawalSolanaNetworkRequired:
    "Solana recipients require the Solana network.",
  withdrawalEvmNetworkRequired:
    "EVM and ENS recipients require an EVM network.",
  withdrawalInitializationFailed: "Failed to initialize withdrawal.",
  withdrawalHelp: "Withdrawal help",
  withdrawalExpiredHelp: "Expired withdrawal",

  // DeeplinkPage
  continueIn: "Continue in",
  toCompleteYourPayment: "to complete your payment",
  openIn: "Open in",
  mobileWallets: "Mobile Wallets",
  scanWithPhone: "Scan with your phone to open wallet",

  // ExchangePage
  continueTo: "Continue to",
  toCompleteYourDeposit: "to complete your deposit",
  open: "Open",
  cashAppPayAmount: (amount: string) => `Pay ${amount} with Cash App`,
  cashAppPasteInvoice: "Open Bitcoin in Cash App, tap Send, and paste the invoice.",
  cashAppScanInvoice: "Scan this QR code inside Cash App.",
  copyLightningInvoice: "Copy Lightning invoice",
  refreshInvoice: "Refresh",

  // SelectAmountPage
  selectAmount: "Select Amount",
  fee: "Fee",
  youReceive: "You receive",
  loading: "Loading",
  continue: "Continue",

  // SelectTokenPage
  selectToken: "Select Token",
  noTokensFound: "No tokens found",
  minimum: "Minimum",
  maximum: "Maximum",

  // WaitingDepositAddressPage
  deposit: "Deposit",
  depositOn: "Deposit on",
  generateNewAddress: "Generate New Address",
  showQR: "Show QR",
  hideQR: "Hide QR",
  oneTimeAddress: "One-Time Address",
  amount: "Amount",
  expiresIn: "Expires in:",
  minutes: (min: number) => `${min} min`,

  // WalletAmountPage
  enterAmount: "Enter Amount",
  max: "Max",
  balance: "Balance:",

  // ErrorPage
  error: "Error",
  reload: "Reload",
  unknownError: "unknown error",

  // shared
  contactSupport: "Contact Support",
  tellUsHowWeCanHelp: "Tell us how we can help",
  showReceipt: "Show Receipt",
  poweredByDaimo: "Powered by Daimo",

  // containers
  close: "Close",
  changeCountry: "Change country",
  accountMenu: "Daimo Account menu",
  accountLabel: "Logged in as",
  accountLogout: "Log out",
  accountLogoutFailed: "Could not log out. Try again.",

  // flows
  flowError: "Error:",
  back: "Back",
  tryAgain: "Try again",

  // hooks/useSessionNav
  tronUnavailable: "Tron unavailable. Try again later.",

  // formatUserError
  networkErrorOffline: "Network error. Offline?",
  somethingWentWrong: "Something went wrong",
  applePayRegionUnsupported:
    "Apple Pay deposits are not supported in your region.",
  applePayUsPhoneRequired: "Apple Pay deposits require a US phone number.",
  applePayUnavailable: "Apple Pay unavailable",

  // embed page
  missingSessionParam: "missing session parameter",
  failedToLoadSession: "failed to load session",

  // account flow
  accountEmail: "Email",
  accountEmailDesc: "Enter your email to continue.",
  accountEmailMethodDesc: (method: string) =>
    `Enter your email to continue with ${method}.`,
  accountEmailPlaceholder: "email@example.com",
  accountOtp: "Enter verification code",
  accountOtpSent: "We sent a code via Daimo to",
  accountOtpSentViaDaimo: (destination: string) =>
    `We sent a verification code via Daimo to ${destination}.`,
  accountCreatingWallet: "Preparing your account",
  accountWalletConsent: "By verifying, you agree to the",
  accountEnrollment: "Account setup",
  accountEnrollmentRetry: "Resubmit documents",
  accountEnrollmentPending: "Reviewing your information",
  accountEnrollmentPendingDesc:
    "Thanks for submitting your information. We'll be in touch if we need anything else.",
  accountProviderPending: "Finalizing account",
  accountProviderPendingDesc: "This may take a moment",
  accountLegalNameTitle: "Your legal name",
  accountLegalNameDesc:
    "Enter your name exactly as it appears on your bank account or ID.",
  accountLegalNameFirst: "First name",
  accountLegalNameLast: "Last name",
  accountEnrollmentRejected: "Verification could not be completed",
  accountSuspended: "Account suspended",
  accountEnrollmentError: "Account setup failed",
  accountEmailChangeMessage: (email: string) => ({
    beforeEmail: "We can't use ",
    email,
    afterEmail: "",
    reason: "It is linked to another company on PayTrie",
  }),
  accountEmailChangeCta: "Use another email",
  accountRegionUnavailableTitle: "Region unavailable",
  accountRegionUnavailableHeading: "You are not eligible for this region",
  accountRegionUnavailableDescription: "This account cannot use this region.",
  accountRegionUnavailableCta: "Go back",
  accountPayment: "Enter amount",
  accountResendCode: "Resend code",
  accountVerify: "Verify",
  accountPhone: "Verify your phone",
  accountPhoneDesc:
    "We'll text you a 6-digit code. Use a US mobile number—VoIP numbers aren't supported.",
  accountSubmit: "Submit",
  accountFieldRequired: "Required",
  accountPhoneInvalid: "enter a valid phone number",
  accountBooleanYes: "Yes",
  accountBooleanNo: "No",
  accountSelectBank: "Select Bank",
  accountSearchInstitutions: "Search institutions...",
  accountOtherInstitutions: "Other institutions",
  accountBankTransfer: "Bank Transfer",
  accountInteracConfirmTitle: "Review Interac request",
  accountInteracConfirmDesc:
    "Your bank will show a request from PayTrie AB Inc, the Canadian Interac payment partner for this deposit.",
  accountInteracConfirmAmount: "Amount",
  accountInteracConfirmSender: "Sender",
  accountInteracConfirmBank: "Bank",
  accountInteracConfirmProcessingTime: "Processing time",
  accountInteracConfirmOpenInterac: "Open Interac",
  accountInteracWaitingInstructions: (amount: string, processingTime: string) =>
    `Approve the ${amount} request from PayTrie AB Inc in your bank. PayTrie is the Canadian Interac payment partner for this deposit. After approval, the transfer can take ${processingTime} to arrive. This is expected; keep this page open and it will continue automatically.`,
  accountBankDetails: "Transfer Details",
  accountDirections: "Directions",
  accountDirectionsStep: (current: number, total: number) =>
    `Step ${current} of ${total}`,
  accountDirectionsPrevious: "Previous step",
  accountDirectionsNext: "Next step",
  accountDirectionsGoToStep: (step: number) => `Go to step ${step}`,
  accountDirectionsShowInstructions: "Show deposit instructions",
  accountBankDetailsCopied: "Copied",
  accountBankDetailsMemoWarning: "Include this memo in your transfer",
  accountBankDetailsAutoDetect: (amount: string) =>
    `Send exactly ${amount} via bank transfer and return to this page.`,
  accountTosTitle: "Terms of Service",
  accountTosDesc:
    "To continue, please agree to the terms of service and privacy policy.",
  accountTosTerms: "Terms and Conditions",
  accountTosPrivacy: "Privacy Policy",
  accountTosCta: "Continue",
  accountKycIntroTitle: "Verify your identity",
  accountKycIntroDesc:
    "Confirm a few details so you can use this deposit method. Your information stays encrypted and private.",
  accountKycIntroCta: "Continue",
  accountHostedKycDesktopDesc:
    "Complete identity verification in a separate window, then return to this page.",
  accountHostedKycMobileDesc:
    "Complete identity verification outside this modal, then return to this page.",
  accountHostedKycTitle: "Verification",
  accountHostedKycCta: "Open verification",
  accountHostedLivenessTitle: "Liveness check",
  accountHostedLivenessDesc:
    "Take a quick selfie to finish verifying your identity, then return to this page.",
  accountHostedLivenessCta: "Start liveness check",
  accountHostedActionDesktopSuffix:
    "Open it in a separate window and return to this page.",
  accountHostedActionMobileSuffix:
    "Open it outside this modal and return to this page.",
  accountKycTrustEncrypted: "Encrypted",
  accountKycTrustPrivate: "Private",
  accountKycTrustQuick: "2 min",
  accountDepositReceived: "Deposit received",
  accountDepositComplete: "Deposit complete",
  accountViewAccount: "View in Account",

  // account status
  depositDetected: "Deposit Detected",
  depositProcessing: "Deposit Processing",
  depositFinalizing: "Deposit Finalizing",

  // error states
  errorGeneric: "Something went wrong. Please try again.",
  errorDepositFailed: "We couldn't process your deposit. Please try again.",
  errorAccountSetup: "We couldn't set up your account. Please try again.",
  errorSessionInvalid:
    "This session is no longer valid. Close this page and start again.",
  errorConnectionLost:
    "Connection lost. Please check your network and try again.",

  // session page
  connect: "Connect",
  connectWallet: "Connect Wallet",
  noWalletsFound: "No wallets found",
  walletUnavailable: "Wallet unavailable",
  walletDisconnected: "Wallet disconnected",
  switchToChain: (chain: string) => `Please switch to ${chain}`,
  transactionFailed: "Transaction Failed",
  insufficientGas: "Insufficient gas. Contact support below.",
  paymentCancelled: "Payment Cancelled",
  confirmInWallet: "Confirm In Wallet",
  retryPayment: "Retry Payment",
  closeAndReturn: "Close this page and return to app",

  fiatUnavailableTitle: "Temporarily unavailable",
  fiatUnavailableMessage:
    "This payment method is temporarily unavailable. Please choose another payment method or try again later.",
  fiatUnavailableBack: "Choose another payment method",

  // FiatPopupPage / popup surface
  popupCloseThisPage: "You can close this page.",
};
