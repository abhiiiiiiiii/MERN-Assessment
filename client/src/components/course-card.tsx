import Link from 'next/link';
import type { Course } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Building2, CalendarDays, DollarSign, Globe } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: { course: any }) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <CardTitle className="font-headline text-xl leading-tight">
          {course.title}
        </CardTitle>
        <CardDescription className="flex items-center gap-2 pt-1">
          <Building2 className="h-4 w-4" /> {course.instructor}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {course.description}
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{course.category}</Badge>
          <Badge variant="secondary">{course.duration}</Badge>
        </div>
        <div className="space-y-2 text-sm">
           <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-accent" />
            <span>
              <span className="font-semibold">{course.price?.toLocaleString()} USD</span> / year
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
