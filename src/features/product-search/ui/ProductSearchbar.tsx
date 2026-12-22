"use client";

import { useState, useEffect, useCallback, useRef, FormEvent } from "react";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { SearchIcon } from "@/shared/ui/icons/SearchIcon";
import { useDebouncedCallback } from "@/shared/lib";
import { useClickOutside } from "@/shared/lib";
import { useRouter } from "next/navigation";

export interface IProductSearchbarProps<T> {
  className?: string;
  showIcon?: boolean;
  modalClassName?: string;
  debounceDelay?: number;
  trigger?: (text: string) => void; // RTK query trigger function
  results?: T[];
  renderResult?: (
    item: T,
    index: number,
    onClick: () => void,
  ) => React.ReactNode;
}

export const ProductSearchbar = <T,>({
  className = "",
  showIcon = true,
  modalClassName = "",
  debounceDelay = 350,
  trigger,
  results: parentResults,
  renderResult,
}: IProductSearchbarProps<T>) => {
  const [searchText, setSearchText] = useState("");
  const router = useRouter();
  const [results, setResults] = useState<T[]>(parentResults || []);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close modal
  useClickOutside(isResultModalOpen, (e) => {
    if (!containerRef.current?.contains(e.target as Node)) {
      setIsResultModalOpen(false);
    }
  });

  // Debounced API call
  const [debouncedTrigger, cancelDebounced] = useDebouncedCallback(
    (text: string) => {
      trigger?.(text);
    },
    debounceDelay,
  );

  // Input change handler
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setSearchText(value);

      if (value.trim().length <= 2) {
        setIsResultModalOpen(false);
        setResults([]);
        return;
      }

      setIsResultModalOpen(true);
      debouncedTrigger(value);
    },
    [debouncedTrigger],
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    cancelDebounced();

    router.push("/products/s?search=" + searchText);
    setIsResultModalOpen(false);
    setResults([]);
  };

  // Sync with parent results if provided
  useEffect(() => {
    if (parentResults) setResults(parentResults);
  }, [parentResults]);

  useEffect(() => {
    if (searchText.length <= 2) {
      cancelDebounced();
      setIsResultModalOpen(false);
      setResults([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full sm:max-w-[20rem] xl:max-w-[24rem] 2xl:max-w-140 4xl:max-w-200 text-zinc-400/60 bg-zinc-50 ${className}`}
    >
      <form
        onSubmit={handleSubmit}
        className="flex w-full rounded overflow-hidden border items-center text-inherit border-inherit bg-inherit"
      >
        <input
          type="text"
          name="searchText"
          value={searchText}
          placeholder="Search for products"
          onChange={handleChange}
          className="w-full px-3 py-2 sm:py-2.5 md:py-3 focus:outline-none text-sm md:text-base text-zinc-700 border-inherit bg-inherit"
        />

        {showIcon && (
          <ButtonBtn
            noPadding={true}
            aria-label="Search products button"
            type="submit"
            className="text-inherit"
          >
            <SearchIcon className="px-3 2md:text-2xl" />
          </ButtonBtn>
        )}
      </form>

      {isResultModalOpen && results && results.length > 0 && renderResult && (
        <div
          className={`absolute left-0 right-0 mt-1 bg-white shadow-lg border border-zinc-200 z-500 ${modalClassName}`}
        >
          <ul className="divide-y divide-zinc-100">
            {results.map((item, i) => (
              <li key={`key-${i}`}>
                {renderResult(item, i, () => {
                  setIsResultModalOpen(false);
                  setResults([]);
                })}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
