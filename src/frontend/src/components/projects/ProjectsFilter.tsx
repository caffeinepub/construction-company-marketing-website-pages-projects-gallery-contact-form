import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ProjectsFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function ProjectsFilter({ categories, activeCategory, onCategoryChange }: ProjectsFilterProps) {
  return (
    <Tabs value={activeCategory} onValueChange={onCategoryChange} className="w-full">
      <TabsList className="w-full justify-start flex-wrap h-auto">
        {categories.map((category) => (
          <TabsTrigger key={category} value={category}>
            {category}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
