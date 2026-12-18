import React from "react";
import { Check, Trash2 } from "lucide-react";
import { cn } from "../../lib/utils";

interface TaskRowProps {
  text: string;
  completed: boolean;
  onToggle: () => void;
  onDelete?: () => void;
  tag?: string;
  priority?: "p0" | "p1" | "p2";
  actions?: React.ReactNode;
  className?: string;
}

export const TaskRow: React.FC<TaskRowProps> = ({
  text,
  completed,
  onToggle,
  onDelete,
  tag,
  priority,
  actions,
  className,
}) => {
  return (
    <div
      className={cn(
        "group flex items-start justify-between gap-3 py-3.5 px-3 rounded-xl border border-transparent hover:bg-[#F1ECE3]/55 hover:border-[#E4DDD3] transition-colors",
        className
      )}
    >
      <div className="flex items-start gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggle}
          className={cn(
            "mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0",
            completed
              ? "bg-[#788A75] border-[#788A75] text-[#FFFDF9]"
              : "bg-[#FFFDF9] border-[#D8CDBE] hover:border-[#B65E44]"
          )}
          aria-label={completed ? "Tandai belum selesai" : "Tandai selesai"}
        >
          {completed && <Check strokeWidth={2.5} className="w-3.5 h-3.5" />}
        </button>

        <div className="min-w-0">
          <p
            className={cn(
              "text-sm leading-relaxed transition-colors font-sans",
              completed ? "line-through text-[#8C857D]" : "text-[#22211F]"
            )}
          >
            {text}
          </p>

          {(tag || priority) && (
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {priority && (
                <span
                  className={cn(
                    "text-[11px] font-medium px-2 py-0.5 rounded-full border",
                    priority === "p0"
                      ? "bg-[#B65E44]/10 text-[#B65E44] border-[#B65E44]/25"
                      : priority === "p1"
                      ? "bg-[#F1ECE3] text-[#22211F] border-[#E4DDD3]"
                      : "bg-[#F8F6F1] text-[#655F59] border-[#E4DDD3]"
                  )}
                >
                  {priority.toUpperCase()}
                </span>
              )}
              {tag && (
                <span className="text-[11px] text-[#655F59] bg-[#F1ECE3]/70 px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {actions}
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1.5 rounded-lg text-[#8C857D] hover:text-[#B65E44] hover:bg-[#FFFDF9] transition-all"
            title="Hapus"
          >
            <Trash2 strokeWidth={1.5} className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
