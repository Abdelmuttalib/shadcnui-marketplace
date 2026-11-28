"use client";

import {
  ArrowUpRight01Icon,
  Copy01Icon,
  Download01Icon,
  Share01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useAtomValue } from "jotai";
import { type ReactNode, useCallback, useEffect, useMemo, useRef } from "react";
import { CopyStateIcon } from "@/components/copy-button/copy-button";
import { InstallDialog } from "@/components/install-dialog";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { copyTriggerAtom } from "@/lib/atoms/preset-ui";
import { WallpaperIcon } from "lucide-react";
import { useInstallCommand } from "@/hooks/use-install-command";
import { ShareCustomizationButton } from "@/app/(www)/customize/components/share-customization-button";
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";

export function StyleActions() {
  const [params] = useDesignSystemSearchParams();
  const style = params.style;
  const { copyToClipboard, isCopied } = useCopyToClipboard({});

  const { command } = useInstallCommand();

  const trigger = useAtomValue(copyTriggerAtom);
  const lastTrigger = useRef(trigger);

  useEffect(() => {
    if (trigger === lastTrigger.current) return;
    lastTrigger.current = trigger;
    copyToClipboard(command);
  }, [trigger, command, copyToClipboard]);

  const onCopy = useCallback(
    () => copyToClipboard(command),
    [copyToClipboard, command]
  );

  const shareOnX = useCallback(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const shareUrl = `${origin}/customize?style=${encodeURIComponent(style)}`;
    const text = `style=${style}`;
    const intent = `https://x.com/intent/post?text=${encodeURIComponent(
      text
    )}&url=${encodeURIComponent(shareUrl)}`;
    window.open(intent, "_blank", "noopener,noreferrer");
  }, [style]);

  return (
    <div className="flex items-center gap-0.5">
      <ShareCustomizationButton />

      <Button
        variant="ghost"
        size="icon"
        onClick={onCopy}
        aria-label="Copy code"
        title="Copy code"
      >
        <CopyStateIcon
          state={isCopied}
          idleIcon={<HugeiconsIcon icon={Copy01Icon} size={16} />}
          doneIcon={
            <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2} />
          }
        />
      </Button>

      <InstallDialog
        code={command}
        trigger={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Install command"
            title="Install command"
          >
            <HugeiconsIcon icon={Download01Icon} size={16} />
          </Button>
        }
      />

      <Button
        variant="ghost"
        size="icon"
        onClick={shareOnX}
        aria-label="Share on X"
        title="Share on X"
      >
        <HugeiconsIcon icon={Share01Icon} size={16} />
      </Button>

      <Button
        variant="ghost"
        render={
          <a
            href={`/customize/${style}/og`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Preview OG Image"
          >
            <WallpaperIcon />
          </a>
        }
      ></Button>
    </div>
  );
}
