const WIDGET_URL = 'https://widget.cloudpayments.ru/bundles/cloudpayments.js';
const TIMEOUT = 15000;

type Widget = { pay: (method: 'auth' | 'charge', options: object, callbacks?: object) => void };

type CloudPayments = { CloudPayments: new () => Widget };

declare global {
  interface Window {
    cp?: CloudPayments;
  }
}

let loading: Promise<CloudPayments> | null = null;

function load(): Promise<CloudPayments> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      script.remove();
      reject(new Error(`${WIDGET_URL} is not available`));
    };
    const timer = window.setTimeout(fail, TIMEOUT);
    script.src = WIDGET_URL;
    script.onerror = () => {
      window.clearTimeout(timer);
      fail();
    };
    script.onload = () => {
      window.clearTimeout(timer);
      if (window.cp?.CloudPayments) resolve(window.cp);
      else fail();
    };
    document.head.append(script);
  });
}

/** The CloudPayments widget. Loaded only for the donation form, so that it never delays a page. */
export function loadPaymentWidget(): Promise<CloudPayments> {
  loading ??= load().catch((error) => {
    loading = null; // the next attempt starts again
    throw error;
  });
  return loading;
}
