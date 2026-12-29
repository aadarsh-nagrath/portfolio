/** Shows text with **highlighted** parts in the strong text color. */
export function RichText({ text }: { text: string }) {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="font-medium text-foreground tabular-nums">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
