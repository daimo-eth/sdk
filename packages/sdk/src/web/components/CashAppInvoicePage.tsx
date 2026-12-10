import { t } from "../hooks/locale.js";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard.js";
import { isDesktop, type DaimoPlatform } from "../platform.js";
import { PrimaryButton } from "./buttons.js";
import { CopyIcon } from "./icons.js";
import { QRCode } from "./QRCode.js";
import { CenteredContent, PageHeader, PageLogo } from "./shared.js";

type CashAppInvoicePageProps = {
  invoice?: string;
  amountUsd: number;
  platform: DaimoPlatform;
  icon?: string;
  baseUrl: string;
  onBack: () => void;
};

export function CashAppInvoicePage({
  invoice,
  amountUsd,
  platform,
  icon,
  baseUrl,
  onBack,
}: CashAppInvoicePageProps) {
  const desktop = isDesktop(platform);
  const { copy, copied } = useCopyToClipboard();
  return (
    <div className="daimo-flex daimo-flex-col daimo-flex-1 daimo-min-h-0">
      <PageHeader title="Cash App" onBack={onBack} />
      <CenteredContent>
        {desktop ? (
          <div className="daimo-w-full daimo-max-w-[260px]">
            <QRCode
              value={invoice}
              variant="compact"
              placeholderDensity="long"
            />
          </div>
        ) : (
          icon && <PageLogo icon={icon} alt="Cash App" baseUrl={baseUrl} />
        )}
        <p className="daimo-text-center daimo-font-semibold">
          {t.cashAppPayAmount(`$${amountUsd.toFixed(2)}`)}
        </p>
        <p className="daimo-text-center daimo-max-w-xs daimo-text-sm daimo-text-[var(--daimo-text-secondary)]">
          {desktop ? t.cashAppScanInvoice : t.cashAppPasteInvoice}
        </p>
        {!desktop && (
          <>
            {invoice && (
              <input
                aria-label={t.copyLightningInvoice}
                className="daimo-w-full daimo-max-w-xs daimo-truncate daimo-rounded-lg daimo-border daimo-border-[var(--daimo-border)] daimo-bg-transparent daimo-p-2 daimo-font-mono daimo-text-sm"
                readOnly
                value={invoice}
                onFocus={(event) => event.currentTarget.select()}
              />
            )}
            <PrimaryButton
              disabled={!invoice}
              onClick={() => invoice && copy(invoice)}
              icon={<CopyIcon copied={copied} />}
            >
              {copied ? t.accountBankDetailsCopied : t.copyLightningInvoice}
            </PrimaryButton>
          </>
        )}
      </CenteredContent>
    </div>
  );
}
