export interface AddressEditorOptions {
  url: string;
  issuer: string;
  title: string;
  onSaved: (result: {addressId: string; version: number}) => void;
}

/** Mount the hosted form. Application tokens and address fields never enter this helper. */
export function mountAddressEditor(container: HTMLElement, options: AddressEditorOptions): {destroy: () => void} {
  const issuer = new URL(options.issuer);
  const url = new URL(options.url);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(issuer.hostname);
  if ((issuer.protocol !== 'https:' && !(local && issuer.protocol === 'http:')) || url.origin !== issuer.origin || url.username || url.password || !/^\/widget\/[a-f0-9]{64}$/.test(url.pathname) || !options.title.trim()) throw new Error('Invalid hosted editor configuration');
  const frame = document.createElement('iframe');
  frame.src = url.href;
  frame.title = options.title;
  frame.referrerPolicy = 'no-referrer';
  frame.setAttribute('sandbox','allow-forms allow-scripts allow-same-origin allow-storage-access-by-user-activation allow-top-navigation-by-user-activation');
  frame.setAttribute('allow','storage-access');
  frame.style.width = '100%';
  frame.style.height = '760px';
  frame.style.border = '0';
  let completed = false;
  const receive = (event: MessageEvent) => {
    if (event.origin !== issuer.origin || event.source !== frame.contentWindow || !event.data || typeof event.data !== 'object') return;
    if (event.data.type === 'mypassport.widget.resize' && Number.isInteger(event.data.height) && event.data.height >= 200 && event.data.height <= 1600) frame.style.height = `${event.data.height}px`;
    if (event.data.type !== 'mypassport.address.saved' || completed || typeof event.data.addressId !== 'string' || !/^[a-f0-9-]{36}$/i.test(event.data.addressId) || !Number.isInteger(event.data.version) || event.data.version < 1) return;
    completed = true;
    options.onSaved({addressId:event.data.addressId,version:event.data.version});
  };
  window.addEventListener('message',receive);
  container.append(frame);
  return {destroy:()=>{window.removeEventListener('message',receive);frame.remove();}};
}
