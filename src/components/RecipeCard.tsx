import type { Recipe } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

const TAG_COLORS: Record<string, string> = {
  chicken:             'bg-amber-100 text-amber-800 border-amber-200',
  beef:                'bg-red-100 text-red-800 border-red-200',
  fish:                'bg-blue-100 text-blue-800 border-blue-200',
  spicy:               'bg-orange-100 text-orange-800 border-orange-200',
  'freezer-friendly':  'bg-sky-100 text-sky-800 border-sky-200',
  braised:             'bg-stone-100 text-stone-700 border-stone-200',
  'stir-fry':          'bg-green-100 text-green-800 border-green-200',
};

function tagColor(tag: string) {
  return TAG_COLORS[tag] ?? 'bg-muted text-muted-foreground border-border';
}

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const primaryTags = recipe.tags.filter(t =>
    ['chicken', 'beef', 'fish', 'spicy'].includes(t)
  );

  return (
    <a href={`/recipe/${recipe.id}`} className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
      <Card className="h-full transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-0.5 cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-muted text-2xl">
              {recipe.emoji}
            </div>
            <span className="text-xs font-medium text-muted-foreground mt-1">
              #{String(recipe.number).padStart(2, '0')}
            </span>
          </div>
          <h2 className="mt-3 font-semibold leading-snug text-base group-hover:text-primary transition-colors">
            {recipe.name}
          </h2>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {recipe.description}
          </p>
        </CardHeader>

        <CardContent className="pt-0">
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium bg-primary text-primary-foreground border-transparent">
              {recipe.nutrition.kcal} kcal
            </span>
            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium bg-muted text-muted-foreground">
              {recipe.nutrition.protein}g protein
            </span>
            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium bg-muted text-muted-foreground">
              {recipe.nutrition.carbs}g carbs
            </span>
            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium bg-muted text-muted-foreground">
              {recipe.nutrition.fat}g fat
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {primaryTags.map(tag => (
              <span
                key={tag}
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${tagColor(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </a>
  );
}
