import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SchoolAnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">School Analytics</h1>
        <p className="text-muted-foreground">View comprehensive school performance analytics.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-full">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>Details about School Analytics will appear here.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg border-muted">
              <p className="text-sm text-muted-foreground">
                This module is currently under development. 
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
