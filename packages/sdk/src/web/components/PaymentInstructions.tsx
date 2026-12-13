import type { WaitingInstruction } from "../../common/api.js";

type Instruction = WaitingInstruction | { emphasis: string; text?: never };

export function PaymentInstructions({
  instructions,
}: {
  instructions: Instruction[];
}) {
  return (
    <div className="daimo-space-y-2 daimo-text-[var(--daimo-text-secondary)] daimo-text-center daimo-max-w-xs daimo-text-sm">
      {instructions.map((instruction, index) => (
        <p
          key={`${index}-${instruction.text ?? instruction.emphasis}`}
          className="daimo-whitespace-pre-line"
        >
          {instruction.text}
          {instruction.emphasis && (
            <strong className="daimo-block daimo-font-semibold daimo-tabular-nums daimo-text-[var(--daimo-text)]">
              {instruction.emphasis}
            </strong>
          )}
        </p>
      ))}
    </div>
  );
}
