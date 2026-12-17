import { HttpErrorResponse } from '@angular/common/http';

export function mensagemErro(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    const body = err.error;
    if (typeof body === 'string' && body.trim()) {
      return body;
    }
    if (Array.isArray(body) && body.length > 0) {
      const textos = body
        .map((item) => {
          if (item && typeof item === 'object' && 'messagem' in item) {
            const campo = 'campo' in item ? String(item.campo) : '';
            const texto = String(item.messagem);
            return campo ? `${campo}: ${texto}` : texto;
          }
          return '';
        })
        .filter((texto) => texto.length > 0);
      if (textos.length > 0) {
        return textos.join(' ');
      }
    }
  }
  return 'Não foi possível concluir a operação.';
}

export function paraLocalDateTime(valor: string): string | null {
  if (!valor) {
    return null;
  }
  return valor.length === 16 ? `${valor}:00` : valor;
}

export function paraDatetimeLocal(valor: string | null): string {
  if (!valor) {
    return '';
  }
  return valor.slice(0, 16);
}
