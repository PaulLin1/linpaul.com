import { IconButton } from "./buttons";
import { EllipsisIcon, MaximizeIcon, XIcon } from "./icons";

type Props = {
  onClose?: () => void;
  onMaximize?: () => void;
  onMore?: () => void;
};

export function PanelHeader({ onClose, onMaximize, onMore }: Props) {
  const icon = "size-6 icon-muted-foreground";
  return (
    <div className="flex items-center justify-between pl-3.5 sm:pl-2 pr-3 sm:pr-3.5 flex-shrink-0 relative z-20 h-[4.5rem]">
      <div className="flex items-center gap-2 min-w-0">
        <IconButton aria-label="Close panel" onClick={onClose}>
          <XIcon className={icon} />
        </IconButton>
      </div>
      <div className="flex items-center gap-1">
        <IconButton aria-label="More options" aria-haspopup="menu" onClick={onMore}>
          <EllipsisIcon className={icon} />
        </IconButton>
        <IconButton aria-label="Expand" onClick={onMaximize}>
          <MaximizeIcon className={icon} />
        </IconButton>
      </div>
    </div>
  );
}
