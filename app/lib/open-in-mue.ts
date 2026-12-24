import { BROWSER_STORE_URLS } from '@/app/lib/constants/browser-links';

type Runtime = {
  sendMessage: (id: string, message: unknown, reply: (answer?: unknown) => void) => void;
  lastError?: unknown;
};

const IDS = [BROWSER_STORE_URLS.chrome, BROWSER_STORE_URLS.edge].map((url) =>
  url.split('/').at(-1)!,
);
const PATIENCE = 700;

function ask(runtime: Runtime, id: string, message: unknown) {
  return new Promise<boolean>((resolve) => {
    const timer = setTimeout(() => resolve(false), PATIENCE);

    const answer = (value: boolean) => {
      clearTimeout(timer);
      resolve(value);
    };

    try {
      runtime.sendMessage(id, message, (reply) => {
        // reading this stops the browser from logging that Mue isn't there
        void runtime.lastError;
        answer((reply as { ok?: boolean } | undefined)?.ok === true);
      });
    } catch {
      answer(false);
    }
  });
}

/**
 * Hands a share code to Mue on this computer. Browsers only allow it when the installed version
 * lists muetab.com under externally_connectable, so false means "copy the link instead".
 */
export async function openInMue(code: string): Promise<boolean> {
  const { chrome } = window as unknown as { chrome?: { runtime?: Runtime } };
  const runtime = chrome?.runtime;
  if (!runtime?.sendMessage) return false;

  const answers = await Promise.all(IDS.map((id) => ask(runtime, id, { type: 'mue:share', code })));
  return answers.includes(true);
}
