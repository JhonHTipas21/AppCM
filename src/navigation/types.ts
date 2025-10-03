export type AuthStackParamList = {
  Splash: undefined;
  Home: undefined;      // pantalla con logo + botones Iniciar/Inscribirse
  SignIn: undefined;
  SignUp: undefined;
  Verification: undefined;
};

export type MainTabParamList = {
  Profile: undefined;
  Dashboard: undefined;
  Messages: undefined;
  AllUsers: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Category: undefined;
  Detail: { id: string };
};
