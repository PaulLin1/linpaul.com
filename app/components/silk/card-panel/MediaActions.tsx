import { PillButton } from "./buttons";
import { ChatIcon, SendIcon } from "./icons";

type Props = {
  onShare?: () => void;
  onDiscussions?: () => void;
};

export function MediaActions({ onShare, onDiscussions }: Props) {
  return (
    <div className="z-0 flex justify-center w-full min-w-0">
      <div className="flex items-start justify-center gap-2 w-full max-w-[306px]">
        <PillButton aria-label="Share media" onClick={onShare}>
          <SendIcon className="icon-muted-foreground" />
        </PillButton>
        <div className="w-[45%] min-w-[6.5rem] shrink-0">
          <PillButton
            variant="brand"
            wide
            href="https://beta.silk.cx/signin?step=waitlist"
            aria-label="Join the Silk waitlist"
          >
            Join waitlist
          </PillButton>
        </div>
        <PillButton aria-label="View discussions" onClick={onDiscussions}>
          <ChatIcon className="size-5 -scale-x-100 icon-muted-foreground" />
        </PillButton>
      </div>
    </div>
  );
}
