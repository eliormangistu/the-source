export interface Content {
  he: LocalizedContent;
  en: LocalizedContent;
}

export interface LocalizedContent {
  homepage: HomeContent;
  errorpage: ErrorPageContent;
  loaderpage: LoaderPageContent;
  header: HeaderContent;
  footer: FooterContent;
  loginpage: LoginPageContent;
  registerpage: RegisterPageContent;
  accountpage: AccountPageContent;
}

export interface HomeCTA {
  label: string;
  href: string;
}

export interface HomeHero {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: HomeCTA;
  secondaryCta: HomeCTA;
}

export interface HomeContentSection {
  eyebrow: string;
  title: string;
  description: string;
  cta: HomeCTA;
}

export interface HomeContent {
  hero: HomeHero;
  featuredFragrances: HomeContentSection;
  discover: HomeContentSection;
  create: HomeContentSection;
  journal: HomeContentSection;
}

export interface ErrorPageContent {
  title: string;
  message: string;
  retryButton: string;
}

export interface LoaderPageContent {
  loadingText: string;
}

export interface HeaderContent {
  logo: string;
  home: string;
  discover: string;
  ingredients: string;
  create: string;
  journal: string;
  shop: string;
  search: string;
  account: string;
  cart: string;
  login: string;
  logout: string;
}

export interface FooterContent {
  copyright: string;
}

export interface LoginPageContent {
  title: string;
  emailLabel: string;
  passwordLabel: string;
  loginButton: string;
  loadingText: string;
  dividerText: string;
  registerPrompt: string;
  registerLink: string;
  invalidCredentials: string;
}

export interface RegisterPageContent {
  title: string;
  nameLabel: string;
  emailLabel: string;
  passwordLabel: string;
  registerButton: string;
  loadingText: string;
  dividerText: string;
  loginPrompt: string;
  loginLink: string;
  registrationError: string;
}

export type Language = "he" | "en";
export interface ContentContextValue {
  content: Content | null;
  language: Language;
  setLanguage: (language: Language) => void;
  loading: boolean;
  error: boolean;
}

export interface AccountPageContent {
  subtitle: string;
  nameLabel: string;
  emailLabel: string;
  loadingText: string;
  welcomeText: string;
  accountEyebrow: string;
  profileEyebrow: string;
  yourDetailsTitle: string;
  editProfileButton: string;
  logoutButton: string;
  dangerZoneEyebrow: string;
  deleteAccountTitle: string;
  deleteAccountMessage: string;
  deleteAccountButton: string;
  deleteModalTitle: string;
  deleteModalMessage: string;
  deleteModalConfirm: string;
  deleteModalCancel: string;
}