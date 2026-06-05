import { useState, useMemo } from 'react';
import type { Recipe, GroceryItem } from '@/lib/data';
import { generateGroceryList } from '@/lib/data';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

const CATEGORY_META: Record<string, { label: string; icon: string; order: number }> = {
  'produce':     { label: 'Fresh Produce',         icon: '🥦', order: 1 },
  'meat':        { label: 'Meat & Fish',            icon: '🥩', order: 2 },
  'grains':      { label: 'Grains & Rice',          icon: '🌾', order: 3 },
  'canned-goods':{ label: 'Canned Goods',           icon: '🥫', order: 4 },
  'condiments':  { label: 'Sauces & Condiments',    icon: '🫙', order: 5 },
  'oils':        { label: 'Oils',                   icon: '🫒', order: 6 },
  'spices':      { label: 'Spices & Dried Herbs',   icon: '🌶', order: 7 },
  'nuts-seeds':  { label: 'Nuts & Seeds',           icon: '🥜', order: 8 },
  'stock':       { label: 'Stock',                  icon: '🍲', order: 9 },
  'pantry':      { label: 'Pantry',                 icon: '🛒', order: 10 },
};

function fmt(amount: number | null, unit: string) {
  if (amount === null) return unit;
  const n = Number.isInteger(amount) ? amount : parseFloat(amount.toFixed(1));
  return `${n} ${unit}`;
}

export default function GroceryListBuilder({ recipes }: { recipes: Recipe[] }) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const groceryList = useMemo(
    () => generateGroceryList([...selectedIds]),
    [selectedIds]
  );

  const sortedCategories = Object.entries(groceryList).sort(
    ([a], [b]) => (CATEGORY_META[a]?.order ?? 99) - (CATEGORY_META[b]?.order ?? 99)
  );

  const allItems = sortedCategories.flatMap(([, items]) => items);
  const checkedCount = allItems.filter(i => checkedItems.has(i.groceryKey + '__' + i.unit)).length;

  function toggleRecipe(id: string) {
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function toggleItem(key: string) {
    setCheckedItems(prev => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  }

  function selectAll() { setSelectedIds(new Set(recipes.map(r => r.id))); }
  function clearAll() { setSelectedIds(new Set()); }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Grocery List</h1>
        <p className="text-muted-foreground">Select the recipes you're cooking this week to generate your shopping list.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">

        {/* Left: recipe selector */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                Your Meal Plan
              </h2>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="h-7 text-xs px-2" onClick={selectAll}>All</Button>
                <Button variant="ghost" size="sm" className="h-7 text-xs px-2" onClick={clearAll}>None</Button>
              </div>
            </div>

            <div className="space-y-1">
              {recipes.map(recipe => (
                <label
                  key={recipe.id}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-muted transition-colors"
                >
                  <Checkbox
                    checked={selectedIds.has(recipe.id)}
                    onCheckedChange={() => toggleRecipe(recipe.id)}
                    className="shrink-0"
                  />
                  <span className="text-lg leading-none">{recipe.emoji}</span>
                  <span className="text-sm font-medium leading-snug">{recipe.name}</span>
                </label>
              ))}
            </div>

            <Separator className="my-4" />
            <p className="text-xs text-muted-foreground text-center">
              {selectedIds.size} of {recipes.length} recipes selected
            </p>
          </div>
        </div>

        {/* Right: grocery list */}
        <div>
          {selectedIds.size === 0 ? (
            <div className="flex h-64 items-center justify-center rounded-xl border border-dashed">
              <p className="text-muted-foreground text-sm">Select at least one recipe to see your shopping list.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                  {checkedCount} / {allItems.length} items checked
                </p>
                {checkedCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs text-muted-foreground"
                    onClick={() => setCheckedItems(new Set())}
                  >
                    Clear checks
                  </Button>
                )}
              </div>

              <div className="space-y-6">
                {sortedCategories.map(([cat, items]) => {
                  const meta = CATEGORY_META[cat] ?? { label: cat, icon: '📦', order: 99 };
                  return (
                    <div key={cat}>
                      <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                        <span>{meta.icon}</span> {meta.label}
                        <span className="font-normal normal-case tracking-normal text-xs ml-1">
                          ({items.length})
                        </span>
                      </h3>
                      <div className="rounded-lg border overflow-hidden">
                        {items.map((item: GroceryItem, i: number) => {
                          const key = item.groceryKey + '__' + item.unit;
                          const checked = checkedItems.has(key);
                          return (
                            <label
                              key={key}
                              className={`flex cursor-pointer items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/50 ${
                                i < items.length - 1 ? 'border-b' : ''
                              } ${checked ? 'opacity-50' : ''}`}
                            >
                              <Checkbox
                                checked={checked}
                                onCheckedChange={() => toggleItem(key)}
                                className="shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <span className={`text-sm font-medium ${checked ? 'line-through text-muted-foreground' : ''}`}>
                                  {item.name}
                                </span>
                                {item.note && (
                                  <span className="ml-1.5 text-xs text-muted-foreground font-normal">— {item.note}</span>
                                )}
                                {item.optional && (
                                  <span className="ml-1.5 text-xs text-muted-foreground italic">(optional)</span>
                                )}
                              </div>
                              <span className="text-sm text-muted-foreground tabular-nums shrink-0 ml-4">
                                {fmt(item.amount, item.unit)}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
