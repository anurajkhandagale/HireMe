import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing/landing';
import { LoginPage } from './pages/login/login';
import { RegisterPage } from './pages/register/register';
import { OnboardingPage } from './pages/onboarding/onboarding';
import { DashboardLayout } from './pages/dashboard/dashboard-layout';
import { CandidateDashboard } from './pages/dashboard/candidate/candidate';
import { BattleMode } from './pages/dashboard/battle-mode/battle-mode';
import { AICoachDashboard } from './pages/dashboard/ai-coach/ai-coach';
import { LiveInterview } from './pages/dashboard/live-interview/live-interview';
import { MessagesDashboard } from './pages/dashboard/messages/messages';
import { SettingsDashboard } from './pages/dashboard/settings/settings';
import { ProfileDashboard } from './pages/dashboard/profile/profile';
import { ExpertDashboard } from './pages/dashboard/expert/expert';
import { RecruiterDashboard } from './pages/dashboard/recruiter/recruiter';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'login', component: LoginPage },
  { path: 'register', component: RegisterPage },
  { path: 'onboarding', component: OnboardingPage },
  {
    path: 'dashboard',
    component: DashboardLayout,
    children: [
      { path: 'candidate', component: CandidateDashboard },
      { path: 'battle-mode', component: BattleMode },
      { path: 'ai-coach', component: AICoachDashboard },
      { path: 'live-interview', component: LiveInterview },
      { path: 'messages', component: MessagesDashboard },
      { path: 'settings', component: SettingsDashboard },
      { path: 'profile', component: ProfileDashboard },
      { path: 'expert', component: ExpertDashboard },
      { path: 'recruiter', component: RecruiterDashboard },
      { path: '', redirectTo: 'candidate', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];

