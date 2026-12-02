import {labels} from './labels.js';
export type SignInVariant = 'full' | 'icon';
export interface SignInOptions { variant?: SignInVariant; dark?: boolean; fullWidth?: boolean }
export const signInLabel = 'Zaloguj się przez mypassport.network';
export function signInClass({variant = 'full', dark = false, fullWidth = false}: SignInOptions = {}): string {
  return ['mypassport-signin', dark && 'mypassport-signin--dark', fullWidth && variant !== 'icon' && 'mypassport-signin--full', variant === 'icon' && 'mypassport-signin--icon'].filter(Boolean).join(' ');
}

export function signInLabelFor(locale = 'pl'): string {const code = locale.toLowerCase().replaceAll('_', '-').split('-')[0]; return labels[code === 'no' ? 'nb' : code] ?? labels.en;}

export {mountAddressEditor, type AddressEditorOptions} from './editor.js';
