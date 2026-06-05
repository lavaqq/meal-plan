import type { Recipe } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const CATEGORY_LABELS: Record<string, { label: string; icon: string }> = {
  'produce':    { label: 'Fresh Produce',         icon: '🥦' },
  'meat':       { label: 'Meat & Fish',            icon: '🥩' },
  'grains':     { label: 'Grains & Rice',          icon: '🌾' },
  'canned-goods':{ label: 'Canned Goods',          icon: '🥫' },
  'condiments': { label: 'Sauces & Condiments',    icon: '🫙' },
  'oils':       { label: 'Oils',                   icon: '🫒' },
  'spices':     { label: 'Spices & Dried Herbs',   icon: '🌶' },
  'nuts-seeds': { label: 'Nuts & Seeds',           icon: '🥜' },
  'stock':      { label: 'Stock',                  icon: '🍲' },
  'pantry':     { label: 'Pantry',                 icon: '🛒' },
};

function fmt(amount: number | null, unit: string) {
  if (amount === null) return unit;
  const n = Number.isInteger(amount) ? amount : parseFloat(amount.toFixed(1));
  return `${n} ${unit}`;
}

export default function RecipeDetail({ recipe }: { recipe: Recipe }) {
  const grouped = recipe.ingredients.reduce<Record<string, typeof recipe.ingredients>>(
    (acc, ing) => {
      if (!acc[ing.category]) acc[ing.category] = [];
      acc[ing.category].push(ing);
      return acc;
    },
    {}
  );

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start gap-4 mb-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-muted text-4xl">
            {recipe.emoji}
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
              Recipe {String(recipe.number).padStart(2, '0')} · {recipe.portions} portions
            </p>
            <h1 className="text-3xl font-bold leading-tight">{recipe.name}</h1>
          </div>
        </div>
        <p className="text-muted-foreground text-base leading-relaxed max-w-2xl mb-5">
          {recipe.description}
        </p>

        {/* Nutrition row */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium bg-primary text-primary-foreground border-transparent">
            {recipe.nutrition.kcal} kcal
          </span>
          <span className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium bg-muted text-muted-foreground">
            {recipe.nutrition.protein}g protein
          </span>
          <span className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium bg-muted text-muted-foreground">
            {recipe.nutrition.carbs}g carbs
          </span>
          <span className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium bg-muted text-muted-foreground">
            {recipe.nutrition.fat}g fat
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {recipe.tags.map(tag => (
            <Badge key={tag} variant="outline" className="text-xs capitalize">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <Separator className="mb-8" />

      {/* Tabs */}
      <Tabs defaultValue="ingredients">
        <TabsList className="mb-6">
          <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
          <TabsTrigger value="steps">Steps</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>

        {/* Ingredients */}
        <TabsContent value="ingredients" className="space-y-6">
          {Object.entries(grouped).map(([cat, items]) => {
            const meta = CATEGORY_LABELS[cat] ?? { label: cat, icon: '📦' };
            return (
              <div key={cat}>
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  <span>{meta.icon}</span> {meta.label}
                </h3>
                <div className="rounded-lg border overflow-hidden">
                  {items.map((ing, i) => (
                    <div
                      key={ing.groceryKey}
                      className={`flex items-center justify-between px-4 py-3 text-sm ${
                        i < items.length - 1 ? 'border-b' : ''
                      }`}
                    >
                      <span className={`font-medium ${ing.optional ? 'text-muted-foreground' : ''}`}>
                        {ing.name}
                        {ing.optional && <span className="ml-1 text-xs">(optional)</span>}
                        {ing.note && (
                          <span className="ml-1.5 text-xs text-muted-foreground font-normal">— {ing.note}</span>
                        )}
                      </span>
                      <span className="text-muted-foreground tabular-nums ml-4 shrink-0">
                        {fmt(ing.amount, ing.unit)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </TabsContent>

        {/* Steps */}
        <TabsContent value="steps">
          <ol className="space-y-4">
            {recipe.steps.map((step, i) => {
              const [label, ...rest] = step.split(':');
              return (
                <li key={i} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed pt-0.5">
                    {rest.length > 0 ? (
                      <>
                        <strong>{label}:</strong>{rest.join(':')}
                      </>
                    ) : step}
                  </p>
                </li>
              );
            })}
          </ol>
        </TabsContent>

        {/* Notes */}
        <TabsContent value="notes" className="space-y-4">
          <div className="rounded-lg border bg-muted/40 p-5">
            <p className="text-sm font-semibold mb-2">💡 Tips</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{recipe.tips}</p>
          </div>

        </TabsContent>
      </Tabs>
    </div>
  );
}
