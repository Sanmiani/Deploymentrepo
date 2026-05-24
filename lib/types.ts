export interface OnboardingAccount {
  fullName: string;
  email: string;
  password: string;
}

export interface OnboardingAbout {
  age: string;
  country: string;
  city: string;
}

export interface OnboardingProfile extends OnboardingAccount, OnboardingAbout {
  photoDataUrl?: string;
  interests: string[];
}
