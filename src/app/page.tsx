import { Text } from '@/components/Text';
import { Button } from '@/components/ui/button';
import { getCourses } from '@/queries/courses';

export default async function HomePage() {
  const courses = await getCourses();

  console.log('Courses =>', courses);
  return (
    <div>
      <h1>Hello Wolrd</h1>
      <Button size={'sm'} variant={'outline'}>
        Button Default
      </Button>
      <Text />
    </div>
  );
}
