import { Check, ChevronDown, Home, LayoutGrid, Search } from 'lucide-react';
import * as React from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/shared/components/ui/popover';
import { appsUrl, homeUrl } from '@/shared/constants/apps';
import { cn } from '@/shared/lib/utils';

type AppItem = {
  key: string;
  name: string;
  domain: string;
  accent: string;
  symbol: string;
  tag?: string;
  icon?: string;
};

interface Props {
  apps: AppItem[];
  value: string;
  onChange: (key: string) => void;
  triggerVariant?: 'icon' | 'full';
}

export default function AppSwitcherPopover({
  apps,
  value,
  onChange,
  triggerVariant = 'full',
}: Props) {
  const [query, setQuery] = React.useState('');
  const [index, setIndex] = React.useState(0);
  const [open, setOpen] = React.useState(false);

  const listRef = React.useRef<(HTMLButtonElement | null)[]>([]);

  const filtered = apps.filter(app =>
    (app.name + app.domain + (app.tag || '') + app.key)
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  const selected = apps.find(a => a.key === value);

  React.useEffect(() => {
    setIndex(0);
  }, [query]);

  React.useEffect(() => {
    listRef.current[index]?.scrollIntoView({
      block: 'nearest',
      behavior: 'smooth',
    });
  }, [index]);

  const handleSelect = (app: AppItem) => {
    onChange(app.key);
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!filtered.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex(prev => Math.min(prev + 1, filtered.length - 1));
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex(prev => Math.max(prev - 1, 0));
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const app = filtered[index];
      if (app) handleSelect(app);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className={cn(
            'flex items-center transition cursor-pointer',
            'hover:bg-gray-100 dark:hover:bg-neutral-800',
            'active:scale-95',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
            triggerVariant === 'icon' && 'w-10 h-10 justify-center p-0',
          )}
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {selected?.icon ? (
              <img
                src={selected.icon}
                alt={selected.name}
                width={32}
                height={32}
                loading="lazy"
                className="rounded-lg shrink-0"
              />
            ) : (
              <div
                className={cn(
                  'w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-white text-xs font-bold',
                  `bg-gradient-to-br ${selected?.accent}`,
                )}
              >
                {selected?.symbol}
              </div>
            )}

            {triggerVariant === 'full' && (
              <div className="text-left min-w-0">
                <div className="text-sm font-medium truncate">
                  {selected?.name || 'Select App'}
                </div>
                <div className="text-xs text-muted-foreground truncate">
                  HVA Nexus
                </div>
              </div>
            )}
          </div>

          {triggerVariant === 'full' && (
            <ChevronDown className="w-4 h-4 text-gray-400 shrink-0 ml-2" />
          )}
        </button>
      </PopoverTrigger>

      <PopoverContent
        className={cn(
          'w-96 p-3 rounded-2xl border shadow-2xl',
          'bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl',
          'data-[state=open]:animate-in data-[state=closed]:animate-out',
          'data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
        )}
        align="start"
      >
        <div className="flex items-center gap-2 px-3 py-2 mb-2 rounded-xl bg-gray-100 dark:bg-neutral-800">
          <Search size={14} className="text-gray-400" />
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search apps... (↑ ↓ Enter)"
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>

        <div className="flex gap-2 p-1 rounded-xl bg-gray-100 dark:bg-neutral-800">
          <button
            onClick={() => {
              setOpen(false);
              window.location.href = homeUrl;
            }}
            className="group flex justify-center items-center gap-2 rounded-lg py-2 w-1/2 transition-all duration-200 hover:bg-white dark:hover:bg-neutral-900 active:scale-95"
          >
            <Home className="text-gray-500 size-4 group-hover:text-black transition-colors" />
            <span className="text-sm text-gray-600 group-hover:text-black transition-colors">
              Home
            </span>
          </button>

          <button
            onClick={() => {
              setOpen(false);
              window.location.href = appsUrl;
            }}
            className="group flex justify-center items-center gap-2 rounded-lg py-2 w-1/2 transition-all duration-200 hover:bg-white dark:hover:bg-neutral-900 active:scale-95"
          >
            <LayoutGrid className="text-gray-500 size-4 group-hover:text-black transition-colors" />
            <span className="text-sm text-gray-600 group-hover:text-black transition-colors">
              Apps
            </span>
          </button>
        </div>

        <div className="mt-3 max-h-80 overflow-auto space-y-1">
          {filtered.map((app, i) => {
            const isActive = app.key === value;
            const isFocused = i === index;

            return (
              <button
                key={app.key}
                ref={el => {
                  listRef.current[i] = el;
                }}
                onClick={() => handleSelect(app)}
                onMouseEnter={() => setIndex(i)}
                className={cn(
                  'flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm transition',
                  'hover:bg-gray-100 dark:hover:bg-neutral-800',
                  isFocused && 'bg-gray-100 dark:bg-neutral-800',
                  'active:scale-[0.98]',
                )}
              >
                {app.icon ? (
                  <img
                    src={app.icon}
                    alt={app.name}
                    width={28}
                    height={28}
                    loading="lazy"
                    className="rounded-lg shrink-0"
                  />
                ) : (
                  <div
                    className={cn(
                      'w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-bold',
                      `bg-gradient-to-br ${app.accent}`,
                    )}
                  >
                    {app.symbol}
                  </div>
                )}

                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-medium truncate">{app.name}</p>
                  <p className="text-[11px] text-gray-400 truncate">
                    {app.domain}
                  </p>
                </div>

                {isActive ? (
                  <div
                    className={cn(
                      'w-2.5 h-2.5 rounded-full',
                      `bg-gradient-to-br ${app.accent}`,
                    )}
                  />
                ) : (
                  isFocused && <Check size={14} className="text-gray-400" />
                )}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}