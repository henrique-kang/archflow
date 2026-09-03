/**
 * Chaves do localStorage em um módulo próprio: o AppErrorBoundary precisa
 * delas para descartar um documento que quebra o render, e não pode depender
 * do store (que é justamente o módulo que carrega o documento).
 *
 * Bumpar a versão quando o diagrama de exemplo mudar: faz o app abrir com o
 * exemplo novo sem apagar o documento salvo anteriormente.
 */
export const STORAGE_KEY = 'archflow.doc.v6'
export const HISTORY_KEY = 'archflow.history.v6'
