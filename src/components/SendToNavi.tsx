import { useState } from "react";
import { Button } from "@/components/ui/button";
import { goToNavi, sendToNavi } from "@/lib/navi";

type Props = {
  /** 渡す調合開始時のフレーム */
  frame: number;
  /** ボタンの文 (補正した値を渡すときなどに変える) */
  label?: string;
  /** 一意に決まったときなど、主に押すボタンとして目立たせる */
  primary?: boolean;
};

/** 調合開始時のフレームを、護石スナイプナビの調合タイマーに入れて、スナイプナビへ移るボタン */
export function SendToNavi({ frame, label = "スナイプナビに入れる", primary = false }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="space-y-1">
      <Button
        variant={primary ? "default" : "outline"}
        size={primary ? "lg" : "sm"}
        className={primary ? "w-full" : undefined}
        onClick={() => {
          if (sendToNavi(frame)) goToNavi();
          else setFailed(true);
        }}
      >
        {label}
      </Button>
      {failed && (
        <p className="text-sm text-destructive">
          ブラウザに書き込めませんでした。プライベートウィンドウでは使えません
        </p>
      )}
    </div>
  );
}
