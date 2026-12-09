import { lazy, type ComponentType } from 'react';

export type RouteKey =
  | 'HOME' | 'LOGIN' | 'REGISTER' | 'PROFILE'
  | 'HISTORY' | 'MATCH_DETAIL' | 'MATCH' | 'MATCH_RESULT';

export const ROUTES: Record<RouteKey, string> = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  HISTORY: '/history',
  MATCH_DETAIL: '/history/:id',
  MATCH: '/match',
  MATCH_RESULT: '/match/result',
} as const;

// 4. Carga diferida (H1-08)
const Home = lazy(() => import('../pages/Home'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const Profile = lazy(() => import('../pages/Profile'));
const History = lazy(() => import('../pages/History'));
const MatchDetail = lazy(() => import('../pages/MatchDetail'));
const Match = lazy(() => import('../pages/Match'));
const MatchResult = lazy(() => import('../pages/MatchResult'));

// 3. Interfaz: ahora guarda el COMPONENTE (valor), no el elemento JSX
export interface RouteConfig {
  path: string;
  Component: ComponentType; // <- referencia, no <Home />
  isProtected?: boolean;
  taskReference?: string;
  description?: string;
}

// 5. Objeto de configuración (100% datos, cero JSX)
export const ROUTE_CONFIG: RouteConfig[] = [
  { path: ROUTES.HOME,         Component: Home,        taskReference: 'H2-05', description: 'Inicio: selector de dificultad y nombre del equipo' },
  { path: ROUTES.LOGIN,        Component: Login,       taskReference: 'H1-07', description: 'Formulario de inicio de sesión' },
  { path: ROUTES.REGISTER,     Component: Register,    taskReference: 'H1-07', description: 'Formulario de registro de usuario' },
  { path: ROUTES.PROFILE,      Component: Profile,     isProtected: true, taskReference: 'H4-07', description: 'Perfil con estadísticas' },
  { path: ROUTES.HISTORY,      Component: History,     isProtected: true, taskReference: 'H3-09', description: 'Lista paginada de partidas' },
  { path: ROUTES.MATCH_DETAIL, Component: MatchDetail, isProtected: true, taskReference: 'H3-10', description: 'Detalle del partido' },
  { path: ROUTES.MATCH,        Component: Match,       isProtected: true, taskReference: 'H1-08, H1-10', description: 'Pantalla del partido' },
  { path: ROUTES.MATCH_RESULT, Component: MatchResult, isProtected: true, taskReference: 'H2-06', description: 'Pantalla de resultado' },
];