import type { ValidationErrorKey } from '../utils/validation';

export type Language = 'en' | 'tr';

export interface TranslationDictionary {
  meta: {
    htmlLang: string;
    siteTitle: string;
  };
  common: {
    brandName: string;
    tagline: string;
    comingSoon: string;
    infrastructurePending: string;
    sampleDataBadge: string;
    sampleDataNotice: string;
    prototypeNotice: string;
    learnMore: string;
    backToHome: string;
    close: string;
    cancel: string;
    confirm: string;
    save: string;
    submit: string;
    searchPlaceholder: string;
    filterAll: string;
    loading: string;
    noResults: string;
    noResultsDesc: string;
    errorTitle: string;
    errorDesc: string;
    retry: string;
    currencyUsdt: string;
    networkTrc20: string;
    copied: string;
    copy: string;
    viewDetails: string;
    statusLabels: {
      operational: string;
      active: string;
      pending: string;
      unavailable: string;
      completed: string;
      cancelled: string;
      comingSoon: string;
      sample: string;
      warning: string;
      error: string;
      open: string;
      closed: string;
      suspended: string;
    };
  };
  validation: Record<ValidationErrorKey, string>;
  nav: {
    home: string;
    howItWorks: string;
    packages: string;
    statistics: string;
    faq: string;
    payments: string;
    status: string;
    help: string;
    contact: string;
    login: string;
    createAccount: string;
    dashboard: string;
    adminPanel: string;
    menuOpen: string;
    menuClose: string;
  };
  footer: {
    description: string;
    platformHeading: string;
    supportHeading: string;
    legalHeading: string;
    contactEmailLabel: string;
    terms: string;
    privacy: string;
    riskDisclosure: string;
    cookies: string;
    refundPolicy: string;
    copyright: string;
    languageLabel: string;
  };
  home: {
    hero: {
      headline: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      imageAlt: string;
      specAlgorithm: string;
      specSettlement: string;
      specStatus: string;
    };
    highlights: {
      title: string;
      subtitle: string;
      items: Array<{
        title: string;
        description: string;
        readinessNote: string;
      }>;
    };
    packagesSection: {
      title: string;
      subtitle: string;
      disclaimer: string;
      viewAll: string;
    };
    howItWorksSection: {
      title: string;
      subtitle: string;
      steps: Array<{
        stepNumber: string;
        title: string;
        description: string;
      }>;
    };
    statisticsSection: {
      title: string;
      subtitle: string;
      pendingBanner: string;
      liveBanner: string;
      metrics: {
        totalHashrate: string;
        activeWorkers: string;
        miningDevices: string;
        poolPerformance: string;
      };
    };
    recentPaymentsSection: {
      title: string;
      subtitle: string;
      emptyTitle: string;
      emptyDescription: string;
      viewAll: string;
    };
    statusSection: {
      title: string;
      subtitle: string;
      viewFullStatus: string;
    };
    faqSection: {
      title: string;
      subtitle: string;
      viewAll: string;
    };
  };
  packages: {
    pageTitle: string;
    pageSubtitle: string;
    pendingNotice: string;
    labels: {
      price: string;
      hashrate: string;
      duration: string;
      terms: string;
      algorithm: string;
      settlement: string;
      detailsButton: string;
      dailyReward: string;
      dailyRate: string;
      totalRewards: string;
      roi: string;
      netProfit: string;
      totalPayout: string;
    };
    tiers: Record<
      'starter' | 'pro' | 'advanced' | 'ultimate',
      {
        name: string;
        summary: string;
        audience: string;
        detailNotes: string;
      }
    >;
    modal: {
      titlePrefix: string;
      termsPendingNotice: string;
      notifyAction: string;
      notifyConfirmed: string;
    };
  };
  howItWorksPage: {
    pageTitle: string;
    pageSubtitle: string;
    architectureTitle: string;
    architectureDescription: string;
    architectureImageAlt: string;
    ctaPackages: string;
    ctaRegister: string;
  };
  statisticsPage: {
    pageTitle: string;
    pageSubtitle: string;
    pendingNoticeTitle: string;
    pendingNoticeBody: string;
    liveFeedTitle: string;
    liveFeedBody: string;
    endpointLabel: string;
    lastSyncLabel: string;
    notConnectedValue: string;
    tableTitle: string;
    tableColumns: {
      cluster: string;
      algorithm: string;
      hashrate: string;
      workers: string;
      state: string;
    };
    clusterRowEmpty: string;
  };
  paymentsPage: {
    pageTitle: string;
    pageSubtitle: string;
    filterAll: string;
    filterDeposits: string;
    filterWithdrawals: string;
    emptyTitle: string;
    emptyDescription: string;
    columns: {
      txHash: string;
      type: string;
      amount: string;
      network: string;
      timestamp: string;
      status: string;
    };
  };
  statusPage: {
    pageTitle: string;
    pageSubtitle: string;
    summaryNotice: string;
    components: Record<
      'website' | 'auth' | 'payment' | 'miningProvider' | 'miningPool',
      {
        name: string;
        description: string;
      }
    >;
  };
  faqPage: {
    pageTitle: string;
    pageSubtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  helpPage: {
    pageTitle: string;
    pageSubtitle: string;
    categories: Array<{
      title: string;
      description: string;
      linkLabel: string;
      to: string;
    }>;
    contactPromptTitle: string;
    contactPromptBody: string;
    contactPromptButton: string;
  };
  contactPage: {
    pageTitle: string;
    pageSubtitle: string;
    formTitle: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submitButton: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    infoTitle: string;
    supportEmail: string;
    responseHours: string;
    networkNote: string;
  };
  legal: {
    lastUpdated: string;
    pages: Record<
      'terms' | 'privacy' | 'riskDisclosure' | 'cookies' | 'refundPolicy',
      {
        title: string;
        subtitle: string;
        sections: Array<{
          heading: string;
          body: string;
        }>;
      }
    >;
  };
  auth: {
    prototypeBanner: string;
    login: {
      title: string;
      subtitle: string;
      emailLabel: string;
      passwordLabel: string;
      rememberMe: string;
      forgotPassword: string;
      submitButton: string;
      noAccount: string;
      createAccountLink: string;
      previewDashboardButton: string;
      supabaseNotice: string;
    };
    register: {
      title: string;
      subtitle: string;
      fullNameLabel: string;
      emailLabel: string;
      passwordLabel: string;
      confirmPasswordLabel: string;
      acceptTermsPrefix: string;
      termsLink: string;
      submitButton: string;
      hasAccount: string;
      loginLink: string;
      successMessage: string;
    };
    forgotPassword: {
      title: string;
      subtitle: string;
      emailLabel: string;
      submitButton: string;
      backToLogin: string;
      sentTitle: string;
      sentBody: string;
    };
    verifyEmail: {
      title: string;
      subtitle: string;
      instructions: string;
      tokenLabel: string;
      verifyButton: string;
      resendButton: string;
      resentToast: string;
      verifiedTitle: string;
      verifiedBody: string;
      proceedLogin: string;
    };
    resetPassword: {
      title: string;
      subtitle: string;
      newPasswordLabel: string;
      confirmPasswordLabel: string;
      submitButton: string;
      successTitle: string;
      successBody: string;
      backToLogin: string;
    };
  };
  dashboard: {
    shell: {
      portalTitle: string;
      sampleBanner: string;
      switchAdmin: string;
      publicSite: string;
      nav: {
        overview: string;
        contracts: string;
        mining: string;
        earnings: string;
        deposit: string;
        withdraw: string;
        transactions: string;
        referrals: string;
        profile: string;
        security: string;
        logout: string;
      };
    };
    overview: {
      title: string;
      subtitle: string;
      cards: {
        availableBalance: string;
        availableSub: string;
        contractBalance: string;
        contractSub: string;
        realizedRewards: string;
        realizedSub: string;
        activeContracts: string;
        activeContractsSub: string;
      };
      isolationNote: string;
      performanceChartTitle: string;
      performanceChartSub: string;
      earningsChartTitle: string;
      earningsChartSub: string;
      recentTransactionsTitle: string;
      activeContractsTitle: string;
      viewAll: string;
    };
    contracts: {
      title: string;
      subtitle: string;
      columns: {
        id: string;
        package: string;
        principal: string;
        realized: string;
        hashrate: string;
        period: string;
        status: string;
      };
      browsePackages: string;
    };
    mining: {
      title: string;
      subtitle: string;
      infraBanner: string;
      metrics: {
        allocatedHashrate: string;
        workerSlots: string;
        uptimeEstimate: string;
        poolEndpoint: string;
      };
      chartTitle: string;
      chartSub: string;
    };
    earnings: {
      title: string;
      subtitle: string;
      totalRealized: string;
      chartTitle: string;
      chartSub: string;
      ledgerTitle: string;
    };
    deposit: {
      title: string;
      subtitle: string;
      notConnectedBanner: string;
      networkLabel: string;
      addressLabel: string;
      addressPlaceholder: string;
      fixedAddressNote: string;
      qrTitle: string;
      qrPlaceholder: string;
      instructionsTitle: string;
      instructions: string[];
      formTitle: string;
      amountLabel: string;
      txHashLabel: string;
      txHashPlaceholder: string;
      submitButton: string;
      submittedToast: string;
    };
    withdraw: {
      title: string;
      subtitle: string;
      availableLabel: string;
      minimumNotice: string;
      walletLabel: string;
      walletPlaceholder: string;
      amountLabel: string;
      feeLabel: string;
      feeValue: string;
      netReceiveLabel: string;
      submitButton: string;
      confirmTitle: string;
      confirmBody: string;
      confirmPrototypeNote: string;
      submittedToast: string;
    };
    transactions: {
      title: string;
      subtitle: string;
      typeLabels: {
        deposit: string;
        withdrawal: string;
        contract_allocation: string;
        mining_reward: string;
      };
      columns: {
        id: string;
        date: string;
        type: string;
        amount: string;
        network: string;
        reference: string;
        status: string;
      };
    };
    referrals: {
      title: string;
      subtitle: string;
      programPending: string;
      referralCodeLabel: string;
      referralCodePlaceholder: string;
      invitedCountLabel: string;
      rewardsLabel: string;
    };
    profile: {
      title: string;
      subtitle: string;
      fullNameLabel: string;
      emailLabel: string;
      languageLabel: string;
      saveButton: string;
      savedToast: string;
    };
    security: {
      title: string;
      subtitle: string;
      twoFactorTitle: string;
      twoFactorDesc: string;
      twoFactorToggleLabel: string;
      sessionTitle: string;
      sessionDesc: string;
      passwordTitle: string;
      passwordDesc: string;
      updateButton: string;
      updatedToast: string;
    };
  };
  admin: {
    shell: {
      title: string;
      prototypeBanner: string;
      authWarning: string;
      emergencyPauseActive: string;
      emergencyPauseButton: string;
      emergencyResumeButton: string;
      switchUserDashboard: string;
    };
    sections: {
      overview: string;
      users: string;
      packages: string;
      deposits: string;
      withdrawals: string;
      contracts: string;
      infrastructure: string;
      pools: string;
      finance: string;
      tickets: string;
      notifications: string;
      auditLogs: string;
      settings: string;
    };
    emergencyDialog: {
      pauseTitle: string;
      pauseBody: string;
      resumeTitle: string;
      resumeBody: string;
      backendWarning: string;
    };
    overviewStats: {
      prototypeUsers: string;
      pendingDeposits: string;
      pendingWithdrawals: string;
      infrastructureState: string;
    };
    detailModalTitle: string;
    noLiveAuthWarning: string;
    actionRecordedToast: string;
  };
}
