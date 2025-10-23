export interface ProfilFormData {
  firstname: string;
  lastname: string;
  email: string;
  password: string | undefined;
  confirmPassword: string | undefined;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface ResetPasssordData {
  email: string;
  password: string;
  confirmPassword: string;

}