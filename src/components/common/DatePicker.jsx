import React, { useMemo } from "react";
import { format, subYears, isValid, parseISO } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
// If you already have shadcn's Calendar component installed (recommended):
import { Calendar } from "@/components/ui/calendar";

export default function DatePicker({
  name = "dob",
  value = "",
  onChange,
  required = false,
  disabled = false,
  placeholder = "Select date",
  className = "",
}) {
  // Parse incoming ISO string value to a Date for the calendar
  const parsed = useMemo(() => {
    if (!value) return undefined;
    const d = parseISO(value);
    return isValid(d) ? d : undefined;
  }, [value]);

  // Max selectable date = today - 18 years
  const maxDOB = useMemo(() => subYears(new Date(), 18), []);
  // Optional: Min selectable date = today - 120 years (sensible bound)
  const minDOB = useMemo(() => subYears(new Date(), 120), []);

  // Forward the same signature your form expects (event with target.name/value)
  const emitChange = (date) => {
    const iso = date ? format(date, "yyyy-MM-dd") : "";
    const event = {
      target: {
        name,
        value: iso,
      },
    };
    onChange?.(event);
  };

  const labelText = useMemo(
    () => (parsed ? format(parsed, "PPP") : placeholder),
    [parsed, placeholder]
  );

  return (
    <div className={cn("w-full", className)}>
      {/* Hidden native input for browser validation + forms */}
      <input
        type="date"
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        max={format(maxDOB, "yyyy-MM-dd")}
        min={format(minDOB, "yyyy-MM-dd")}
        className="sr-only"
        aria-hidden
        tabIndex={-1}
      />

      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-start text-left font-normal",
              !parsed && "text-muted-foreground",
              "border border-gray-300 rounded px-4 py-2 focus:border-amber-700"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {labelText}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={parsed}
            onSelect={(d) => {
              // Guard: only allow selecting up to maxDOB (>= 18 years old)
              if (d && (d > maxDOB || d < minDOB)) return; // ignore invalid
              emitChange(d);
            }}
            disabled={(date) => date > maxDOB || date < minDOB}
            captionLayout="dropdown-buttons" // month + year dropdowns for faster nav
            fromYear={minDOB.getFullYear()}
            toYear={maxDOB.getFullYear()}
            initialFocus
          />
        </PopoverContent>
      </Popover>

      {/* Helper / hint */}
      <p className="mt-1 text-xs text-muted-foreground">
        Must be 18+ (latest allowed: {format(maxDOB, "MMM d, yyyy")} ).
      </p>
    </div>
  );
}
