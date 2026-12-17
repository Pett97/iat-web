export interface Aluno {
  id: number;
  nome: string;
  cpf: string;
  rg: string;
  rgDataExpedicao: string;
  telefonePrincipal: string;
  telefonePrincipalTemWhatsapp: boolean;
  telefoneSecundario: string | null;
  telefoneSecundarioTemWhatsapp: boolean;
  emailPrincipal: string;
  emailPrincipalValidado: boolean;
  emailSecundario: string | null;
  emailSecundarioValidado: boolean;
  cep: string;
  estado: string;
  cidade: string;
  logradouro: string;
  numeroLogradouro: number;
  complemento: string | null;
}

export interface AlunoPayload {
  id?: number;
  nome: string;
  cpf: string;
  rg: string;
  rgDataExpedicao: string;
  telefonePrincipal: string;
  telefonePrincipalTemWhatsapp: boolean;
  telefoneSecundario: string | null;
  telefoneSecundarioTemWhatsapp: boolean;
  emailPrincipal: string;
  emailPrincipalValidado: boolean;
  emailSecundario: string | null;
  emailSecundarioValidado: boolean;
  cep: string;
  estado: string;
  cidade: string;
  logradouro: string;
  numeroLogradouro: number;
  complemento: string | null;
}
