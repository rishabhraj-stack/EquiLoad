import { mockUser } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const user = mockUser;
  
  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
  };

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Profile</h1>
      </div>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 border">
              <AvatarImage src="/avatars/01.png" alt={user.name} />
              <AvatarFallback className="text-2xl">{getInitials(user.name)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">{user.name}</CardTitle>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Workload Score</p>
                <p className="font-semibold">{user.workloadScore}</p>
            </div>
            <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Workload Category</p>
                <Badge variant={user.workloadCategory === 'Hectic' ? 'destructive' : user.workloadCategory === 'Moderate' ? 'secondary' : 'default'}>{user.workloadCategory}</Badge>
            </div>
            <div className="md:col-span-2 space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Qualified Courses</p>
                <div className="flex flex-wrap gap-2">
                    {user.availableCourses.map(course => (
                        <Badge key={course} variant="outline">{course}</Badge>
                    ))}
                </div>
            </div>
        </CardContent>
      </Card>
    </>
  );
}
